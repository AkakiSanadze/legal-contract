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
    this.setupCanvas();
    this.bindEvents();

    window.addEventListener('resize', () => {
      // Re-setup if modal is currently open
      const modal = document.getElementById('signature-modal');
      if (modal && modal.classList.contains('open')) {
        const data = this.toDataURL();
        this.setupCanvas();
        if (data) this.loadDataURL(data);
      }
    });
  }

  setupCanvas() {
    const ratio = Math.max(window.devicePixelRatio || 1, 1);
    const rect = this.canvas.getBoundingClientRect();
    const width = rect.width || (window.innerWidth < 500 ? window.innerWidth - 60 : 450);
    const height = rect.height || 200;

    this.canvas.width = width * ratio;
    this.canvas.height = height * ratio;
    this.ctx.scale(ratio, ratio);
    this.ctx.lineWidth = 2.8;
    this.ctx.lineCap = 'round';
    this.ctx.lineJoin = 'round';
    this.ctx.strokeStyle = '#1e3a8a';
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
    this.hasDrawn = true;
    const { x, y } = this.getCoordinates(event);
    this.points = [{ x, y }];
    this.ctx.beginPath();
    this.ctx.moveTo(x, y);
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
  }

  stopDrawing() {
    if (this.isDrawing) {
      this.isDrawing = false;
      this.points = [];
    }
  }

  clear() {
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
    const img = new Image();
    img.onload = () => {
      this.clear();
      const rect = this.canvas.getBoundingClientRect();
      this.ctx.drawImage(img, 0, 0, rect.width, rect.height);
      this.hasDrawn = true;
    };
    img.src = dataURL;
  }
}
