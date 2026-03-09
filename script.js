let currentPattern = 'grid';
const preview = document.getElementById('preview');
const output = document.getElementById('output');
const btnCopy = document.getElementById('btnCopy');
const cssModal = document.getElementById('cssModal');
const btnShowCss = document.getElementById('btnShowCss');
const btnCloseModal = document.getElementById('btnCloseModal');
const btnCloseModal2 = document.getElementById('btnCloseModal2');

const optionPanels = {
  grid: 'optionsGrid',
  dots: 'optionsDots',
  stripes: 'optionsStripes',
  checker: 'optionsChecker',
  cross: 'optionsCross',
  brick: 'optionsBrick',
  plaid: 'optionsPlaid',
  rings: 'optionsRings',
  triangles: 'optionsTriangles'
};

function switchOptions() {
  document.querySelectorAll('.pattern-options').forEach(el => el.classList.remove('active'));
  const panel = document.getElementById(optionPanels[currentPattern]);
  if (panel) panel.classList.add('active');
  document.querySelectorAll('.pattern-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.pattern === currentPattern);
  });
}

function get(id) {
  const el = document.getElementById(id);
  return el ? el.value : '';
}

function num(id, def = 0) {
  const v = parseFloat(get(id));
  return isNaN(v) ? def : v;
}

function generateGrid() {
  const bg = get('grid_bg');
  const line = get('grid_line');
  const lineW = num('grid_lineWidth', 20);
  const cell = num('grid_cellSize', 40);
  const offset = num('grid_offset', 10);
  const css = `.pattern {\n  background-color: ${bg};\n  background-image:\n    linear-gradient(90deg, ${line} ${lineW}px, transparent ${lineW}px),\n    linear-gradient(${line} ${lineW}px, transparent ${lineW}px);\n  background-position: ${offset}px ${offset}px;\n  background-size: ${cell}px ${cell}px;\n}`;
  preview.style.cssText = `background-color: ${bg}; background-image: linear-gradient(90deg, ${line} ${lineW}px, transparent ${lineW}px), linear-gradient(${line} ${lineW}px, transparent ${lineW}px); background-position: ${offset}px ${offset}px; background-size: ${cell}px ${cell}px;`;
  return css;
}

function generateDots() {
  const bg = get('dots_bg');
  const color = get('dots_color');
  const radius = num('dots_radius', 1.5);
  const spacing = num('dots_spacing', 24);
  const css = `.pattern {\n  background-color: ${bg};\n  background-image: radial-gradient(${color} ${radius}px, transparent ${radius}px);\n  background-size: ${spacing}px ${spacing}px;\n}`;
  preview.style.cssText = `background-color: ${bg}; background-image: radial-gradient(${color} ${radius}px, transparent ${radius}px); background-size: ${spacing}px ${spacing}px;`;
  return css;
}

function generateStripes() {
  const bg = get('stripes_bg');
  const color = get('stripes_color');
  const angle = num('stripes_angle', -45);
  const width = num('stripes_width', 12);
  const repeat = num('stripes_repeat', 24);
  const css = `.pattern {\n  background-color: ${bg};\n  background-image: repeating-linear-gradient(${angle}deg,\n    transparent,\n    transparent ${width}px,\n    ${color} ${width}px,\n    ${color} ${repeat}px);\n}`;
  preview.style.cssText = `background-color: ${bg}; background-image: repeating-linear-gradient(${angle}deg, transparent, transparent ${width}px, ${color} ${width}px, ${color} ${repeat}px);`;
  return css;
}

function generateChecker() {
  const bg = get('checker_bg');
  const color = get('checker_color');
  const size = num('checker_size', 32);
  const half = size / 2;
  const css = `.pattern {\n  background-color: ${bg};\n  background-image:\n    linear-gradient(45deg, ${color} 25%, transparent 25%),\n    linear-gradient(-45deg, ${color} 25%, transparent 25%),\n    linear-gradient(45deg, transparent 75%, ${color} 75%),\n    linear-gradient(-45deg, transparent 75%, ${color} 75%);\n  background-size: ${size}px ${size}px;\n  background-position: 0 0, 0 ${half}px, ${half}px -${half}px, -${half}px 0;\n}`;
  preview.style.cssText = `background-color: ${bg}; background-image: linear-gradient(45deg, ${color} 25%, transparent 25%), linear-gradient(-45deg, ${color} 25%, transparent 25%), linear-gradient(45deg, transparent 75%, ${color} 75%), linear-gradient(-45deg, transparent 75%, ${color} 75%); background-size: ${size}px ${size}px; background-position: 0 0, 0 ${half}px, ${half}px -${half}px, -${half}px 0;`;
  return css;
}

function generateCross() {
  const bg = get('cross_bg');
  const line = get('cross_line');
  const lineW = num('cross_lineWidth', 1);
  const spacing = num('cross_spacing', 20);
  const css = `.pattern {\n  background-color: ${bg};\n  background-image:\n    linear-gradient(${line} ${lineW}px, transparent ${lineW}px),\n    linear-gradient(90deg, ${line} ${lineW}px, transparent ${lineW}px);\n  background-size: ${spacing}px ${spacing}px;\n}`;
  preview.style.cssText = `background-color: ${bg}; background-image: linear-gradient(${line} ${lineW}px, transparent ${lineW}px), linear-gradient(90deg, ${line} ${lineW}px, transparent ${lineW}px); background-size: ${spacing}px ${spacing}px;`;
  return css;
}

function generateBrick() {
  const bg = get('brick_bg');
  const mortar = get('brick_mortar');
  const w = num('brick_width', 60);
  const h = num('brick_height', 24);
  const m = num('brick_mortarW', 2);
  const css = `.pattern {\n  background-color: ${bg};\n  background-image:\n    linear-gradient(90deg, ${mortar} ${m}px, transparent ${m}px),\n    linear-gradient(90deg, ${mortar} ${m}px, transparent ${m}px),\n    linear-gradient(0deg, ${mortar} ${m}px, transparent ${m}px);\n  background-size: ${w + m}px ${h + m}px;\n  background-position: 0 0, ${(w + m) / 2}px 0, 0 0;\n}`;
  preview.style.cssText = `background-color: ${bg}; background-image: linear-gradient(90deg, ${mortar} ${m}px, transparent ${m}px), linear-gradient(90deg, ${mortar} ${m}px, transparent ${m}px), linear-gradient(0deg, ${mortar} ${m}px, transparent ${m}px); background-size: ${w + m}px ${h + m}px; background-position: 0 0, ${(w + m) / 2}px 0, 0 0;`;
  return css;
}

function generatePlaid() {
  const bg = get('plaid_bg');
  const vColor = get('plaid_vertical');
  const hColor = get('plaid_horizontal');
  const vSp = num('plaid_vSpacing', 24);
  const hSp = num('plaid_hSpacing', 24);
  const sw = num('plaid_stripeW', 4);
  const css = `.pattern {\n  background-color: ${bg};\n  background-image:\n    repeating-linear-gradient(0deg, ${hColor} 0, ${hColor} ${sw}px, transparent ${sw}px, transparent ${hSp}px),\n    repeating-linear-gradient(90deg, ${vColor} 0, ${vColor} ${sw}px, transparent ${sw}px, transparent ${vSp}px);\n}`;
  preview.style.cssText = `background-color: ${bg}; background-image: repeating-linear-gradient(0deg, ${hColor} 0, ${hColor} ${sw}px, transparent ${sw}px, transparent ${hSp}px), repeating-linear-gradient(90deg, ${vColor} 0, ${vColor} ${sw}px, transparent ${sw}px, transparent ${vSp}px);`;
  return css;
}

function generateRings() {
  const bg = get('rings_bg');
  const color = get('rings_color');
  const spacing = num('rings_spacing', 40);
  const width = num('rings_width', 2);
  const inner = spacing / 2 - width;
  const outer = spacing / 2;
  const css = `.pattern {\n  background-color: ${bg};\n  background-image: radial-gradient(circle at center, transparent ${inner}px, ${color} ${inner}px, ${color} ${outer}px, transparent ${outer}px);\n  background-size: ${spacing}px ${spacing}px;\n}`;
  preview.style.cssText = `background-color: ${bg}; background-image: radial-gradient(circle at center, transparent ${inner}px, ${color} ${inner}px, ${color} ${outer}px, transparent ${outer}px); background-size: ${spacing}px ${spacing}px;`;
  return css;
}

function generateTriangles() {
  const bg = get('triangles_bg');
  const color = get('triangles_color');
  const size = num('triangles_size', 24);
  const css = `.pattern {\n  background-color: ${bg};\n  background-image:\n    linear-gradient(45deg, ${color} 50%, transparent 50%),\n    linear-gradient(-45deg, ${color} 50%, transparent 50%);\n  background-size: ${size}px ${size}px;\n}`;
  preview.style.cssText = `background-color: ${bg}; background-image: linear-gradient(45deg, ${color} 50%, transparent 50%), linear-gradient(-45deg, ${color} 50%, transparent 50%); background-size: ${size}px ${size}px;`;
  return css;
}

function update() {
  switchOptions();
  const generators = {
    grid: generateGrid,
    dots: generateDots,
    stripes: generateStripes,
    checker: generateChecker,
    cross: generateCross,
    brick: generateBrick,
    plaid: generatePlaid,
    rings: generateRings,
    triangles: generateTriangles
  };
  const fn = generators[currentPattern];
  output.value = fn ? fn() : '';
}

function syncRangeDisplays() {
  document.querySelectorAll('.range-value').forEach(span => {
    const id = span.getAttribute('data-for');
    const input = document.getElementById(id);
    if (input && input.type === 'range') span.textContent = input.value;
  });
}

document.querySelectorAll('.pattern-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    currentPattern = btn.dataset.pattern;
    update();
  });
});
document.querySelectorAll('.panel input').forEach(inp => {
  inp.addEventListener('input', () => {
    if (inp.type === 'range') {
      const span = document.querySelector(`.range-value[data-for="${inp.id}"]`);
      if (span) span.textContent = inp.value;
    }
    update();
  });
  inp.addEventListener('change', update);
});

function openCssModal() {
  update();
  cssModal.classList.add('is-open');
  cssModal.setAttribute('aria-hidden', 'false');
}

function closeCssModal() {
  cssModal.classList.remove('is-open');
  cssModal.setAttribute('aria-hidden', 'true');
}

btnShowCss.addEventListener('click', openCssModal);

btnCloseModal.addEventListener('click', closeCssModal);
btnCloseModal2.addEventListener('click', closeCssModal);

cssModal.addEventListener('click', (e) => {
  if (e.target === cssModal) closeCssModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && cssModal.classList.contains('is-open')) closeCssModal();
});

btnCopy.addEventListener('click', () => {
  output.select();
  navigator.clipboard.writeText(output.value).then(() => {
    btnCopy.textContent = 'コピーしました';
    btnCopy.classList.add('copied');
    setTimeout(() => {
      btnCopy.textContent = 'コピー';
      btnCopy.classList.remove('copied');
    }, 2000);
  });
});

syncRangeDisplays();
update();
