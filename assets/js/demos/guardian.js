// Grant Guardian investigation replay. Steps, statuses and timings come from lib/db/src/seed.ts.
// self-contained on purpose: a cached main.js from an older deploy must not break this module
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

const refs = [
  {
    title: 'Stimulus-triggered fate conversion of somatic cells into pluripotency', doi: '10.1038/nature13358', year: 2014,
    verdict: ['QUARANTINED', 'v-deny'],
    steps: [
      ['success', 'Identify dependency', 'Direct citation registered in active lab workspace bibliography.', 12],
      ['success', 'Check Crossref', 'Metadata retrieved. Indexed in Nature (2014). Crossref publisher status: Verified.', 142],
      ['flagged', 'Query Retraction Watch', 'Match confirmed: retracted on 2014-07-02.', 88],
      ['flagged', 'Verify relationship', 'Publisher notice confirmed. Paper is the primary target of a formal retraction.', 45],
      ['neutral', 'Assess propagation', 'No downstream propagation analysis needed for a direct primary retraction.', 10],
      ['danger', 'Apply safety policy', 'Autonomous quarantine triggered: a direct retraction signal permits automatic isolation.', 15],
      ['danger', 'Action enforced', 'Quarantined from grant drafts. Audit record logged.', 5],
    ],
    outcome: 'quarantine',
  },
  {
    title: 'Downstream applications of stimulus-triggered pluripotency in tissue engineering', doi: 'demo record, Lin et al. 2015', year: 2015,
    verdict: ['ESCALATED', 'v-escalate'],
    steps: [
      ['success', 'Identify dependency', 'Dependency mapped: the lab grant cites Lin et al. (2015) for a tissue scaffold protocol.', 18],
      ['success', 'Check Crossref', 'Metadata retrieved. The direct record is clean.', 120],
      ['success', 'Query Retraction Watch', 'Direct check: clean. Lin et al. itself has never been retracted.', 76],
      ['warning', 'Verify relationship', 'Semantic Scholar 1-hop graph traversed 44 references. Found a reference to 10.1038/nature13358 in section 3.2.', 315],
      ['warning', 'Assess propagation', 'Potential second-order impact: the foundational premise relies on the retracted STAP protocol.', 82],
      ['warning', 'Apply safety policy', 'Autonomous quarantine not permitted. Scientific validity depends on the researcher’s claim.', 18],
      ['warning', 'Human escalation', 'Escalated to the human decision inbox. Principal investigator review required.', 12],
    ],
    outcome: 'escalate',
  },
  {
    title: 'Highly accurate protein structure prediction with AlphaFold', doi: '10.1038/s41586-021-03819-2', year: 2021,
    verdict: ['CLEARED', 'v-approve'],
    steps: [
      ['success', 'Identify dependency', 'Direct reference verified in the protein design bibliography.', 10],
      ['success', 'Check Crossref', 'Metadata verified. Publisher: Nature Portfolio (2021).', 105],
      ['success', 'Query Retraction Watch', 'Clean. No retractions, expressions of concern or errata.', 64],
      ['success', 'Verify relationship', 'Crossref publication relations: 0 corrections, 0 retractions.', 40],
      ['success', 'Assess propagation', 'Semantic Scholar traversed 62 references. 0 retractions found.', 198],
      ['success', 'Apply safety policy', 'Deterministic check satisfied. No human interrupt needed.', 12],
      ['success', 'Silent pass', 'Citation cleared. The system stays silent.', 8],
    ],
    outcome: 'clear',
  },
];

export default function init(root) {
  const refBox = root.querySelector('[data-gg-refs]');
  const stepsEl = root.querySelector('[data-gg-steps]');
  const outEl = root.querySelector('[data-gg-outcome]');
  const buttons = refs.map((r, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'ref'; b.setAttribute('aria-pressed', 'false');
    b.innerHTML = '<span class="ref__title"></span><span class="ref__doi"></span><span class="verdict v-idle">not scanned</span>';
    b.querySelector('.ref__title').textContent = r.title;
    b.querySelector('.ref__doi').textContent = r.doi;
    b.addEventListener('click', () => run(i));
    refBox.append(b);
    return b;
  });

  let runId = 0;
  async function run(i) {
    const id = ++runId;
    const r = refs[i];
    buttons.forEach((b, j) => b.setAttribute('aria-pressed', j === i));
    outEl.replaceChildren();
    stepsEl.replaceChildren(...r.steps.map(([status, label, detail, ms], k) => {
      const li = document.createElement('li');
      li.className = `s-${status}` + (reduced() ? '' : ' is-pending');
      li.innerHTML = '<span class="dot" aria-hidden="true"></span><span><b></b><span></span></span><span class="ms"></span>';
      li.querySelector('b').textContent = `Step ${k + 1}: ${label}`;
      li.querySelector('b + span').textContent = detail;
      li.querySelector('.ms').textContent = `${ms} ms`;
      return li;
    }));
    // replay at the recorded pace (scaled up so short steps are still visible)
    for (const li of stepsEl.children) {
      if (id !== runId) return;
      if (!reduced()) { await new Promise((res) => setTimeout(res, 160 + Number(li.querySelector('.ms').textContent.split(' ')[0]) * 1.2)); li.classList.replace('is-pending', 'is-shown'); }
    }
    if (id !== runId) return;
    const v = buttons[i].querySelector('.verdict');
    v.className = `verdict ${r.verdict[1]}`; v.textContent = r.verdict[0];
    const total = r.steps.reduce((s, x) => s + x[3], 0);
    if (r.outcome === 'escalate') {
      outEl.innerHTML = `<div class="inbox lands"><p><strong>Human judgment required.</strong> The agent will not decide a second-order case. You are the principal investigator: what happens to this citation?</p><div class="chips"><button type="button" class="chip" data-d="keep">Keep, the claim does not depend on STAP</button><button type="button" class="chip" data-d="drop">Remove from the grant</button></div><p class="trace" aria-live="polite"></p></div>`;
      outEl.querySelectorAll('[data-d]').forEach((b) => b.addEventListener('click', () => {
        outEl.querySelectorAll('[data-d]').forEach((x) => x.setAttribute('aria-pressed', x === b));
        outEl.querySelector('.trace').textContent = b.dataset.d === 'keep'
          ? 'Recorded: PI kept the citation with a written justification. The agent logged the decision; it did not make it.'
          : 'Recorded: PI removed the citation. The agent logged the decision; it did not make it.';
      }));
    } else {
      const p = document.createElement('p');
      p.className = 'trace lands';
      p.textContent = r.outcome === 'quarantine'
        ? `Direct retraction: quarantined automatically and sealed with an HMAC-SHA256 provenance receipt. ${total} ms across 7 steps.`
        : `Clean across all registries. No interruption. ${total} ms across 7 steps.`;
      outEl.append(p);
    }
  }
  run(1);
}
