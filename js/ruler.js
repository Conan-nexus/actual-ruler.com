/**
 * ruler.js — Online ruler tool logic
 * Features:
 *  - Screen calibration (diagonal input or device preset)
 *  - Auto pixel density detection via devicePixelRatio
 *  - Canvas-drawn ruler with cm/mm/inch markings
 *  - Click-and-drag measurement between two points on the ruler
 *  - Responsive, touch-friendly
 */

(function () {
  'use strict';

  const DPR = window.devicePixelRatio || 1;
  const MM_PER_INCH = 25.4;

  // Default PPI: 96 is standard, but we'll auto-detect from DPR
  let currentPPI = 96 * DPR;
  let calibratedPPI = null; // user-calibrated PPI overrides auto
  let isCalibrated = false;

  // Canvas & measurement state
  const canvas = document.getElementById('rulerCanvas');
  const ctx = canvas.getContext('2d');
  let canvasWidth = 0;
  let canvasHeight = 140;

  // Drag measurement state
  let isDragging = false;
  let dragStartX = 0;
  let dragEndX = 0;

  // Device presets: name -> PPI
  const DEVICE_PRESETS = {
    macbook_13: 227,
    macbook_16: 226,
    macbook_14: 254,
    macbook_air_13: 227,
    macbook_air_15: 224,
    imac_24: 206,
    imac_27: 218,
    iphone_15: 460,
    iphone_15p: 460,
    iphone_14: 460,
    iphone_14p: 460,
    iphone_13: 460,
    iphone_se: 326,
    ipad_pro_11: 264,
    ipad_pro_13: 264,
    ipad_10: 264,
    ipad_air: 264,
    samsung_s24: 416,
    samsung_s23: 425,
    samsung_s22: 425,
    samsung_a54: 403,
    samsung_a34: 390,
    pixel_8: 427,
    pixel_7: 416,
    pixel_6: 411,
    xiaomi_14: 460,
    xiaomi_13t: 446,
    oneplus_12: 510,
    oneplus_11: 525,
    huawei_p60: 444,
    huawei_mate60: 440,
    surface_pro: 267,
    surface_laptop: 201,
    thinkpad_x1: 226,
    dell_xps_13: 192,
    dell_xps_15: 202,
    hp_spectre: 200,
  };

  // DOM refs
  const diagonalInput = document.getElementById('diagonalInput');
  const deviceSelect = document.getElementById('deviceSelect');
  const calibrateBtn = document.getElementById('calibrateBtn');
  const calibrationStatus = document.getElementById('calibrationStatus');
  const ppiDisplay = document.getElementById('ppiDisplay');
  const dragHint = document.getElementById('dragHint');
  const measureResult = document.getElementById('measureResult');
  const measureCm = document.getElementById('measureCm');
  const measureMm = document.getElementById('measureMm');
  const measureInch = document.getElementById('measureInch');

  // ===== CALIBRATION =====

  function getAutoPPI() {
    // Windows/ChromeOS often report DPR=1 on 96dpi; try navigator or estimate
    const ref = 96;
    return Math.round(ref * DPR);
  }

  function getDiagonalFromScreen() {
    // Best-effort: some browsers expose screen diagonal
    // Not universally available; return null
    return null;
  }

  function calibrateFromDiagonal(diagonalInches) {
    if (!diagonalInches || diagonalInches <= 0) {
      showStatus(false, 'Please enter a valid screen diagonal.');
      return false;
    }
    // Calculate PPI: screen resolution diagonal / physical diagonal
    const sw = screen.width;
    const sh = screen.height;
    const pxDiagonal = Math.sqrt(sw * sw + sh * sh);
    const ppi = Math.round(pxDiagonal / diagonalInches);
    if (ppi < 60 || ppi > 1000) {
      showStatus(false, `Calculated PPI (${ppi}) seems out of range. Check your diagonal.`);
      return false;
    }
    calibratedPPI = ppi;
    isCalibrated = true;
    currentPPI = ppi;
    updatePPIDisplay();
    drawRuler();
    showStatus(true, `${t('calibrate_success')} ${ppi} PPI.`);
    return true;
  }

  function calibrateFromPreset(ppi) {
    if (!ppi || ppi < 60 || ppi > 1000) {
      showStatus(false, 'Invalid device preset.');
      return false;
    }
    calibratedPPI = ppi;
    isCalibrated = true;
    currentPPI = ppi;
    updatePPIDisplay();
    drawRuler();
    showStatus(true, `${t('calibrate_success')} ${ppi} PPI.`);
    return true;
  }

  function resetCalibration() {
    calibratedPPI = null;
    isCalibrated = false;
    currentPPI = Math.round(96 * DPR);
    updatePPIDisplay();
    drawRuler();
    calibrationStatus.style.display = 'none';
  }

  function updatePPIDisplay() {
    ppiDisplay.textContent = `${t('ppi_label')} ${currentPPI}`;
  }

  function showStatus(success, msg) {
    calibrationStatus.textContent = msg;
    calibrationStatus.className = 'calibration-status ' + (success ? 'success' : 'error');
    calibrationStatus.style.display = 'block';
  }

  // ===== RULER DRAWING =====

  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const w = rect.width;
    if (w === 0) return;
    const dpr = window.devicePixelRatio || 1;
    canvasWidth = w;
    canvasHeight = Math.max(140, Math.min(200, w * 0.18));
    canvas.style.width = w + 'px';
    canvas.style.height = canvasHeight + 'px';
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(canvasHeight * dpr);
    ctx.scale(dpr, dpr);
    drawRuler();
  }

  function drawRuler() {
    const w = canvasWidth;
    const h = canvasHeight;
    if (w === 0) return;

    ctx.clearRect(0, 0, w, h);

    // Background
    ctx.fillStyle = '#fffde7';
    ctx.fillRect(0, 0, w, h);

    // Shadow at top
    ctx.fillStyle = 'rgba(0,0,0,0.05)';
    ctx.fillRect(0, 0, w, 3);

    // Units per pixel
    const pxPerCm = currentPPI / MM_PER_INCH * 10;
    const pxPerMm = pxPerCm / 10;
    const totalCm = Math.floor(w / pxPerCm);
    const totalInches = Math.floor(w / currentPPI);

    // --- CM / MM markings ---
    const rulerTop = 8;
    const rulerHeight = h - 16;
    const cmLabelY = rulerTop + 6;
    const cmTickY1 = rulerTop + 2;
    const cmTickY2 = rulerTop + 24;
    const halfCmTickY = rulerTop + 14;
    const mmTickY = rulerTop + 10;

    ctx.fillStyle = '#1e293b';
    ctx.font = '10px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';

    for (let cm = 0; cm <= totalCm; cm++) {
      const x = cm * pxPerCm;
      if (x > w) break;

      // 1cm major tick
      ctx.beginPath();
      ctx.moveTo(x, cmTickY1);
      ctx.lineTo(x, cmTickY2);
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // cm label
      if (cm > 0 || true) {
        ctx.fillStyle = '#1e293b';
        ctx.font = '9px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(cm + 'cm', x, cmLabelY + 20);
      }

      // 0.5cm tick
      if (cm < totalCm) {
        const xHalf = x + pxPerCm * 0.5;
        ctx.beginPath();
        ctx.moveTo(xHalf, halfCmTickY);
        ctx.lineTo(xHalf, halfCmTickY + 10);
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // mm ticks between cm marks
      if (cm < totalCm) {
        for (let mm = 1; mm < 10; mm++) {
          if (mm === 5) continue; // already drew half-cm
          const xMm = x + mm * pxPerMm;
          if (xMm > w) break;
          ctx.beginPath();
          ctx.moveTo(xMm, mmTickY);
          ctx.lineTo(xMm, mmTickY + 6);
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    // --- Inch markings ---
    const inchTop = rulerTop + 34;
    const inchTickY1 = inchTop + 2;
    const inchTickY2 = inchTop + 20;
    const halfInchY = inchTop + 12;
    const quarterInchY = inchTop + 8;

    ctx.fillStyle = '#2563eb';
    ctx.font = '9px sans-serif';
    ctx.textAlign = 'center';

    for (let inch = 0; inch <= totalInches; inch++) {
      const x = inch * currentPPI;
      if (x > w) break;

      // Major inch tick
      ctx.beginPath();
      ctx.moveTo(x, inchTickY1);
      ctx.lineTo(x, inchTickY2);
      ctx.strokeStyle = '#2563eb';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // inch label
      ctx.fillStyle = '#2563eb';
      ctx.font = '9px sans-serif';
      ctx.fillText(inch + '"', x, inchTickY2 + 4);

      // Half-inch
      if (inch < totalInches) {
        const xHalf = x + currentPPI * 0.5;
        ctx.beginPath();
        ctx.moveTo(xHalf, halfInchY);
        ctx.lineTo(xHalf, halfInchY + 8);
        ctx.strokeStyle = '#3b82f6';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Quarter-inch
      if (inch < totalInches) {
        for (let q = 1; q < 4; q++) {
          if (q === 2) continue; // already half
          const xQ = x + currentPPI * q * 0.25;
          if (xQ > w) break;
          ctx.beginPath();
          ctx.moveTo(xQ, quarterInchY);
          ctx.lineTo(xQ, quarterInchY + 5);
          ctx.strokeStyle = '#93c5fd';
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    // Bottom line
    ctx.beginPath();
    ctx.moveTo(0, h - 1);
    ctx.lineTo(w, h - 1);
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Drag overlay if measuring
    if (isDragging || (dragStartX !== 0 && dragEndX !== 0)) {
      drawDragOverlay();
    }
  }

  function drawDragOverlay() {
    if (dragStartX === 0 && dragEndX === 0) return;
    const x1 = Math.min(dragStartX, dragEndX);
    const x2 = Math.max(dragStartX, dragEndX);
    const w = canvasWidth;
    const h = canvasHeight;

    // Highlighted region
    ctx.fillStyle = 'rgba(37, 99, 235, 0.15)';
    ctx.fillRect(x1, 0, x2 - x1, h);

    // Boundary lines
    ctx.beginPath();
    ctx.moveTo(x1, 0);
    ctx.lineTo(x1, h);
    ctx.moveTo(x2, 0);
    ctx.lineTo(x2, h);
    ctx.strokeStyle = '#2563eb';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 3]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Measurement label
    const px = x2 - x1;
    const cm = px / (currentPPI / MM_PER_INCH * 10);
    const mm = cm * 10;
    const inches = px / currentPPI;

    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 12px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    const label = `${cm.toFixed(1)} cm / ${mm.toFixed(0)} mm / ${inches.toFixed(2)}"`;
    ctx.fillText(label, x1 + (x2 - x1) / 2, h - 4);

    // Arrow heads
    drawArrow(ctx, x1, h - 14, x2, h - 14);
  }

  function drawArrow(ctx, x1, y1, x2, y2) {
    const headLen = 6;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = '#2563eb';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Left arrowhead
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x1 + headLen, y1 - 3);
    ctx.lineTo(x1 + headLen, y1 + 3);
    ctx.closePath();
    ctx.fillStyle = '#2563eb';
    ctx.fill();

    // Right arrowhead
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - headLen, y2 - 3);
    ctx.lineTo(x2 - headLen, y2 + 3);
    ctx.closePath();
    ctx.fill();
  }

  // ===== DRAG MEASUREMENT =====

  function getCanvasX(clientX) {
    const rect = canvas.getBoundingClientRect();
    return clientX - rect.left;
  }

  function onPointerDown(e) {
    e.preventDefault();
    const x = getCanvasX(e.clientX || (e.touches && e.touches[0].clientX));
    isDragging = true;
    dragStartX = x;
    dragEndX = x;
    measureResult.classList.remove('visible');
  }

  function onPointerMove(e) {
    if (!isDragging) return;
    e.preventDefault();
    const x = getCanvasX(e.clientX || (e.touches && e.touches[0].clientX));
    dragEndX = Math.max(0, Math.min(x, canvasWidth));
    drawRuler();
  }

  function onPointerUp(e) {
    if (!isDragging) return;
    isDragging = false;
    const px = Math.abs(dragEndX - dragStartX);
    if (px < 5) {
      // Too small, reset
      dragStartX = 0;
      dragEndX = 0;
      drawRuler();
      return;
    }

    const cm = px / (currentPPI / MM_PER_INCH * 10);
    const mm = cm * 10;
    const inches = px / currentPPI;

    if (measureCm) measureCm.textContent = cm.toFixed(2);
    if (measureMm) measureMm.textContent = mm.toFixed(1);
    if (measureInch) measureInch.textContent = inches.toFixed(3);
    if (measureResult) measureResult.classList.add('visible');

    drawRuler();
  }

  function onPointerLeave(e) {
    if (isDragging) {
      // Complete the drag even if they leave
      onPointerUp(e);
    }
  }

  // ===== EVENT BINDING =====

  function bindRulerEvents() {
    // Mouse events
    canvas.addEventListener('mousedown', onPointerDown);
    canvas.addEventListener('mousemove', onPointerMove);
    canvas.addEventListener('mouseup', onPointerUp);
    canvas.addEventListener('mouseleave', onPointerLeave);

    // Touch events
    canvas.addEventListener('touchstart', onPointerDown, { passive: false });
    canvas.addEventListener('touchmove', onPointerMove, { passive: false });
    canvas.addEventListener('touchend', onPointerUp, { passive: false });
    canvas.addEventListener('touchcancel', onPointerUp, { passive: false });
  }

  // ===== CALIBRATION EVENT BINDING =====

  function bindCalibrationEvents() {
    calibrateBtn.addEventListener('click', function () {
      const diagonal = parseFloat(diagonalInput.value);
      if (diagonal && diagonal > 0) {
        calibrateFromDiagonal(diagonal);
        deviceSelect.value = '';
      } else {
        showStatus(false, 'Please enter a valid screen diagonal.');
      }
    });

    deviceSelect.addEventListener('change', function () {
      const val = this.value;
      if (val && DEVICE_PRESETS[val]) {
        calibrateFromPreset(DEVICE_PRESETS[val]);
        diagonalInput.value = '';
      }
    });

    diagonalInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        calibrateBtn.click();
      }
    });
  }

  // ===== RESIZE HANDLER =====

  let resizeTimer;
  function handleResize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      resizeCanvas();
    }, 150);
  }

  // ===== PUBLIC API =====

  function init() {
    // Auto-calibrate from DPR initially
    currentPPI = Math.round(96 * DPR);
    updatePPIDisplay();

    resizeCanvas();
    bindRulerEvents();
    bindCalibrationEvents();

    window.addEventListener('resize', handleResize);

    // Set initial hint
    if (dragHint) {
      dragHint.textContent = t('drag_hint');
    }
  }

  // Init on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Expose for translator re-init
  window.rulerJS = {
    redraw: function () {
      updatePPIDisplay();
      drawRuler();
      if (dragHint) dragHint.textContent = t('drag_hint');
    },
    resize: function () {
      resizeCanvas();
    }
  };
})();