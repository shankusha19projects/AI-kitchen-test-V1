// DOT STAR AI Kitchen - SVG Floor Plan Renderer

const KitchenRenderer = (() => {

  const COLORS = {
    wall: '#1B3A6B',
    wallFill: '#0d2040',
    counter: '#4a6080',
    counterFill: '#2E75B6',
    island: '#2a4a6a',
    islandFill: '#1B3A6B',
    fridge: '#6c8cb0',
    stove: '#c05020',
    sink: '#40a0c0',
    dishwasher: '#5080a0',
    door: '#C8860A',
    dimension: '#C8860A',
    text: '#e0e8f0',
    grid: 'rgba(44,116,182,0.1)',
    background: 'rgba(10,14,26,0.0)'
  };

  function ftToSvg(ft, scale) {
    return ft * scale;
  }

  function drawGrid(svg, width, height, scale, padding) {
    const gridStep = scale; // 1 ft grid
    for (let x = 0; x <= width; x++) {
      const px = padding + x * scale;
      const line = createEl('line', {
        x1: px, y1: padding, x2: px, y2: padding + height * scale,
        stroke: COLORS.grid, 'stroke-width': 0.5
      });
      svg.appendChild(line);
    }
    for (let y = 0; y <= height; y++) {
      const py = padding + y * scale;
      const line = createEl('line', {
        x1: padding, y1: py, x2: padding + width * scale, y2: py,
        stroke: COLORS.grid, 'stroke-width': 0.5
      });
      svg.appendChild(line);
    }
  }

  function createEl(tag, attrs = {}) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    return el;
  }

  function drawRoom(svg, layout, dimensions, scale, padding) {
    const { length: W, width: D } = dimensions;
    const pw = W * scale;
    const pd = D * scale;
    const wallT = Math.max(scale * 0.4, 4);

    if (layout === 'L') {
      // L-shape: full rectangle minus top-right quadrant
      const cutW = pw * 0.45;
      const cutD = pd * 0.45;
      const pts = [
        [padding, padding],
        [padding + pw, padding],
        [padding + pw, padding + pd - cutD],
        [padding + pw - cutW, padding + pd - cutD],
        [padding + pw - cutW, padding + pd],
        [padding, padding + pd]
      ].map(p => p.join(',')).join(' ');

      const poly = createEl('polygon', {
        points: pts,
        fill: 'rgba(13,32,64,0.6)',
        stroke: COLORS.wall,
        'stroke-width': wallT,
        'stroke-linejoin': 'round'
      });
      svg.appendChild(poly);
    } else if (layout === 'U') {
      // U-shape: rectangle with center bottom cut out
      const cutW = pw * 0.35;
      const cutD = pd * 0.45;
      const cutX = padding + (pw - cutW) / 2;
      const pts = [
        [padding, padding],
        [padding + pw, padding],
        [padding + pw, padding + pd],
        [cutX + cutW, padding + pd],
        [cutX + cutW, padding + pd - cutD],
        [cutX, padding + pd - cutD],
        [cutX, padding + pd],
        [padding, padding + pd]
      ].map(p => p.join(',')).join(' ');

      const poly = createEl('polygon', {
        points: pts,
        fill: 'rgba(13,32,64,0.6)',
        stroke: COLORS.wall,
        'stroke-width': wallT,
        'stroke-linejoin': 'round'
      });
      svg.appendChild(poly);
    } else {
      // Galley: simple rectangle
      const rect = createEl('rect', {
        x: padding, y: padding, width: pw, height: pd,
        fill: 'rgba(13,32,64,0.6)',
        stroke: COLORS.wall,
        'stroke-width': wallT,
        rx: 2
      });
      svg.appendChild(rect);
    }
  }

  function drawCounters(svg, layout, dimensions, scale, padding) {
    const { length: W, width: D } = dimensions;
    const pw = W * scale;
    const pd = D * scale;
    const counterDepth = scale * 2; // 2 ft deep counter
    const counterColor = COLORS.counterFill;

    if (layout === 'L') {
      // Bottom wall counter
      const c1 = createEl('rect', {
        x: padding, y: padding + pd - counterDepth,
        width: pw * 0.55, height: counterDepth,
        fill: counterColor, stroke: '#5590d0', 'stroke-width': 1,
        rx: 1, opacity: 0.85
      });
      svg.appendChild(c1);
      addLabel(svg, 'Counter', padding + pw * 0.27, padding + pd - counterDepth / 2);

      // Left wall counter
      const c2 = createEl('rect', {
        x: padding, y: padding,
        width: counterDepth, height: pd,
        fill: counterColor, stroke: '#5590d0', 'stroke-width': 1,
        rx: 1, opacity: 0.85
      });
      svg.appendChild(c2);

    } else if (layout === 'U') {
      // Top wall counter
      const c1 = createEl('rect', {
        x: padding, y: padding,
        width: pw, height: counterDepth,
        fill: counterColor, stroke: '#5590d0', 'stroke-width': 1,
        opacity: 0.85
      });
      svg.appendChild(c1);
      addLabel(svg, 'Counter', padding + pw / 2, padding + counterDepth / 2);

      // Left wall counter
      const c2 = createEl('rect', {
        x: padding, y: padding,
        width: counterDepth, height: pd * 0.55,
        fill: counterColor, stroke: '#5590d0', 'stroke-width': 1,
        opacity: 0.85
      });
      svg.appendChild(c2);

      // Right wall counter
      const c3 = createEl('rect', {
        x: padding + pw - counterDepth, y: padding,
        width: counterDepth, height: pd * 0.55,
        fill: counterColor, stroke: '#5590d0', 'stroke-width': 1,
        opacity: 0.85
      });
      svg.appendChild(c3);

    } else {
      // Galley: two parallel counters
      const c1 = createEl('rect', {
        x: padding, y: padding,
        width: pw, height: counterDepth,
        fill: counterColor, stroke: '#5590d0', 'stroke-width': 1,
        opacity: 0.85
      });
      svg.appendChild(c1);
      addLabel(svg, 'Counter', padding + pw / 2, padding + counterDepth / 2);

      const c2 = createEl('rect', {
        x: padding, y: padding + pd - counterDepth,
        width: pw, height: counterDepth,
        fill: counterColor, stroke: '#5590d0', 'stroke-width': 1,
        opacity: 0.85
      });
      svg.appendChild(c2);
      addLabel(svg, 'Counter', padding + pw / 2, padding + pd - counterDepth / 2);
    }
  }

  function drawAppliances(svg, layout, dimensions, scale, padding) {
    const { length: W, width: D } = dimensions;
    const pw = W * scale;
    const pd = D * scale;
    const appSize = scale * 2;
    const counterDepth = scale * 2;

    const appliances = [];

    if (layout === 'L') {
      appliances.push(
        { label: 'Fridge', x: padding + pw * 0.02, y: padding + pd - counterDepth, w: appSize * 1.2, h: counterDepth, color: '#5570a0' },
        { label: 'Stove', x: padding + pw * 0.22, y: padding + pd - counterDepth, w: appSize, h: counterDepth, color: '#c05020' },
        { label: 'Sink', x: padding + pw * 0.38, y: padding + pd - counterDepth, w: appSize, h: counterDepth, color: '#2090b0' }
      );
    } else if (layout === 'U') {
      appliances.push(
        { label: 'Fridge', x: padding, y: padding + counterDepth, w: counterDepth, h: appSize * 1.2, color: '#5570a0' },
        { label: 'Stove', x: padding + pw * 0.3, y: padding, w: appSize, h: counterDepth, color: '#c05020' },
        { label: 'Sink', x: padding + pw * 0.55, y: padding, w: appSize, h: counterDepth, color: '#2090b0' },
        { label: 'D/W', x: padding + pw - counterDepth, y: padding + counterDepth, w: counterDepth, h: appSize, color: '#4080a0' }
      );
    } else {
      appliances.push(
        { label: 'Fridge', x: padding + pw * 0.05, y: padding, w: appSize * 1.2, h: counterDepth, color: '#5570a0' },
        { label: 'Stove', x: padding + pw * 0.4, y: padding, w: appSize, h: counterDepth, color: '#c05020' },
        { label: 'Sink', x: padding + pw * 0.65, y: padding + pd - counterDepth, w: appSize, h: counterDepth, color: '#2090b0' }
      );
    }

    appliances.forEach(app => {
      const rect = createEl('rect', {
        x: app.x, y: app.y, width: app.w, height: app.h,
        fill: app.color, stroke: '#ffffff', 'stroke-width': 1,
        rx: 2, opacity: 0.9
      });
      svg.appendChild(rect);
      addLabel(svg, app.label, app.x + app.w / 2, app.y + app.h / 2, 8);
    });
  }

  function drawDimensions(svg, dimensions, scale, padding) {
    const { length: W, width: D } = dimensions;
    const pw = W * scale;
    const pd = D * scale;
    const offset = 18;
    const tickSize = 6;

    // Width dimension (bottom)
    const dimY = padding + pd + offset;
    const dimLine = createEl('line', {
      x1: padding, y1: dimY, x2: padding + pw, y2: dimY,
      stroke: COLORS.dimension, 'stroke-width': 1.5
    });
    svg.appendChild(dimLine);

    [padding, padding + pw].forEach(x => {
      const tick = createEl('line', {
        x1: x, y1: dimY - tickSize / 2, x2: x, y2: dimY + tickSize / 2,
        stroke: COLORS.dimension, 'stroke-width': 1.5
      });
      svg.appendChild(tick);
    });

    const wLabel = createEl('text', {
      x: padding + pw / 2, y: dimY + 14,
      'text-anchor': 'middle', fill: COLORS.dimension,
      'font-size': '11', 'font-family': 'Inter, sans-serif', 'font-weight': '600'
    });
    wLabel.textContent = `${W} ft`;
    svg.appendChild(wLabel);

    // Depth dimension (right)
    const dimX = padding + pw + offset;
    const dimLine2 = createEl('line', {
      x1: dimX, y1: padding, x2: dimX, y2: padding + pd,
      stroke: COLORS.dimension, 'stroke-width': 1.5
    });
    svg.appendChild(dimLine2);

    [padding, padding + pd].forEach(y => {
      const tick = createEl('line', {
        x1: dimX - tickSize / 2, y1: y, x2: dimX + tickSize / 2, y2: y,
        stroke: COLORS.dimension, 'stroke-width': 1.5
      });
      svg.appendChild(tick);
    });

    const dLabel = createEl('text', {
      x: dimX + 14, y: padding + pd / 2 + 4,
      'text-anchor': 'middle', fill: COLORS.dimension,
      'font-size': '11', 'font-family': 'Inter, sans-serif', 'font-weight': '600',
      transform: `rotate(90, ${dimX + 14}, ${padding + pd / 2 + 4})`
    });
    dLabel.textContent = `${D} ft`;
    svg.appendChild(dLabel);
  }

  function addLabel(svg, text, x, y, size = 9) {
    const label = createEl('text', {
      x, y: y + 3,
      'text-anchor': 'middle', fill: '#e0e8f0',
      'font-size': size, 'font-family': 'Inter, sans-serif',
      'font-weight': '500', 'pointer-events': 'none'
    });
    label.textContent = text;
    svg.appendChild(label);
  }

  function drawCompassRose(svg, svgWidth, svgHeight) {
    const cx = svgWidth - 28, cy = 28, r = 14;
    const circle = createEl('circle', {
      cx, cy, r,
      fill: 'rgba(27,58,107,0.7)', stroke: '#C8860A', 'stroke-width': 1
    });
    svg.appendChild(circle);

    const north = createEl('text', {
      x: cx, y: cy - 4,
      'text-anchor': 'middle', fill: '#C8860A',
      'font-size': '8', 'font-weight': '700', 'font-family': 'Inter, sans-serif'
    });
    north.textContent = 'N';
    svg.appendChild(north);

    const arrow = createEl('polygon', {
      points: `${cx},${cy - 12} ${cx - 3},${cy - 2} ${cx + 3},${cy - 2}`,
      fill: '#C8860A'
    });
    svg.appendChild(arrow);
  }

  function renderKitchenFloorPlan(svgElement, layout, dimensions, styleId) {
    // Clear existing
    while (svgElement.firstChild) svgElement.removeChild(svgElement.firstChild);

    const svgWidth = svgElement.clientWidth || 280;
    const svgHeight = svgElement.clientHeight || 200;

    svgElement.setAttribute('viewBox', `0 0 ${svgWidth} ${svgHeight}`);
    svgElement.setAttribute('width', svgWidth);
    svgElement.setAttribute('height', svgHeight);

    const padding = 30;
    const availW = svgWidth - padding * 2 - 40; // extra for dim labels
    const availH = svgHeight - padding * 2 - 30;

    const { length: W, width: D } = dimensions;
    const scale = Math.min(availW / W, availH / D);

    // Background
    const bg = createEl('rect', {
      x: 0, y: 0, width: svgWidth, height: svgHeight,
      fill: '#070b14', rx: 6
    });
    svgElement.appendChild(bg);

    // Grid
    drawGrid(svgElement, W, D, scale, padding);

    // Room shape
    drawRoom(svgElement, layout, dimensions, scale, padding);

    // Counters
    drawCounters(svgElement, layout, dimensions, scale, padding);

    // Appliances
    drawAppliances(svgElement, layout, dimensions, scale, padding);

    // Dimension annotations
    drawDimensions(svgElement, dimensions, scale, padding);

    // Compass rose
    drawCompassRose(svgElement, svgWidth, svgHeight);

    // Layout label
    const layoutLabel = createEl('text', {
      x: padding, y: padding - 8,
      fill: '#C8860A', 'font-size': '10', 'font-weight': '600',
      'font-family': 'Inter, sans-serif'
    });
    const layoutNames = { L: 'L-Shape', U: 'U-Shape', G: 'Galley' };
    layoutLabel.textContent = layoutNames[layout] || layout;
    svgElement.appendChild(layoutLabel);
  }

  // Render to a container div using an SVG element
  function renderToContainer(container, layout, dimensions, styleId) {
    let svg = container.querySelector('svg.floor-plan');
    if (!svg) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.classList.add('floor-plan');
      svg.style.width = '100%';
      svg.style.height = '100%';
      container.appendChild(svg);
    }
    // Force dimensions from container
    const rect = container.getBoundingClientRect();
    svg.setAttribute('width', rect.width || 280);
    svg.setAttribute('height', rect.height || 180);
    renderKitchenFloorPlan(svg, layout, dimensions, styleId);
    return svg;
  }

  return { renderKitchenFloorPlan, renderToContainer };
})();
