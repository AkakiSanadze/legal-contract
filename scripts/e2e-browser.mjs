import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT_DIR = resolve(fileURLToPath(new URL('..', import.meta.url)));
const CHROME_BIN = process.env.CHROME_BIN || '/home/akaki/.local/bin/google-chrome';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8'
};

function startStaticServer() {
  const server = createServer(async (req, res) => {
    try {
      const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
      let relPath = decodeURIComponent(reqUrl.pathname);
      if (relPath === '/') relPath = '/index.html';
      const safePath = normalize(relPath).replace(/^(\.\.(\/|\\|$))+/, '');
      const fullPath = join(ROOT_DIR, safePath);
      if (!fullPath.startsWith(ROOT_DIR)) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
      }
      const data = await readFile(fullPath);
      const mime = MIME_TYPES[extname(fullPath).toLowerCase()] || 'application/octet-stream';
      res.writeHead(200, { 'Content-Type': mime, 'Cache-Control': 'no-store' });
      res.end(data);
    } catch {
      res.writeHead(404);
      res.end('Not found');
    }
  });

  return new Promise((resolvePromise, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolvePromise({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

function launchChrome(userDataDir) {
  return new Promise((resolvePromise, reject) => {
    const args = [
      '--headless=new',
      '--no-sandbox',
      '--disable-gpu',
      '--disable-dev-shm-usage',
      '--remote-debugging-port=0',
      `--user-data-dir=${userDataDir}`,
      'about:blank'
    ];
    const proc = spawn(CHROME_BIN, args, { stdio: ['ignore', 'pipe', 'pipe'] });
    let stderr = '';
    let settled = false;

    const timer = setTimeout(() => {
      if (!settled) {
        settled = true;
        try { proc.kill('SIGKILL'); } catch {}
        reject(new Error(`Timed out waiting for headless Chrome DevTools endpoint. stderr:\n${stderr}`));
      }
    }, 15000);

    proc.stderr.on('data', (chunk) => {
      stderr += chunk.toString('utf8');
      const match = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (match && !settled) {
        settled = true;
        clearTimeout(timer);
        resolvePromise({ proc, wsUrl: match[1], getStderr: () => stderr });
      }
    });

    proc.once('exit', (code) => {
      if (!settled) {
        settled = true;
        clearTimeout(timer);
        reject(new Error(`Headless Chrome exited early with code ${code}. stderr:\n${stderr}`));
      }
    });
  });
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.eventHandlers = new Map();
  }

  async connect() {
    await new Promise((resolvePromise, reject) => {
      this.ws.addEventListener('open', resolvePromise, { once: true });
      this.ws.addEventListener('error', (err) => reject(new Error(`WebSocket connection failed: ${err.message || err}`)), { once: true });
    });
    this.ws.addEventListener('message', (event) => {
      const msg = JSON.parse(String(event.data));
      if (msg.id !== undefined) {
        const entry = this.pending.get(msg.id);
        if (entry) {
          this.pending.delete(msg.id);
          if (msg.error) entry.reject(new Error(`${entry.method}: ${msg.error.message}`));
          else entry.resolve(msg.result);
        }
      } else if (msg.method) {
        const handlers = this.eventHandlers.get(msg.method) || [];
        for (const fn of handlers) fn(msg.params, msg.sessionId);
      }
    });
  }

  on(method, fn) {
    if (!this.eventHandlers.has(method)) this.eventHandlers.set(method, []);
    this.eventHandlers.get(method).push(fn);
  }

  send(method, params = {}, sessionId = undefined) {
    const id = this.nextId++;
    const payload = sessionId ? { id, method, params, sessionId } : { id, method, params };
    return new Promise((resolvePromise, reject) => {
      this.pending.set(id, { method, resolve: resolvePromise, reject });
      this.ws.send(JSON.stringify(payload));
    });
  }

  close() {
    try { this.ws.close(); } catch {}
  }
}

async function waitFor(fn, timeoutMs = 10000, intervalMs = 50) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    const val = await fn();
    if (val) return val;
    await new Promise(r => setTimeout(r, intervalMs));
  }
  throw new Error('Timed out in waitFor');
}

async function run() {
  const userDataDir = await mkdtemp(join(tmpdir(), 'legaltech-e2e-'));
  let serverObj = null;
  let chromeObj = null;
  let cdp = null;

  try {
    serverObj = await startStaticServer();
    const { baseUrl } = serverObj;
    chromeObj = await launchChrome(userDataDir);
    cdp = new CDPClient(chromeObj.wsUrl);
    await cdp.connect();

    const { targetId } = await cdp.send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await cdp.send('Target.attachToTarget', { targetId, flatten: true });

    await cdp.send('Page.enable', {}, sessionId);
    await cdp.send('Runtime.enable', {}, sessionId);
    await cdp.send('Log.enable', {}, sessionId);
    await cdp.send('Network.enable', {}, sessionId);
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false
    }, sessionId);

    const consoleErrors = [];
    const pageErrors = [];
    const cspErrors = [];
    const failedSameOriginRequests = [];
    const requestUrls = new Map();
    const dialogs = [];
    let nextPromptText = 'E2E Draft Renamed';

    cdp.on('Runtime.consoleAPICalled', (params) => {
      if (params.type === 'error') {
        const text = (params.args || []).map(a => a.value ?? a.description ?? '').join(' ');
        consoleErrors.push(text);
      }
    });
    cdp.on('Log.entryAdded', (params) => {
      const entry = params.entry;
      if (!entry) return;
      if (entry.source === 'security' || /content security policy|csp/i.test(entry.text || '')) {
        cspErrors.push(entry.text || 'CSP violation');
      } else if (entry.level === 'error') {
        consoleErrors.push(entry.text || 'Log error');
      }
    });
    cdp.on('Runtime.exceptionThrown', (params) => {
      const details = params.exceptionDetails;
      pageErrors.push(details?.exception?.description || details?.text || 'Uncaught exception');
    });
    cdp.on('Network.requestWillBeSent', (params) => {
      requestUrls.set(params.requestId, params.request?.url || '');
    });
    cdp.on('Network.loadingFailed', (params) => {
      const url = requestUrls.get(params.requestId) || '';
      if (url.startsWith(baseUrl) && !params.canceled) {
        failedSameOriginRequests.push(`${url} (${params.errorText})`);
      }
    });
    cdp.on('Network.responseReceived', (params) => {
      const url = params.response?.url || '';
      if (url.startsWith(baseUrl) && params.response.status >= 400) {
        failedSameOriginRequests.push(`${url} (HTTP ${params.response.status})`);
      }
    });
    cdp.on('Page.javascriptDialogOpening', async (params) => {
      dialogs.push({ type: params.type, message: params.message });
      await cdp.send('Page.handleJavaScriptDialog', {
        accept: true,
        promptText: params.type === 'prompt' ? nextPromptText : undefined
      }, sessionId);
    });

    const evalPage = async (expr) => {
      const res = await cdp.send('Runtime.evaluate', {
        expression: expr,
        awaitPromise: true,
        returnByValue: true
      }, sessionId);
      if (res.exceptionDetails) {
        throw new Error(`Page eval error: ${res.exceptionDetails.exception?.description || res.exceptionDetails.text}`);
      }
      return res.result?.value;
    };

    const navigateAndWait = async (url) => {
      await cdp.send('Page.navigate', { url }, sessionId);
      await waitFor(() => evalPage('document.readyState === "complete"'));
      await evalPage(`(() => {
        if (!window.__e2eCspHooked) {
          window.__e2eCspViolations = [];
          document.addEventListener('securitypolicyviolation', (e) => {
            window.__e2eCspViolations.push(e.violatedDirective + ':' + (e.blockedURI || 'inline'));
          });
          window.__e2eCspHooked = true;
        }
      })()`);
    };

    const collectPageCsp = async () => {
      const list = await evalPage('window.__e2eCspViolations || []');
      if (Array.isArray(list) && list.length) cspErrors.push(...list);
    };

    // 1. Load index.html & verify LegalTechAPI readiness
    await navigateAndWait(`${baseUrl}/index.html`);
    await waitFor(() => evalPage('Boolean(window.LegalTechAPI && window.LegalTechAPI.isReady && window.app)'));

    // 2. Switch all 5 docTypes x 5 languages, apply presets, validate(), check #preview-paper-container
    const docTypes = await evalPage('window.LegalTechAPI.getDocTypes()');
    assert.equal(docTypes.length, 5);
    const langs = ['ka', 'en', 'ru', 'ka_en', 'ka_ru'];

    for (const dt of docTypes) {
      await evalPage(`window.LegalTechAPI.switchDocType(${JSON.stringify(dt)})`);
      const presets = await evalPage(`window.LegalTechAPI.getPresets(${JSON.stringify(dt)})`);
      assert.ok(presets.length >= 3, `expected presets for ${dt}`);
      await evalPage(`window.LegalTechAPI.applyPreset(${JSON.stringify(presets[0])})`);
      const valResult = await evalPage('window.LegalTechAPI.validate()');
      assert.equal(valResult.valid, true, `preset ${presets[0]} failed validate(): ${JSON.stringify(valResult.errors)}`);

      for (const lang of langs) {
        await evalPage(`window.LegalTechAPI.setPreviewLanguage(${JSON.stringify(lang)})`);
        const previewCheck = await evalPage(`(() => {
          const c = document.getElementById('preview-paper-container');
          const html = c ? c.innerHTML : '';
          const pages = c ? c.querySelectorAll('.a4-page').length : 0;
          const unresolved = [...html.matchAll(/\\{\\{[a-zA-Z0-9_.:]+\\}\\}/g)].map(m => m[0]);
          return { pages, len: html.length, unresolved };
        })()`);
        assert.ok(previewCheck.pages >= 1, `${dt} (${lang}) rendered 0 .a4-page elements`);
        assert.ok(previewCheck.len > 1000, `${dt} (${lang}) rendered too little HTML`);
        assert.deepEqual(previewCheck.unresolved, [], `${dt} (${lang}) has unresolved placeholders`);
      }
    }

    // 3. Quick-Nav pill click (on residential_lease)
    await evalPage('window.LegalTechAPI.applyPreset("standard")');
    await evalPage('window.LegalTechAPI.setPreviewLanguage("ka")');
    const quickNavOk = await evalPage(`(() => {
      const sec6 = document.getElementById('section-6-accordion');
      sec6.classList.remove('open');
      const pill = document.querySelector('.quick-nav-pill[data-target-acc="section-6-accordion"]');
      pill.click();
      return sec6.classList.contains('open') && pill.classList.contains('active');
    })()`);
    assert.equal(quickNavOk, true, 'Quick-nav pill should open section-6-accordion');

    // 4. Draft CRUD (create -> duplicate -> rename -> delete)
    const countBefore = await evalPage('document.getElementById("drafts-select").options.length');
    nextPromptText = 'E2E Created Draft';
    await evalPage('document.getElementById("btn-new-draft").click()');
    await waitFor(async () => (await evalPage('document.getElementById("drafts-select").options.length')) === countBefore + 1);

    await evalPage('document.getElementById("btn-duplicate-draft").click()');
    await waitFor(async () => (await evalPage('document.getElementById("drafts-select").options.length')) === countBefore + 2);

    nextPromptText = 'E2E Renamed Draft';
    await evalPage('document.getElementById("btn-rename-draft").click()');
    const renamedLabel = await evalPage('(() => { const s = document.getElementById("drafts-select"); return s.options[s.selectedIndex]?.textContent || ""; })()');
    assert.ok(renamedLabel.includes('E2E Renamed Draft'), `expected renamed draft label, got ${renamedLabel}`);

    await evalPage('document.getElementById("btn-delete-draft").click()');
    await waitFor(async () => (await evalPage('document.getElementById("drafts-select").options.length')) === countBefore + 1);

    // 5. Dynamic row add (occupants & tenants)
    await evalPage('window.LegalTechAPI.applyPreset("standard")');
    const occBefore = await evalPage('document.querySelectorAll("#occupants-container .dynamic-row").length');
    await evalPage('document.getElementById("add-occupant-btn").click()');
    const occAfter = await evalPage('document.querySelectorAll("#occupants-container .dynamic-row").length');
    assert.ok(occAfter > occBefore, 'add-occupant-btn should add dynamic occupant row');

    // 6. Canvas signature draw + save
    await evalPage('document.getElementById("btn-sign-landlord").click()');
    await waitFor(() => evalPage('document.getElementById("signature-modal").classList.contains("open")'));
    const rect = await evalPage('(() => { const r = document.getElementById("signature-canvas").getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; })()');
    assert.ok(rect.w > 50 && rect.h > 50, 'signature canvas has non-zero layout bounds');
    await cdp.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: rect.x + 30, y: rect.y + 40, button: 'left', clickCount: 1 }, sessionId);
    await cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: rect.x + 90, y: rect.y + 70, button: 'left' }, sessionId);
    await cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: rect.x + 150, y: rect.y + 50, button: 'left' }, sessionId);
    await cdp.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: rect.x + 150, y: rect.y + 50, button: 'left', clickCount: 1 }, sessionId);
    await evalPage('document.getElementById("modal-sig-save").click()');
    await waitFor(() => evalPage('!document.getElementById("signature-modal").classList.contains("open")'));
    const savedSig = await evalPage('window.LegalTechAPI.getState().landlord.signature');
    assert.ok(savedSig.startsWith('data:image/png'), 'saved landlord signature should be a PNG data URL');

    // 7. Word .doc export trigger (with complete preset state)
    const dialogsBeforeExport = dialogs.length;
    const wordExported = await evalPage(`(() => {
      let downloadClicked = false;
      const origCreate = document.createElement.bind(document);
      document.createElement = (tag) => {
        const el = origCreate(tag);
        if (String(tag).toLowerCase() === 'a') {
          el.click = () => { downloadClicked = el.download.endsWith('.doc'); };
        }
        return el;
      };
      try {
        document.getElementById('btn-export-word').click();
        return downloadClicked;
      } finally {
        document.createElement = origCreate;
      }
    })()`);
    assert.equal(wordExported, true, 'Word .doc export should trigger .doc download without blocking');
    assert.equal(dialogs.length, dialogsBeforeExport, 'Word export should not trigger blocked alert');

    // 8. Share link generation + reload roundtrip (strips signatures, preserves edited fields)
    await evalPage('window.LegalTechAPI.setField("landlord.name", "E2E Share Roundtrip")');
    await evalPage(`(() => {
      window.__e2eShareUrl = '';
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: { writeText: (txt) => { window.__e2eShareUrl = txt; return Promise.resolve(); } }
      });
      document.getElementById('btn-share-link').click();
    })()`);
    const shareUrl = await waitFor(() => evalPage('window.__e2eShareUrl'));
    assert.ok(shareUrl.includes('#share='), 'share link should contain #share=');
    await navigateAndWait('about:blank');
    await navigateAndWait(shareUrl);
    await waitFor(() => evalPage('Boolean(window.LegalTechAPI && window.LegalTechAPI.isReady)'));
    const roundtripState = await evalPage('window.LegalTechAPI.getState()');
    assert.equal(roundtripState.landlord.name, 'E2E Share Roundtrip');
    assert.equal(roundtripState.landlord.signature, '');

    // 8b. Phase 2 Desktop (1440x900) checks: overflow, language switch SVG preservation, dark mode, textarea height, keyboard accordion
    const desktopOverflow = await evalPage('document.documentElement.scrollWidth <= document.documentElement.clientWidth');
    assert.equal(desktopOverflow, true, 'Desktop 1440px should have zero horizontal overflow');

    // UI language ka -> en -> ru preserves <svg> inside all 5 .btn-secondary-add buttons
    const addBtnIds = ['add-tenant-btn', 'add-occupant-btn', 'add-defect-btn', 'btn-upload-photo', 'add-inventory-btn'];
    for (const uiLang of ['ka', 'en', 'ru', 'ka']) {
      await evalPage(`(() => {
        const sel = document.getElementById('ui-lang-select');
        sel.value = ${JSON.stringify(uiLang)};
        sel.dispatchEvent(new Event('change', { bubbles: true }));
      })()`);
      const svgsOk = await evalPage(`(${JSON.stringify(addBtnIds)}).every(id => {
        const btn = document.getElementById(id);
        return Boolean(btn && btn.querySelector('svg'));
      })`);
      assert.equal(svgsOk, true, `<svg> icons must remain inside all 5 .btn-secondary-add buttons after UI lang -> ${uiLang}`);
    }

    // Dark Mode toggle works cleanly without FOUC/errors
    const themeCheck = await evalPage(`(() => {
      const sel = document.getElementById('theme-select');
      sel.value = 'light';
      sel.dispatchEvent(new Event('change', { bubbles: true }));
      const lightBg = getComputedStyle(document.body).backgroundColor;
      sel.value = 'dark';
      sel.dispatchEvent(new Event('change', { bubbles: true }));
      const darkAttr = document.documentElement.getAttribute('data-theme');
      const darkBg = getComputedStyle(document.body).backgroundColor;
      sel.value = 'system';
      sel.dispatchEvent(new Event('change', { bubbles: true }));
      return { lightBg, darkAttr, darkBg };
    })()`);
    assert.equal(themeCheck.darkAttr, 'dark');
    assert.notEqual(themeCheck.darkBg, themeCheck.lightBg, 'Dark mode toggle must change body background color');

    // Keyboard Enter & Space toggle accordion and update aria-expanded
    await evalPage(`(() => {
      const hdr = document.getElementById('section-2-accordion-header');
      const item = document.getElementById('section-2-accordion');
      item.classList.remove('open');
      hdr.setAttribute('aria-expanded', 'false');
      hdr.scrollIntoView({ block: 'center' });
      hdr.focus();
    })()`);
    await cdp.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Enter', code: 'Enter', text: '\r', windowsVirtualKeyCode: 13 }, sessionId);
    await cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 }, sessionId);
    const afterEnter = await evalPage(`(() => ({
      open: document.getElementById('section-2-accordion').classList.contains('open'),
      expanded: document.getElementById('section-2-accordion-header').getAttribute('aria-expanded')
    }))()`);
    assert.equal(afterEnter.open, true, 'Enter key should open focused accordion');
    assert.equal(afterEnter.expanded, 'true', 'Enter key should set aria-expanded="true"');

    await cdp.send('Input.dispatchKeyEvent', { type: 'keyDown', key: ' ', code: 'Space', text: ' ', windowsVirtualKeyCode: 32 }, sessionId);
    await cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', key: ' ', code: 'Space', windowsVirtualKeyCode: 32 }, sessionId);
    const afterSpace = await evalPage(`(() => ({
      open: document.getElementById('section-2-accordion').classList.contains('open'),
      expanded: document.getElementById('section-2-accordion-header').getAttribute('aria-expanded')
    }))()`);
    assert.equal(afterSpace.open, false, 'Space key should close focused accordion');
    assert.equal(afterSpace.expanded, 'false', 'Space key should set aria-expanded="false"');

    // Textarea computed height >= 70px on desktop
    await evalPage(`(() => {
      window.LegalTechAPI.switchDocType('employment_contract');
      document.getElementById('employment-annex1-accordion').classList.add('open');
    })()`);
    const desktopTextareaHeight = await evalPage('parseFloat(getComputedStyle(document.getElementById("field-employment-job_duties")).height)');
    assert.ok(desktopTextareaHeight >= 70, `Desktop textarea height should be >= 70px, got ${desktopTextareaHeight}`);

    // 8c. Phase 2 Mobile (375x812) checks: overflow, sticky tabs below header, textarea height, FAQ close button position
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 375,
      height: 812,
      deviceScaleFactor: 2,
      mobile: true
    }, sessionId);
    await evalPage('window.dispatchEvent(new Event("resize"))');
    await new Promise(r => setTimeout(r, 150));

    const mobileChecks = await evalPage(`(() => {
      const previewOverflowOk = document.documentElement.scrollWidth <= document.documentElement.clientWidth;
      document.getElementById('tab-form-btn').click();
      const formOverflowOk = document.documentElement.scrollWidth <= document.documentElement.clientWidth;
      const taHeight = parseFloat(getComputedStyle(document.getElementById('field-employment-job_duties')).height);
      window.scrollTo(0, 350);
      const hdrRect = document.querySelector('.app-header').getBoundingClientRect();
      const tabsRect = document.querySelector('.mobile-tabs-nav').getBoundingClientRect();
      window.scrollTo(0, 0);
      return { overflowOk: previewOverflowOk && formOverflowOk, taHeight, hdrBottom: hdrRect.bottom, tabsTop: tabsRect.top };
    })()`);
    assert.equal(mobileChecks.overflowOk, true, 'Mobile 375px should have zero horizontal overflow');
    assert.ok(mobileChecks.taHeight >= 70, `Mobile textarea height should be >= 70px, got ${mobileChecks.taHeight}`);
    assert.ok(mobileChecks.tabsTop >= mobileChecks.hdrBottom - 1, `Mobile sticky tabs top (${mobileChecks.tabsTop}) should be >= header bottom - 1 (${mobileChecks.hdrBottom})`);

    await evalPage('document.getElementById("drawer-btn-about-faq").click()');
    await waitFor(() => evalPage('document.getElementById("about-faq-modal").classList.contains("open")'));
    const mobileFaqClosePos = await evalPage(`(() => {
      const closeRect = document.getElementById('btn-close-about-faq').getBoundingClientRect();
      const tabsRect = document.querySelector('#about-faq-modal .about-faq-nav-tabs').getBoundingClientRect();
      return {
        closeTop: closeRect.top,
        closeBottom: closeRect.bottom,
        closeRight: closeRect.right,
        tabsTop: tabsRect.top,
        tabsRight: tabsRect.right
      };
    })()`);
    assert.ok(mobileFaqClosePos.closeBottom <= mobileFaqClosePos.tabsTop + 4, `#btn-close-about-faq (bottom ${mobileFaqClosePos.closeBottom}) must sit above tabs (top ${mobileFaqClosePos.tabsTop}) on mobile`);
    assert.ok(mobileFaqClosePos.closeRight >= mobileFaqClosePos.tabsRight - 20, '#btn-close-about-faq must be positioned at top-right on mobile');
    await evalPage('document.getElementById("btn-close-about-faq").click()');
    await collectPageCsp();

    // Restore desktop viewport before about.html check
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false
    }, sessionId);

    // 9. Load about.html and verify FAQ search + category filter + keyboard + overflow
    await navigateAndWait(`${baseUrl}/about.html`);
    await waitFor(() => evalPage('document.querySelectorAll("#standalone-faq-accordion .faq-accordion-item").length > 0'));
    const faqCheck = await evalPage(`(() => {
      const overflowOk = document.documentElement.scrollWidth <= document.documentElement.clientWidth;
      const items = [...document.querySelectorAll('#standalone-faq-accordion .faq-accordion-item')];
      const total = items.length;
      const chip = document.querySelector('.faq-chip[data-faq-filter="privacy"]') || document.querySelectorAll('.faq-chip')[1];
      chip.click();
      const afterChipVisible = items.filter(i => !i.classList.contains('faq-search-hidden')).length;

      const allChip = document.querySelector('.faq-chip[data-faq-filter="all"]');
      allChip.click();
      const search = document.getElementById('standalone-faq-search');
      search.value = 'xyznonexistentquery123';
      search.dispatchEvent(new Event('input', { bubbles: true }));
      const emptyVisible = document.getElementById('standalone-faq-empty').classList.contains('visible');
      return { overflowOk, total, afterChipVisible, emptyVisible };
    })()`);
    assert.equal(faqCheck.overflowOk, true, 'about.html should have zero horizontal overflow');
    assert.equal(faqCheck.total, 21);
    assert.ok(faqCheck.afterChipVisible > 0 && faqCheck.afterChipVisible < faqCheck.total);
    assert.equal(faqCheck.emptyVisible, true);
    await collectPageCsp();

    assert.deepEqual(consoleErrors, [], `Console errors: ${consoleErrors.join(' | ')}`);
    assert.deepEqual(pageErrors, [], `Page errors: ${pageErrors.join(' | ')}`);
    assert.deepEqual(cspErrors, [], `CSP errors: ${cspErrors.join(' | ')}`);
    assert.deepEqual(failedSameOriginRequests, [], `Failed same-origin requests: ${failedSameOriginRequests.join(' | ')}`);

    console.log(`E2E PASS: 5 docTypes x 5 langs, Quick-Nav, Draft CRUD, dynamic row, Canvas signature, Word .doc export, Share roundtrip, Desktop+Mobile Phase 2 checks, about.html FAQ filter; 0 console/page/CSP/network errors.`);
  } finally {
    if (cdp) {
      try { await Promise.race([cdp.send('Browser.close'), new Promise(r => setTimeout(r, 1000))]); } catch {}
      cdp.close();
    }
    if (chromeObj?.proc && chromeObj.proc.exitCode === null) {
      const exited = new Promise(r => chromeObj.proc.once('exit', r));
      try { chromeObj.proc.kill('SIGTERM'); } catch {}
      await Promise.race([exited, new Promise(r => setTimeout(r, 1500))]);
      if (chromeObj.proc.exitCode === null) {
        try { chromeObj.proc.kill('SIGKILL'); } catch {}
        await Promise.race([exited, new Promise(r => setTimeout(r, 1000))]);
      }
    }
    if (serverObj?.server) {
      await new Promise(resolvePromise => serverObj.server.close(resolvePromise));
    }
    await rm(userDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }).catch(() => {});
  }
}

run().catch((err) => {
  console.error('E2E FAILED:', err);
  process.exit(1);
});
