/**
 * Digital Canvas Signature Capture Module
 */

export class SignaturePad {
  constructor(canvasElement) {
    this.canvas = canvasElement;
    this.ctx = canvasElement.getContext('2d');
    this.isDrawing = false;
    this.hasDrawn = false;
    this.points = [];
    this._lastMid = null;
    this._ratio = 1;
    this._loadToken = 0;
    this._resizeTimer = null;
    this._pendingResizeData = '';
    this.setupCanvas();
    this.bindEvents();

    window.addEventListener('resize', () => {
      const modal = document.getElementById('signature-modal');
      if (!modal || !modal.classList.contains('open')) return;
      if (!this._pendingResizeData && this.hasDrawn) {
        this._pendingResizeData = this.toDataURL();
      }
      clearTimeout(this._resizeTimer);
      this._resizeTimer = setTimeout(() => {
        const data = this._pendingResizeData || (this.hasDrawn ? this.toDataURL() : '');
        this._pendingResizeData = '';
        this.setupCanvas();
        if (data) this.loadDataURL(data);
      }, 120);
    });
  }

  getCanvasSize() {
    const rect = this.canvas.getBoundingClientRect();
    const width = rect.width || this.canvas.clientWidth || (window.innerWidth < 500 ? window.innerWidth - 60 : 450);
    const height = rect.height || this.canvas.clientHeight || 200;
    return { width, height };
  }

  setupCanvas() {
    this._ratio = Math.max(window.devicePixelRatio || 1, 1);
    const ratio = this._ratio;
    const { width, height } = this.getCanvasSize();

    this.canvas.width = width * ratio;
    this.canvas.height = height * ratio;
    this.ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    this.ctx.lineWidth = 2.8;
    this.ctx.lineCap = 'round';
    this.ctx.lineJoin = 'round';
    this.ctx.strokeStyle = '#1e3a8a';
    this.ctx.fillStyle = '#1e3a8a';
  }

  bindEvents() {
    // Mouse
    this.canvas.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      this.startDrawing(e);
    });
    this.canvas.addEventListener('mousemove', (e) => this.draw(e));
    window.addEventListener('mouseup', () => this.stopDrawing());

    // Touch
    this.canvas.addEventListener('touchstart', (e) => {
      if (!e.touches || !e.touches.length) return;
      e.preventDefault();
      this.startDrawing(e.touches[0]);
    }, { passive: false });

    this.canvas.addEventListener('touchmove', (e) => {
      if (!e.touches || !e.touches.length) return;
      e.preventDefault();
      this.draw(e.touches[0]);
    }, { passive: false });

    this.canvas.addEventListener('touchend', (e) => {
      e.preventDefault();
      this.stopDrawing();
    }, { passive: false });

    this.canvas.addEventListener('touchcancel', () => {
      this.stopDrawing();
    });
  }

  getCoordinates(event) {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top
    };
  }

  startDrawing(event) {
    this.isDrawing = true;
    const { x, y } = this.getCoordinates(event);
    this.points = [{ x, y }];
    this._lastMid = { x, y };
    this.ctx.beginPath();
    this.ctx.arc(x, y, this.ctx.lineWidth / 2, 0, Math.PI * 2);
    this.ctx.fill();
    this.hasDrawn = true;
  }

  draw(event) {
    if (!this.isDrawing) return;
    const { x, y } = this.getCoordinates(event);
    this.points.push({ x, y });

    if (this.points.length >= 3) {
      const prev = this.points[this.points.length - 2];
      const curr = this.points[this.points.length - 1];
      const mid = { x: (prev.x + curr.x) / 2, y: (prev.y + curr.y) / 2 };
      this.ctx.beginPath();
      this.ctx.moveTo(this._lastMid.x, this._lastMid.y);
      this.ctx.quadraticCurveTo(prev.x, prev.y, mid.x, mid.y);
      this.ctx.stroke();
      this._lastMid = mid;
    } else if (this.points.length === 2) {
      const p0 = this.points[0];
      const p1 = this.points[1];
      const mid = { x: (p0.x + p1.x) / 2, y: (p0.y + p1.y) / 2 };
      this.ctx.beginPath();
      this.ctx.moveTo(p0.x, p0.y);
      this.ctx.lineTo(mid.x, mid.y);
      this.ctx.stroke();
      this._lastMid = mid;
    }
    this.hasDrawn = true;
  }

  stopDrawing() {
    if (!this.isDrawing) return;
    if (this.points.length >= 2 && this._lastMid) {
      const last = this.points[this.points.length - 1];
      this.ctx.beginPath();
      this.ctx.moveTo(this._lastMid.x, this._lastMid.y);
      this.ctx.lineTo(last.x, last.y);
      this.ctx.stroke();
    }
    this.isDrawing = false;
    this.points = [];
    this._lastMid = null;
  }

  clear() {
    this._loadToken++;
    const ratio = this._ratio || 1;
    this.ctx.clearRect(0, 0, this.canvas.width / ratio, this.canvas.height / ratio);
    this.hasDrawn = false;
    this.points = [];
    this._lastMid = null;
  }

  isEmpty() {
    return !this.hasDrawn;
  }

  toDataURL() {
    if (this.isEmpty()) return '';
    return this.canvas.toDataURL('image/png');
  }

  loadDataURL(dataURL) {
    if (!dataURL) return;
    const token = ++this._loadToken;
    const img = new Image();
    img.onload = () => {
      if (token !== this._loadToken) return;
      const ratio = this._ratio || 1;
      this.ctx.clearRect(0, 0, this.canvas.width / ratio, this.canvas.height / ratio);
      const { width, height } = this.getCanvasSize();
      const imgW = img.naturalWidth || img.width || width;
      const imgH = img.naturalHeight || img.height || height;
      const scale = Math.min(width / imgW, height / imgH);
      const drawW = imgW * scale;
      const drawH = imgH * scale;
      const offsetX = (width - drawW) / 2;
      const offsetY = (height - drawH) / 2;
      this.ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
      this.hasDrawn = true;
    };
    img.src = dataURL;
  }
}
