(() => {
  const CANVAS_WIDTH = 1440;
  const CANVAS_HEIGHT = 18827;

  const viewport = document.getElementById('pageViewport');
  const scaler = document.getElementById('canvasScaler');

  function updateCanvasScale() {
    if (!viewport || !scaler) return;
    const vw = document.documentElement.clientWidth || window.innerWidth;
    const scale = vw / CANVAS_WIDTH;

    scaler.style.transform = `scale(${scale})`;
    viewport.style.height = `${Math.ceil(CANVAS_HEIGHT * scale)}px`;
  }

  window.addEventListener('resize', updateCanvasScale);
  updateCanvasScale();
})();
