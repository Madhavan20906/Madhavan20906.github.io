// Reciprocal rank fusion, as in the Copilot's backend/app/infrastructure/qdrant.py:
// score(doc) += 1 / (k + rank + 1) for each list it appears in (rank 0-based), k = 60.
// The queries, documents and their ranks below are a toy example.

const queries = [
  { q: 'What is our parental leave policy?',
    dense: ['HR handbook, section 4: leave', 'Benefits FAQ', 'Leave request workflow', 'Onboarding guide', 'Q3 all-hands notes'],
    bm25: ['Leave request workflow', 'HR handbook, section 4: leave', 'Parental leave form', 'Benefits FAQ', 'Travel policy'] },
  { q: 'Error 504 on the billing service',
    dense: ['Billing service runbook', 'March incident postmortem', 'API gateway timeouts', 'Payments architecture', 'On-call guide'],
    bm25: ['March incident postmortem', 'API gateway timeouts', 'Billing service runbook', 'Status page log', 'Nginx config notes'] },
  { q: 'Who owns the Q3 data migration?',
    dense: ['Q3 roadmap', 'Data platform team page', 'Migration RFC', 'Q2 retrospective', 'Org chart'],
    bm25: ['Migration RFC', 'Q3 roadmap', 'Jira epic DATA-311', 'Data platform team page', 'August status update'] },
];

export default function init(root) {
  const qBox = root.querySelector('[data-rrf-q]');
  const kIn = root.querySelector('[data-rrf-k]');
  const kOut = root.querySelector('[data-rrf-kout]');
  const denseOn = root.querySelector('[data-rrf-dense]');
  const bmOn = root.querySelector('[data-rrf-bm25]');
  const board = root.querySelector('[data-rrf-board]');
  let qi = 0;

  queries.forEach((x, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip'; b.textContent = x.q;
    b.addEventListener('click', () => { qi = i; render(); });
    qBox.append(b);
  });

  function list(title, items, cls = '') {
    const wrap = document.createElement('div');
    wrap.className = cls;
    wrap.innerHTML = '<h4></h4><ol></ol>';
    wrap.querySelector('h4').textContent = title;
    wrap.querySelector('ol').append(...items.map(([name, note], i) => {
      const li = document.createElement('li');
      li.dataset.doc = name;
      li.innerHTML = '<span class="n"></span><span><span></span><small></small></span>';
      li.querySelector('.n').textContent = i + 1;
      li.querySelector('span > span').textContent = name;
      li.querySelector('small').textContent = note || '';
      return li;
    }));
    return wrap;
  }

  function render() {
    const k = Number(kIn.value);
    kOut.textContent = k;
    qBox.querySelectorAll('.chip').forEach((c, i) => c.setAttribute('aria-pressed', i === qi));
    const { dense, bm25 } = queries[qi];
    const lists = [denseOn.checked && ['dense', dense], bmOn.checked && ['BM25', bm25]].filter(Boolean);
    const scores = new Map();
    for (const [src, docs] of lists) docs.forEach((d, rank) => {
      const s = scores.get(d) || { score: 0, from: [] };
      s.score += 1 / (k + rank + 1);
      s.from.push(`${src} #${rank + 1}`);
      scores.set(d, s);
    });
    const fused = [...scores.entries()].sort((a, b) => b[1].score - a[1].score).slice(0, 5)
      .map(([d, s]) => [d, `${s.score.toFixed(4)} from ${s.from.join(' + ')}`]);
    board.replaceChildren(
      list('Dense (Qdrant)', denseOn.checked ? dense.map((d) => [d]) : [['off']]),
      list('Keyword (BM25)', bmOn.checked ? bm25.map((d) => [d]) : [['off']]),
      list('Fused, top 5', fused.length ? fused : [['Turn on a retriever']], 'rrf__fused'),
    );
    // trace a fused result back to its source ranks
    board.querySelectorAll('.rrf__fused li').forEach((li) => {
      li.tabIndex = 0;
      const hot = (on) => board.querySelectorAll(`li[data-doc="${CSS.escape(li.dataset.doc)}"]`).forEach((x) => x.classList.toggle('is-hot', on));
      li.addEventListener('mouseenter', () => hot(true)); li.addEventListener('mouseleave', () => hot(false));
      li.addEventListener('focus', () => hot(true)); li.addEventListener('blur', () => hot(false));
    });
  }
  kIn.addEventListener('input', render);
  denseOn.addEventListener('change', render);
  bmOn.addEventListener('change', render);
  render();
}
