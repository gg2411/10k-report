// ===== Utilities =====
function scrollToEl(selector) {
  const el = document.querySelector(selector);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ===== Progress Bar =====
const progressFill = document.getElementById('progressFill');
const topbarTime = document.getElementById('topbarTime');

function updateProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = Math.min((scrollTop / docHeight) * 100, 100);
  progressFill.style.width = pct + '%';
  const remaining = Math.max(1, Math.ceil((1 - pct / 100) * 8));
  topbarTime.textContent = pct >= 98 ? 'Done!' : `~${remaining} min`;
}
window.addEventListener('scroll', updateProgress, { passive: true });

// ===== Fade-in on scroll =====
function setupFadeIn() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// ===== 10-K Map: Part Detail =====
const partData = {
  1: {
    label: 'PART I — THE BUSINESS',
    title: 'What the company does & what could go wrong',
    desc: 'This is where you learn the basics: what the company sells, who it competes with, and every risk it faces.',
    items: [
      { tag: 'MUST READ', tagClass: 'must', text: 'Item 1A — Risk Factors: The most honest section. Companies must list every threat to their business.' },
      { tag: 'SKIM', tagClass: 'skim', text: 'Item 1 — Business: How the company makes money and what products/services it offers.' },
      { tag: 'SKIM', tagClass: 'skim', text: 'Item 3 — Legal: Any major lawsuits the company is facing.' },
    ]
  },
  2: {
    label: 'PART II — THE MONEY',
    title: 'Revenue, profit, and how the money flows',
    desc: 'The financial core. Three key sections here tell you if the company is growing, shrinking, or faking it.',
    items: [
      { tag: 'MUST READ', tagClass: 'must', text: 'Item 7 — MD&A: Management explains why the numbers look the way they do.' },
      { tag: 'MUST READ', tagClass: 'must', text: 'Item 8 — Financial Statements: Income statement, balance sheet, cash flow — the hard numbers.' },
      { tag: 'SKIM', tagClass: 'skim', text: 'Item 5 — Stock Performance: How the stock has done and any buybacks.' },
    ]
  },
  3: {
    label: 'PART III — THE PEOPLE',
    title: 'Who runs the company & what they earn',
    desc: 'Check if the leadership is credible and if their pay aligns with company performance.',
    items: [
      { tag: 'SKIM', tagClass: 'skim', text: 'Item 10 — Directors & Officers: Backgrounds of the people in charge.' },
      { tag: 'SKIM', tagClass: 'skim', text: 'Item 11 — Executive Compensation: Huge pay + poor results = red flag.' },
    ]
  },
  4: {
    label: 'PART IV — THE PAPERWORK',
    title: 'Auditor\'s opinion & supporting documents',
    desc: 'One thing matters here: did the auditor give a "clean" opinion? If not, that\'s a major warning.',
    items: [
      { tag: 'MUST READ', tagClass: 'must', text: 'Auditor\'s Report: "Unqualified" = clean. Anything else = dig deeper.' },
      { tag: 'SKIM', tagClass: 'skim', text: 'Exhibits: Contracts, certifications, legal docs.' },
    ]
  }
};

function showPart(num) {
  document.querySelectorAll('.doc-section').forEach(s => s.classList.remove('active'));
  const active = document.querySelector(`.doc-section[data-part="${num}"]`);
  if (active) active.classList.add('active');

  const data = partData[num];
  const detail = document.getElementById('docDetail');
  let itemsHtml = data.items.map(i =>
    `<div class="key-item"><span class="ki-tag ${i.tagClass}">${i.tag}</span><span>${i.text}</span></div>`
  ).join('');

  detail.innerHTML = `
    <div class="detail-label">${data.label}</div>
    <h3>${data.title}</h3>
    <p>${data.desc}</p>
    <div class="key-items">${itemsHtml}</div>
  `;
}

// ===== Matching Game =====
let matchState = { selected: null, matched: 0 };

function handleMatch(chip) {
  const value = chip.dataset.value;
  const target = document.querySelector(`.match-target[data-answer="${value}"]`);
  const dropzone = target.querySelector('.match-dropzone');

  chip.classList.add('used');
  dropzone.textContent = chip.textContent;
  dropzone.classList.add('filled');
  target.classList.add('matched');
  matchState.matched++;

  if (matchState.matched === 3) {
    document.getElementById('matchResult').innerHTML =
      '<span style="color: var(--green); font-weight: 600;">All matched correctly! Here are the formulas:</span>';
    document.getElementById('formulaReveal').style.display = 'grid';
  }
}

// ===== Apple Tabs =====
function showAppleTab(index, btn) {
  document.querySelectorAll('.apple-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.apple-panel').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  document.querySelector(`.apple-panel[data-panel="${index}"]`).classList.add('active');
}

// ===== Highlight Tooltips =====
function setupHighlights() {
  document.querySelectorAll('.highlight').forEach(el => {
    const tip = el.dataset.tip;
    const panel = el.closest('.apple-panel');
    if (!panel) return;
    const area = panel.querySelector('.tooltip-area');
    if (!area) return;

    el.addEventListener('mouseenter', () => {
      area.innerHTML = `<div class="tooltip-box">${tip}</div>`;
    });
    el.addEventListener('click', () => {
      area.innerHTML = `<div class="tooltip-box">${tip}</div>`;
    });
  });
}

// ===== Red Flag Game =====
const flagQuestions = [
  { statement: 'Revenue has declined for 3 consecutive years.', answer: 'red', explain: 'Consistent revenue decline signals the business may be losing customers or market share.' },
  { statement: 'Cash flow from operations has been positive and growing.', answer: 'green', explain: 'Positive and growing operating cash flow means the core business generates real money.' },
  { statement: 'The auditor issued a "qualified" opinion on the financials.', answer: 'red', explain: 'A qualified opinion means the auditor found issues with the financial statements — a serious warning.' },
  { statement: 'Executive compensation is primarily tied to stock performance.', answer: 'green', explain: 'When pay is tied to performance, management\'s incentives are aligned with shareholders.' },
  { statement: 'The company changed its accounting method for the third time in 4 years.', answer: 'red', explain: 'Frequent accounting changes can be used to hide deteriorating performance.' },
  { statement: 'The company is investing heavily in R&D while maintaining profitability.', answer: 'green', explain: 'Investing in R&D while staying profitable suggests healthy innovation and financial discipline.' },
];

let flagIndex = 0;
let flagCorrect = 0;

function loadFlag() {
  if (flagIndex >= flagQuestions.length) {
    document.getElementById('flagCard').innerHTML = `
      <div style="padding: 20px; text-align: center;">
        <div style="font-size: 2rem; font-weight: 800; margin-bottom: 8px;">${flagCorrect} / ${flagQuestions.length}</div>
        <p style="color: var(--text-secondary);">Great practice! You're getting the hang of reading 10-K signals.</p>
      </div>`;
    return;
  }
  const q = flagQuestions[flagIndex];
  document.getElementById('flagStatement').textContent = q.statement;
  document.getElementById('flagCounter').textContent = `${flagIndex + 1} / ${flagQuestions.length}`;
  document.getElementById('flagFeedback').textContent = '';
  document.getElementById('flagFeedback').className = 'flag-feedback';
  document.querySelectorAll('.flag-btn').forEach(b => b.disabled = false);
}

function answerFlag(answer) {
  const q = flagQuestions[flagIndex];
  const fb = document.getElementById('flagFeedback');
  document.querySelectorAll('.flag-btn').forEach(b => b.disabled = true);

  if (answer === q.answer) {
    flagCorrect++;
    fb.className = 'flag-feedback correct';
    fb.textContent = 'Correct! ' + q.explain;
  } else {
    fb.className = 'flag-feedback wrong';
    fb.textContent = 'Not quite. ' + q.explain;
  }
  setTimeout(() => { flagIndex++; loadFlag(); }, 2200);
}

// ===== Quiz =====
const quizQuestions = [
  {
    q: 'What makes a 10-K more trustworthy than a company\'s marketing materials?',
    options: [
      'It\'s longer and more detailed',
      'It\'s legally required to be honest — lying is a federal crime',
      'It uses financial jargon',
      'It\'s reviewed by the company\'s marketing team'
    ],
    correct: 1,
    explain: 'A 10-K is filed with the SEC. Misrepresenting information is a federal offense, making it the most honest public document a company produces.'
  },
  {
    q: 'Which section is considered the "most honest" part of a 10-K?',
    options: [
      'Executive Compensation',
      'Business Overview',
      'Risk Factors (Item 1A)',
      'Stock Performance'
    ],
    correct: 2,
    explain: 'Risk Factors is where companies must legally disclose everything that could hurt them. They can\'t spin this section.'
  },
  {
    q: 'In the Income Statement, what does "Revenue minus Expenses" give you?',
    options: [
      'Equity',
      'Cash Flow',
      'Assets',
      'Profit (or Loss)'
    ],
    correct: 3,
    explain: 'Revenue - Expenses = Profit (or Loss). It\'s the simplest way to see if a company is making or losing money.'
  },
  {
    q: 'What should you check for in the Auditor\'s Report?',
    options: [
      'How many pages it has',
      'Whether the opinion is "unqualified" (clean)',
      'The auditor\'s salary',
      'The font they used'
    ],
    correct: 1,
    explain: 'An "unqualified" opinion means the numbers check out. Anything else — qualified, adverse, or disclaimer — is a warning sign.'
  },
  {
    q: 'A company shows growing profit but negative cash flow from operations. What does this suggest?',
    options: [
      'The company is perfectly healthy',
      'They should raise their prices',
      'Profit on paper doesn\'t always mean cash in the bank — this is a warning sign',
      'The auditor made an error'
    ],
    correct: 2,
    explain: 'A company can show paper profit through accounting methods but still be bleeding cash. Negative operating cash flow is a red flag that needs investigation.'
  }
];

let quizIndex = 0;
let quizScore = 0;
let quizAnswers = [];

function loadQuestion() {
  if (quizIndex >= quizQuestions.length) { showResults(); return; }
  const q = quizQuestions[quizIndex];
  document.getElementById('quizNum').textContent = quizIndex + 1;
  document.getElementById('quizQuestion').textContent = q.q;
  document.getElementById('quizFeedback').textContent = '';
  document.getElementById('quizNext').style.display = 'none';

  const optContainer = document.getElementById('quizOptions');
  optContainer.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.textContent = opt;
    btn.onclick = () => selectAnswer(i);
    optContainer.appendChild(btn);
  });
}

function selectAnswer(i) {
  const q = quizQuestions[quizIndex];
  const options = document.querySelectorAll('.quiz-option');
  options.forEach(o => o.disabled = true);

  if (i === q.correct) {
    quizScore++;
    options[i].classList.add('correct');
    quizAnswers.push({ q: q.q, correct: true, explain: q.explain });
  } else {
    options[i].classList.add('wrong');
    options[q.correct].classList.add('correct');
    quizAnswers.push({ q: q.q, correct: false, explain: q.explain });
  }

  document.getElementById('quizFeedback').textContent = q.explain;
  document.getElementById('quizNext').style.display = 'flex';
}

function nextQuestion() {
  quizIndex++;
  loadQuestion();
}

function showResults() {
  document.getElementById('quizContainer').style.display = 'none';
  const results = document.getElementById('quizResults');
  results.style.display = 'block';

  document.getElementById('resultsScore').textContent = `${quizScore} / ${quizQuestions.length}`;

  const pct = quizScore / quizQuestions.length;
  let msg = '';
  if (pct === 1) msg = 'Perfect score! You\'re ready to read any 10-K.';
  else if (pct >= 0.8) msg = 'Great job! You have a solid understanding of 10-K reports.';
  else if (pct >= 0.6) msg = 'Good start! Review the sections above to strengthen your knowledge.';
  else msg = 'Keep learning! Scroll back through the guide and try the interactive exercises again.';
  document.getElementById('resultsMessage').textContent = msg;

  const reviewEl = document.getElementById('resultsReview');
  reviewEl.innerHTML = quizAnswers.map(a => `
    <div class="review-item">
      <div class="ri-q">${a.q}</div>
      <div class="ri-a ${a.correct ? 'correct' : 'wrong'}">${a.correct ? 'Correct' : 'Incorrect'} — ${a.explain}</div>
    </div>
  `).join('');
}

// ===== Init =====
window.addEventListener('load', () => {
  updateProgress();
  setupFadeIn();
  setupHighlights();
  loadFlag();
  loadQuestion();
});
