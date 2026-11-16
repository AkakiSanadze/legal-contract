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
    const ratio = Math.max(window.devicePixelRatio || 1, 1);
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
    this.canvas.addEventListener('mousedown', (e) => this.startDrawing(e));
    this.canvas.addEventListener('mousemove', (e) => this.draw(e));
    window.addEventListener('mouseup', () => this.stopDrawing());

    // Touch
    this.canvas.addEventListener('touchstart', (e) => {
      e.preventDefault();
      const touch = e.touches[0];
      this.startDrawing(touch);
    }, { passive: false });

    this.canvas.addEventListener('touchmove', (e) => {
      e.preventDefault();
      const touch = e.touches[0];
      this.draw(touch);
    }, { passive: false });

    this.canvas.addEventListener('touchend', (e) => {
      e.preventDefault();
      this.stopDrawing();
    }, { passive: false });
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
    this.ctx.beginPath();
    this.ctx.arc(x, y, this.ctx.lineWidth / 2, 0, Math.PI * 2);
    this.ctx.fill();
    this.ctx.beginPath();
    this.ctx.moveTo(x, y);
    this.hasDrawn = true;
  }

  draw(event) {
    if (!this.isDrawing) return;
    const { x, y } = this.getCoordinates(event);
    this.points.push({ x, y });

    if (this.points.length >= 3) {
      const xc = (this.points[this.points.length - 2].x + this.points[this.points.length - 1].x) / 2;
      const yc = (this.points[this.points.length - 2].y + this.points[this.points.length - 1].y) / 2;
      this.ctx.quadraticCurveTo(this.points[this.points.length - 2].x, this.points[this.points.length - 2].y, xc, yc);
    } else {
      this.ctx.lineTo(x, y);
    }
    this.ctx.stroke();
    this.hasDrawn = true;
  }

  stopDrawing() {
    if (this.isDrawing) {
      this.isDrawing = false;
      this.points = [];
    }
  }

  clear() {
    this._loadToken++;
    const ratio = Math.max(window.devicePixelRatio || 1, 1);
    this.ctx.clearRect(0, 0, this.canvas.width / ratio, this.canvas.height / ratio);
    this.hasDrawn = false;
    this.points = [];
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
      const ratio = Math.max(window.devicePixelRatio || 1, 1);
      this.ctx.clearRect(0, 0, this.canvas.width / ratio, this.canvas.height / ratio);
      const { width, height } = this.getCanvasSize();
      this.ctx.drawImage(img, 0, 0, width, height);
      this.hasDrawn = true;
    };
    img.src = dataURL;
  }
}
