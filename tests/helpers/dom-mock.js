export class MockClassList {
  constructor(initial = []) {
    this._set = new Set(initial);
  }
  add(...names) {
    names.forEach(n => n && this._set.add(n));
  }
  remove(...names) {
    names.forEach(n => this._set.delete(n));
  }
  toggle(name, force) {
    if (force === undefined) {
      if (this._set.has(name)) {
        this._set.delete(name);
        return false;
      }
      this._set.add(name);
      return true;
    }
    if (force) this._set.add(name);
    else this._set.delete(name);
    return Boolean(force);
  }
  contains(name) {
    return this._set.has(name);
  }
  toString() {
    return [...this._set].join(' ');
  }
}

export class MockElement {
  constructor(tagName = 'div', attrs = {}) {
    this.tagName = String(tagName).toUpperCase();
    this.attributes = new Map();
    this.classList = new MockClassList();
    this.style = {};
    this.children = [];
    this.parentElement = null;
    this.listeners = new Map();
    this.value = '';
    this.checked = false;
    this.type = attrs.type || '';
    this.textContent = '';
    this._innerHTML = '';
    this._innerText = '';
    this.clientWidth = 450;
    this.clientHeight = 200;
    this.width = 450;
    this.height = 200;
    this.href = '';
    this.download = '';
    this.clicked = false;
    this.lang = '';
    this._rect = { left: 0, top: 0, width: 450, height: 200 };

    for (const [k, v] of Object.entries(attrs)) {
      this.setAttribute(k, v);
    }
  }

  get id() {
    return this.attributes.get('id') || '';
  }
  set id(val) {
    this.setAttribute('id', val);
  }

  get className() {
    return this.classList.toString();
  }
  set className(val) {
    this.classList = new MockClassList(String(val || '').split(/\s+/).filter(Boolean));
  }

  get innerHTML() {
    if (this.children.length > 0) {
      return this.children.map(c => {
        const tag = (c.tagName || 'div').toLowerCase();
        const cls = c.className ? ` class="${c.className}"` : '';
        const idAttr = c.id ? ` id="${c.id}"` : '';
        return `<${tag}${idAttr}${cls}>${c.innerHTML || c.textContent || ''}</${tag}>`;
      }).join('');
    }
    return this._innerHTML;
  }
  set innerHTML(val) {
    this._innerHTML = String(val ?? '');
    this._innerText = '';
    this.children = [];
  }

  get innerText() {
    if (this._innerText) return this._innerText;
    if (this._innerHTML) return this._innerHTML.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    return this.textContent;
  }
  set innerText(val) {
    this._innerText = String(val ?? '');
  }

  setAttribute(name, value) {
    const strVal = String(value);
    this.attributes.set(name, strVal);
    if (name === 'class') {
      this.className = strVal;
    } else if (name === 'type') {
      this.type = strVal;
    } else if (name === 'value') {
      this.value = strVal;
    } else if (name === 'content') {
      this.content = strVal;
    }
  }

  getAttribute(name) {
    if (name === 'class') return this.className;
    return this.attributes.has(name) ? this.attributes.get(name) : null;
  }

  hasAttribute(name) {
    return this.attributes.has(name);
  }

  removeAttribute(name) {
    this.attributes.delete(name);
  }

  appendChild(child) {
    if (child && typeof child === 'object') {
      child.parentElement = this;
      this.children.push(child);
    }
    return child;
  }

  removeChild(child) {
    const idx = this.children.indexOf(child);
    if (idx !== -1) {
      this.children.splice(idx, 1);
      child.parentElement = null;
    }
    return child;
  }

  remove() {
    if (this.parentElement) {
      this.parentElement.removeChild(this);
    }
  }

  replaceChildren(...nodes) {
    for (const child of this.children) {
      if (child && typeof child === 'object') child.parentElement = null;
    }
    this.children = [];
    this._innerText = '';
    let htmlParts = [];
    for (const node of nodes) {
      if (typeof node === 'string') {
        htmlParts.push(node);
      } else if (node && typeof node === 'object') {
        this.appendChild(node);
        if (node._innerHTML) htmlParts.push(node._innerHTML);
        else if (node.textContent) htmlParts.push(node.textContent);
      }
    }
    this._innerHTML = htmlParts.join('');
  }

  addEventListener(type, fn) {
    if (!this.listeners.has(type)) this.listeners.set(type, []);
    this.listeners.get(type).push(fn);
  }

  removeEventListener(type, fn) {
    const list = this.listeners.get(type);
    if (!list) return;
    this.listeners.set(type, list.filter(f => f !== fn));
  }

  dispatchEvent(event) {
    const evt = event || {};
    if (!evt.target) evt.target = this;
    evt.currentTarget = this;
    if (typeof evt.preventDefault !== 'function') evt.preventDefault = () => {};
    const list = this.listeners.get(evt.type) || [];
    list.forEach(fn => fn(evt));
    return true;
  }

  click() {
    this.clicked = true;
    this.dispatchEvent({ type: 'click' });
  }

  scrollIntoView() {}

  getBoundingClientRect() {
    return { ...this._rect };
  }

  matches(selector) {
    if (!selector) return false;
    const parts = selector.split(',').map(s => s.trim()).filter(Boolean);
    if (parts.length > 1) return parts.some(p => this.matches(p));
    let sel = selector.trim();
    if (sel.includes(':not(.hidden)')) {
      if (this.classList.contains('hidden')) return false;
      sel = sel.replace(/:not\(\.hidden\)/g, '');
    }
    if (sel === '[style*="display: none"]') {
      return this.style?.display === 'none';
    }
    // Support compound selectors like tag#id.class[attr="val"][attr2="val2"]
    const attrTokens = [...sel.matchAll(/\[([^=\]]+)(?:=["']([^"']*)["'])?\]/g)];
    const stripped = sel.replace(/\[[^\]]+\]/g, '');
    for (const [, attrName, attrVal] of attrTokens) {
      if (attrVal === undefined) {
        if (!this.hasAttribute(attrName)) return false;
      } else if (this.getAttribute(attrName) !== attrVal) {
        return false;
      }
    }
    if (!stripped) return attrTokens.length > 0;
    if (stripped.startsWith('#')) return this.id === stripped.slice(1);
    if (stripped.startsWith('.')) {
      const classes = stripped.slice(1).split('.').filter(Boolean);
      return classes.every(c => this.classList.contains(c));
    }
    return this.tagName.toLowerCase() === stripped.toLowerCase();
  }

  closest(selector) {
    let curr = this;
    while (curr) {
      if (curr.matches(selector)) return curr;
      curr = curr.parentElement;
    }
    return null;
  }

  querySelectorAll(selector) {
    const out = [];
    const walk = (node) => {
      for (const child of node.children || []) {
        if (child.matches(selector)) out.push(child);
        walk(child);
      }
    };
    walk(this);
    return out;
  }

  querySelector(selector) {
    return this.querySelectorAll(selector)[0] || null;
  }
}

export function createMockCanvas(width = 450, height = 200) {
  const canvas = new MockElement('canvas');
  canvas.width = width;
  canvas.height = height;
  canvas.clientWidth = width;
  canvas.clientHeight = height;
  canvas._rect = { left: 10, top: 20, width, height };
  const ops = [];
  const ctx = {
    lineWidth: 1,
    lineCap: 'butt',
    lineJoin: 'miter',
    strokeStyle: '#000',
    fillStyle: '#000',
    ops,
    setTransform: (...args) => ops.push(['setTransform', ...args]),
    beginPath: () => ops.push(['beginPath']),
    arc: (...args) => ops.push(['arc', ...args]),
    fill: () => ops.push(['fill']),
    moveTo: (...args) => ops.push(['moveTo', ...args]),
    lineTo: (...args) => ops.push(['lineTo', ...args]),
    quadraticCurveTo: (...args) => ops.push(['quadraticCurveTo', ...args]),
    stroke: () => ops.push(['stroke']),
    clearRect: (...args) => ops.push(['clearRect', ...args]),
    drawImage: (...args) => ops.push(['drawImage', ...args])
  };
  canvas.getContext = () => ctx;
  canvas.toDataURL = (mime = 'image/png') => `data:${mime};base64,MOCKSIG==`;
  canvas._ctx = ctx;
  return canvas;
}

export function createMockStorage() {
  const map = new Map();
  return {
    getItem: key => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => map.set(key, String(value)),
    removeItem: key => map.delete(key),
    clear: () => map.clear(),
    _map: map
  };
}

export function installDomEnv({ href = 'https://legaltech.example/', origin = 'https://legaltech.example' } = {}) {
  const saved = {
    window: Object.getOwnPropertyDescriptor(globalThis, 'window'),
    document: Object.getOwnPropertyDescriptor(globalThis, 'document'),
    localStorage: Object.getOwnPropertyDescriptor(globalThis, 'localStorage'),
    CustomEvent: Object.getOwnPropertyDescriptor(globalThis, 'CustomEvent'),
    Image: Object.getOwnPropertyDescriptor(globalThis, 'Image'),
    requestAnimationFrame: Object.getOwnPropertyDescriptor(globalThis, 'requestAnimationFrame'),
    cancelAnimationFrame: Object.getOwnPropertyDescriptor(globalThis, 'cancelAnimationFrame'),
    alert: Object.getOwnPropertyDescriptor(globalThis, 'alert'),
    URL: Object.getOwnPropertyDescriptor(globalThis, 'URL')
  };

  const root = new MockElement('html');
  const head = new MockElement('head');
  const body = new MockElement('body');
  root.appendChild(head);
  root.appendChild(body);

  const byId = new Map();
  const registerElement = (el, parent = body) => {
    if (el.id) byId.set(el.id, el);
    if (parent && el.parentElement !== parent) parent.appendChild(el);
    return el;
  };

  const documentMock = {
    documentElement: root,
    head,
    body,
    title: 'Initial Title',
    listeners: new Map(),
    createElement: (tag) => new MockElement(tag),
    getElementById: (id) => {
      if (byId.has(id)) return byId.get(id);
      return root.querySelector(`#${id}`);
    },
    querySelector: (sel) => root.querySelector(sel),
    querySelectorAll: (sel) => root.querySelectorAll(sel),
    addEventListener: (type, fn) => {
      if (!documentMock.listeners.has(type)) documentMock.listeners.set(type, []);
      documentMock.listeners.get(type).push(fn);
    },
    removeEventListener: (type, fn) => {
      const list = documentMock.listeners.get(type) || [];
      documentMock.listeners.set(type, list.filter(f => f !== fn));
    }
  };

  const urlObj = new URL(href);
  const windowListeners = new Map();
  const windowMock = {
    location: {
      href: urlObj.href,
      origin: origin || urlObj.origin,
      protocol: urlObj.protocol,
      host: urlObj.host,
      hostname: urlObj.hostname,
      pathname: urlObj.pathname,
      search: urlObj.search,
      hash: urlObj.hash
    },
    innerWidth: 1440,
    innerHeight: 900,
    devicePixelRatio: 2,
    parent: null,
    opener: null,
    history: { replaceState() {} },
    matchMedia: () => ({ matches: false, addEventListener() {} }),
    addEventListener: (type, fn) => {
      if (!windowListeners.has(type)) windowListeners.set(type, []);
      windowListeners.get(type).push(fn);
    },
    removeEventListener: (type, fn) => {
      const list = windowListeners.get(type) || [];
      windowListeners.set(type, list.filter(f => f !== fn));
    },
    dispatchEvent: (evt) => {
      const list = windowListeners.get(evt?.type) || [];
      list.forEach(fn => fn(evt));
      return true;
    },
    printCalls: 0,
    print: () => { windowMock.printCalls++; },
    _listeners: windowListeners
  };

  const localStorageMock = createMockStorage();

  class MockCustomEvent {
    constructor(type, init = {}) {
      this.type = type;
      this.detail = init.detail;
    }
  }

  class MockImage {
    constructor() {
      this.naturalWidth = 200;
      this.naturalHeight = 100;
      this.width = 200;
      this.height = 100;
      this.onload = null;
      this._src = '';
    }
    get src() {
      return this._src;
    }
    set src(val) {
      this._src = val;
      if (typeof this.onload === 'function') this.onload();
    }
  }

  const NativeURL = globalThis.URL;
  class WrappedURL extends NativeURL {
    static createObjectURL(blob) {
      WrappedURL._createdBlobs.push(blob);
      return `blob:mock-${WrappedURL._createdBlobs.length}`;
    }
    static revokeObjectURL(url) {
      WrappedURL._revokedUrls.push(url);
    }
  }
  WrappedURL._createdBlobs = [];
  WrappedURL._revokedUrls = [];

  const alerts = [];
  globalThis.window = windowMock;
  globalThis.document = documentMock;
  globalThis.localStorage = localStorageMock;
  globalThis.CustomEvent = MockCustomEvent;
  globalThis.Image = MockImage;
  globalThis.requestAnimationFrame = () => 1;
  globalThis.cancelAnimationFrame = () => {};
  globalThis.alert = (msg) => { alerts.push(String(msg)); };
  globalThis.URL = WrappedURL;

  return {
    window: windowMock,
    document: documentMock,
    localStorage: localStorageMock,
    alerts,
    URL: WrappedURL,
    registerElement,
    createElement: (tag, attrs) => new MockElement(tag, attrs),
    restore: () => {
      for (const [key, desc] of Object.entries(saved)) {
        if (desc) Object.defineProperty(globalThis, key, desc);
        else delete globalThis[key];
      }
    }
  };
}
