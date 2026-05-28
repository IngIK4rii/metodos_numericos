// ========================================
// SIMPSON.JS — Regla de Simpson 1/3
// Integración Numérica — Homero Edition
// ========================================

const HOMER_B64 = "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";

const FUNCS = {
  x2:   { fn: x => x*x,                          label: 'f(x) = x²',     exact: (a,b) => (Math.pow(b,3)-Math.pow(a,3))/3 },
  x3:   { fn: x => x*x*x,                        label: 'f(x) = x³',     exact: (a,b) => (Math.pow(b,4)-Math.pow(a,4))/4 },
  sinx: { fn: x => Math.sin(x),                  label: 'f(x) = sin(x)', exact: (a,b) => -Math.cos(b)+Math.cos(a) },
  cosx: { fn: x => Math.cos(x),                  label: 'f(x) = cos(x)', exact: (a,b) => Math.sin(b)-Math.sin(a) },
  ex:   { fn: x => Math.exp(x),                  label: 'f(x) = eˣ',     exact: (a,b) => Math.exp(b)-Math.exp(a) },
  sqrt: { fn: x => Math.sqrt(Math.max(x,0)),     label: 'f(x) = √x',     exact: (a,b) => (2/3)*(Math.pow(Math.max(b,0),1.5)-Math.pow(Math.max(a,0),1.5)) },
  x2p1: { fn: x => x*x+1,                        label: 'f(x) = x²+1',   exact: (a,b) => (Math.pow(b,3)-Math.pow(a,3))/3+(b-a) },
  logx: { fn: x => x>0?Math.log(x):NaN,          label: 'f(x) = ln(x)',  exact: (a,b) => b*Math.log(Math.max(b,1e-10))-b-(a>0?a*Math.log(a)-a:0) },
};

const HOMER_QUOTES = [
  '"¡Simpson! Ese soy yo... ¡y también un método matemático super preciso!"',
  '"Mmm... parábolas... casi tan curvas como las rosquillas de la Kwik-E-Mart..."',
  '"¡Usar parábolas en vez de líneas rectas es de genios! ...o de Simpsons."',
  '"El error es de orden h⁴... ni yo entiendo eso, pero suena impresionante."',
  '"Bart usa trapecio en el trampolín. Yo uso Simpson en el cálculo. ¡D\'oh!"',
  '"Con n par todo está bien. Con n impar... me pongo nervioso. Como Marge."',
];

let chartInstance = null;

// Inject Homer image on load
window.addEventListener('DOMContentLoaded', () => {
  const src = 'data:image/png;base64,' + HOMER_B64;
  document.querySelectorAll('.homer-img, .homer-mini, .homer-footer-img').forEach(img => {
    img.src = src;
  });
  rotateQuote();
  setInterval(rotateQuote, 6000);
});

function rotateQuote() {
  const el = document.getElementById('homer-quote');
  if (!el) return;
  const q = HOMER_QUOTES[Math.floor(Math.random() * HOMER_QUOTES.length)];
  el.style.opacity = '0';
  el.style.transition = 'opacity 0.3s';
  setTimeout(() => { el.textContent = q; el.style.opacity = '1'; }, 300);
}

// ---- CORE CALCULATION ----
function calcular() {
  const errEl  = document.getElementById('err-msg');
  const warnEl = document.getElementById('warn-msg');
  errEl.classList.remove('show');
  warnEl.classList.remove('show');

  const fk = document.getElementById('func').value;
  let   n  = parseInt(document.getElementById('n-val').value);
  const a  = parseFloat(document.getElementById('a-val').value);
  const b  = parseFloat(document.getElementById('b-val').value);
  const f  = FUNCS[fk];

  if (!f)             return showErr('Función no reconocida.');
  if (isNaN(n)||n<2)  return showErr('El número de subintervalos n debe ser ≥ 2.');
  if (isNaN(a)||isNaN(b)) return showErr('Ingresa límites numéricos válidos.');
  if (a >= b)         return showErr('El límite inferior a debe ser menor que el superior b.');

  // Auto-correct odd n
  if (n % 2 !== 0) {
    n++;
    document.getElementById('n-val').value = n;
    warnEl.textContent = `⚠️ Simpson requiere n PAR. Se ajustó automáticamente a n = ${n}.`;
    warnEl.classList.add('show');
  }

  const h = (b - a) / n;
  let sum = 0;
  const xs = [], ys = [], coeffs = [];
  const steps = [];

  steps.push({ cls: 'step-head', text: '— PUNTOS, COEFICIENTES Y CONTRIBUCIONES —' });

  for (let i = 0; i <= n; i++) {
    const x = a + i * h;
    const y = f.fn(x);
    if (isNaN(y) || !isFinite(y)) return showErr('La función no está definida en algún punto del intervalo. Ajusta los límites.');
    xs.push(x); ys.push(y);

    let coeff;
    if      (i === 0 || i === n) coeff = 1;
    else if (i % 2 === 1)        coeff = 4;
    else                         coeff = 2;
    coeffs.push(coeff);

    const contrib = coeff * y;
    sum += contrib;

    const coeffTag = coeff === 1 ? '×1 (extremo)' : coeff === 4 ? '×4 (impar) ' : '×2 (par)   ';
    const cls = coeff === 1 ? 'step-row step-coeff1' : coeff === 4 ? 'step-row step-coeff4' : 'step-row step-coeff2';
    steps.push({
      cls,
      text: `x${i} = ${fmt(x)}   f(x${i}) = ${fmt(y)}   ${coeffTag}   → ${fmt(contrib)}`
    });
  }

  const result = (h / 3) * sum;
  const exact  = f.exact(a, b);
  const absErr = Math.abs(exact - result);
  const relErr = Math.abs((exact - result) / exact) * 100;

  steps.push({ cls: 'step-head', text: '— CÁLCULO FINAL —' });
  steps.push({ cls: 'step-row', text: `h = (${b} − ${a}) / ${n} = ${fmt(h)}` });
  steps.push({ cls: 'step-row', text: `Σ ponderada (1,4,2,...,4,1) = ${fmt(sum)}` });
  steps.push({ cls: 'step-total', text: `Resultado = (h/3)·Σ = (${fmt(h)}/3)·${fmt(sum)} = ${result.toFixed(10)}` });

  // Display results
  document.getElementById('result-val').textContent = result.toFixed(8);
  document.getElementById('exact-val').textContent  = exact.toFixed(8);
  document.getElementById('abs-err').textContent    = absErr.toFixed(8);
  document.getElementById('rel-err').textContent    = relErr.toFixed(6) + '%';
  document.getElementById('h-val').textContent      = h.toFixed(8);
  document.getElementById('result-panel').classList.add('show');

  // Render steps
  const stepsEl = document.getElementById('steps-body');
  stepsEl.innerHTML = steps.map(s => `<div class="${s.cls}">${s.text}</div>`).join('');

  // Draw chart
  drawChart(fk, a, b, n, xs, ys, coeffs, f);
}

function drawChart(fk, a, b, n, xs, ys, coeffs, f) {
  const pts = 200;
  const step = (b - a) / pts;
  const curveLabels = [], curveData = [];
  for (let i = 0; i <= pts; i++) {
    const x = a + i * step;
    curveLabels.push(x.toFixed(3));
    const y = f.fn(x);
    curveData.push(isNaN(y)||!isFinite(y) ? null : parseFloat(y.toFixed(8)));
  }

  // Color-coded point data by coefficient type
  const pts4Data = curveLabels.map(l => {
    const xv = parseFloat(l);
    const idx = xs.findIndex((x, i) => Math.abs(x - xv) < 0.0005 && coeffs[i] === 4);
    return idx >= 0 ? parseFloat(ys[idx].toFixed(8)) : null;
  });
  const pts2Data = curveLabels.map(l => {
    const xv = parseFloat(l);
    const idx = xs.findIndex((x, i) => Math.abs(x - xv) < 0.0005 && coeffs[i] === 2);
    return idx >= 0 ? parseFloat(ys[idx].toFixed(8)) : null;
  });
  const pts1Data = curveLabels.map(l => {
    const xv = parseFloat(l);
    const idx = xs.findIndex((x, i) => Math.abs(x - xv) < 0.0005 && (coeffs[i] === 1));
    return idx >= 0 ? parseFloat(ys[idx].toFixed(8)) : null;
  });

  if (chartInstance) chartInstance.destroy();

  chartInstance = new Chart(document.getElementById('mainChart'), {
    type: 'line',
    data: {
      labels: curveLabels,
      datasets: [
        {
          label: f.label,
          data: curveData,
          borderColor: '#FF8C00',
          borderWidth: 2.5,
          pointRadius: 0,
          tension: 0.4,
          fill: { target: 'origin', above: 'rgba(255,140,0,0.08)' }
        },
        {
          label: 'Puntos ×4 (impares)',
          data: pts4Data,
          borderColor: '#FF5500',
          pointRadius: 6,
          pointBackgroundColor: '#FF5500',
          pointBorderColor: '#2E1A00',
          pointBorderWidth: 2,
          showLine: false,
        },
        {
          label: 'Puntos ×2 (pares)',
          data: pts2Data,
          borderColor: '#FFDA7A',
          pointRadius: 5,
          pointBackgroundColor: '#FFDA7A',
          pointBorderColor: '#2E1A00',
          pointBorderWidth: 2,
          showLine: false,
        },
        {
          label: 'Puntos ×1 (extremos)',
          data: pts1Data,
          borderColor: '#7AE08A',
          pointRadius: 7,
          pointBackgroundColor: '#7AE08A',
          pointBorderColor: '#2E1A00',
          pointBorderWidth: 2,
          showLine: false,
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: '#A08060', font: { size: 11, family: 'Nunito' } } },
        tooltip: {
          backgroundColor: '#261500',
          titleColor: '#FF8C00',
          bodyColor: '#FFF5E0',
          borderColor: '#4A3010',
          borderWidth: 1,
        }
      },
      scales: {
        x: {
          ticks: { color: '#A08060', font: { size: 9 }, maxTicksLimit: 10 },
          grid: { color: 'rgba(255,140,0,0.06)' },
          title: { display: true, text: 'x', color: '#A08060', font: { size: 12 } }
        },
        y: {
          ticks: { color: '#A08060', font: { size: 10 } },
          grid: { color: 'rgba(255,140,0,0.06)' },
          title: { display: true, text: 'f(x)', color: '#A08060', font: { size: 12 } }
        }
      }
    }
  });
}

// ---- HELPERS ----
function fmt(n) {
  return parseFloat(n.toFixed(6)).toString();
}

function showErr(msg) {
  const el = document.getElementById('err-msg');
  el.textContent = '⚠️ ' + msg;
  el.classList.add('show');
}