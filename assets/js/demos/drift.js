// AIMLP drift lab. Rules from core/drift_detector.py, core/health_score.py and core/decision_engine.py:
//   feature drifts when KS p < 0.01 AND D > 0.1; >= 40% drifted = High, >= 15% = Medium
//   health = 0.50 performance + 0.20 drift + 0.15 confidence + 0.15 efficiency
//   the fix: High drift caps Excellent/Good at Average; Medium caps Excellent at Good
//   decision: Excellent/Good -> retrain same; else rank candidates, replace only if gain > 3 points
// Samples are synthetic and seeded, so the same settings always give the same result.

const F = 20, N = 300, SHIFT = 0.5;
const CONFIDENCE = 0.85, EFFICIENCY = 0.93; // held constant in this lab
const PENALTY = { Low: 0, Medium: 0.4, High: 1 };

function rng(seed) { return () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function normals(r, n, mu) { const a = []; for (let i = 0; i < n; i++) { const u = 1 - r(), v = r(); a.push(mu + Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)); } return a.sort((x, y) => x - y); }

export function ks(a, b) {
  let i = 0, j = 0, d = 0;
  while (i < a.length && j < b.length) {
    const x = Math.min(a[i], b[j]);
    while (i < a.length && a[i] <= x) i++;
    while (j < b.length && b[j] <= x) j++;
    d = Math.max(d, Math.abs(i / a.length - j / b.length));
  }
  const en = Math.sqrt((a.length * b.length) / (a.length + b.length));
  const lam = (en + 0.12 + 0.11 / en) * d;
  if (lam < 0.27) return { d, p: 1 }; // the alternating series diverges near 0, where Q_KS is 1 to 4 decimals
  let p = 0;
  for (let k = 1; k <= 100; k++) p += 2 * (k % 2 ? 1 : -1) * Math.exp(-2 * k * k * lam * lam);
  return { d, p: Math.min(1, Math.max(0, p)) };
}

// fixed data per feature: reference sample, unshifted live sample, shifted live sample
const order = (() => { const r = rng(7), idx = [...Array(F).keys()]; for (let i = F - 1; i > 0; i--) { const j = (r() * (i + 1)) | 0; [idx[i], idx[j]] = [idx[j], idx[i]]; } return idx; })();
const data = [...Array(F).keys()].map((f) => { const r = rng(100 + f); return { ref: normals(r, N, 0), same: normals(r, N, 0), moved: normals(r, N, SHIFT) }; });

export default function init(root) {
  const nIn = root.querySelector('[data-d-n]'), nOut = root.querySelector('[data-d-nout]');
  const aIn = root.querySelector('[data-d-a]'), aOut = root.querySelector('[data-d-aout]');
  const fix = root.querySelector('[data-d-fix]');
  const grid = root.querySelector('[data-d-grid]');
  const hist = root.querySelector('[data-d-hist]');
  const ksOut = root.querySelector('[data-d-ks]');
  const path = root.querySelector('[data-d-path]');
  let selected = order[0];

  const cells = [...Array(F).keys()].map((f) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'feature'; b.textContent = `f${f + 1}`;
    b.addEventListener('click', () => { selected = f; render(); });
    grid.append(b);
    return b;
  });

  function drawHist(ref, cur) {
    const lo = -3.5, hi = 4, bins = 30, w = 400 / bins;
    const count = (arr) => { const c = Array(bins).fill(0); arr.forEach((x) => { const k = Math.floor(((x - lo) / (hi - lo)) * bins); if (k >= 0 && k < bins) c[k]++; }); return c; };
    const r = count(ref), c = count(cur), max = Math.max(...r, ...c);
    const y = (v) => 118 - (v / max) * 110;
    hist.innerHTML = r.map((v, i) => `<rect class="h-ref" x="${i * w + 1}" y="${y(v)}" width="${w - 2}" height="${118 - y(v)}"/>`).join('')
      + `<polyline class="h-cur" points="${c.map((v, i) => `${i * w + w / 2},${y(v)}`).join(' ')}"/>`;
  }

  function render() {
    const n = Number(nIn.value), acc = Number(aIn.value) / 100;
    nOut.textContent = `${n} of ${F}`; aOut.textContent = acc.toFixed(2);
    const moved = new Set(order.slice(0, n));
    const results = data.map((d, f) => ks(d.ref, moved.has(f) ? d.moved : d.same));
    const drifted = results.map((r) => r.p < 0.01 && r.d > 0.1);
    cells.forEach((c, f) => {
      c.classList.toggle('is-drift', drifted[f]);
      c.setAttribute('aria-pressed', f === selected);
      c.setAttribute('aria-label', `f${f + 1}, ${drifted[f] ? 'drifted' : 'stable'}`);
    });
    const sel = results[selected];
    drawHist(data[selected].ref, moved.has(selected) ? data[selected].moved : data[selected].same);
    ksOut.textContent = `f${selected + 1}: D = ${sel.d.toFixed(3)}, p = ${sel.p < 0.0001 ? '< 0.0001' : sel.p.toFixed(4)}, ${drifted[selected] ? 'drifted' : 'stable'}`;

    const frac = drifted.filter(Boolean).length / F;
    const sev = frac >= 0.4 ? 'High' : frac >= 0.15 ? 'Medium' : 'Low';
    const score = Math.round((acc * 0.5 + (1 - PENALTY[sev]) * 0.2 + CONFIDENCE * 0.15 + EFFICIENCY * 0.15) * 1000) / 10;
    let cat = score >= 85 ? 'Excellent' : score >= 70 ? 'Good' : score >= 50 ? 'Average' : 'Poor';
    const raw = cat;
    if (fix.checked) { if (sev === 'High' && (cat === 'Excellent' || cat === 'Good')) cat = 'Average'; else if (sev === 'Medium' && cat === 'Excellent') cat = 'Good'; }
    const healthy = cat === 'Excellent' || cat === 'Good';
    const capped = raw !== cat;
    const tone = { Low: 'v-approve', Medium: 'v-escalate', High: 'v-deny' }[sev];
    path.innerHTML = `
      <div class="is-on"><b>Drift: ${sev}</b>${Math.round(frac * 100)}% of features</div>
      <div class="is-on"><b>Health: ${cat}</b>${score} / 100${capped ? `, capped from ${raw}` : ''}</div>
      <div class="${healthy ? 'is-on' : ''}"><b>Retrain same</b>if health is Excellent or Good</div>
      <div class="${healthy ? '' : 'is-on'}"><b>Rank 12, maybe replace</b>only if the best beats it by more than 3 points</div>`;
    path.firstElementChild.insertAdjacentHTML('afterbegin', `<span class="verdict ${tone}" style="margin-bottom:6px">${sev.toUpperCase()}</span>`);
    if (!fix.checked && sev === 'High' && healthy) {
      path.insertAdjacentHTML('beforeend', '<p class="trace" style="grid-column:1/-1;color:var(--deny)">This is the bug: heavy drift, yet the model is called healthy and simply retrained. Turn the fix back on.</p>');
    }
  }
  [nIn, aIn].forEach((x) => x.addEventListener('input', render));
  fix.addEventListener('change', render);
  render();
}
