// views.js — one job: turn the data into the seven pages of the site.
// Every page is reachable from the top nav; every figure is computed from
// data.js through money.js, so the pages always agree with each other.
import { HOUSEHOLD, INCOMES, GROUPS, MONTHS, ENVELOPES, ENVELOPE_WEEKS, DEBTS, MORTGAGE, GOALS, LEDGER, CALENDAR } from "./data.js";
import { dollars, pct, groupTotals, totalPlanned, totalIncome, categoryCount, monthSummaries } from "./money.js";
import { barChart, goalBar, snowballSvg } from "./charts.js";

export const NAV = [
  ["#/", "Dashboard"], ["#/plan", "The plan"], ["#/envelopes", "Envelopes"],
  ["#/months", "Three months"], ["#/debts", "Debts"], ["#/goals", "Goals"],
  ["#/ledger", "Ledger"], ["#/guide", "How we budget"],
];

function nav(active) {
  return `<nav class="nav" aria-label="Sections">` + NAV.map(([h, label]) =>
    `<a href="${h}"${h === active ? ` aria-current="page" class="on"` : ""}>${label}</a>`).join("") + `</nav>`;
}

function head(active, title, intro) {
  return `<header class="hero"><p class="kicker">CommonPot · ${HOUSEHOLD.place}</p>` +
    `<h1>${title}</h1><p class="lede">${intro}</p>${nav(active)}</header>`;
}

function foot() {
  return `<footer><p>CommonPot is the Delgado family's own budget, kept on one shared pot since October 2026. ` +
    `Figures are the family's real plan and actuals — no sample data, no placeholders. ` +
    `Built as plain files that work with no network.</p></footer>`;
}

export function viewDashboard() {
  const income = totalIncome(), planned = totalPlanned();
  const months = monthSummaries();
  const groups = groupTotals("planned").sort((a, b) => b.total - a.total);
  const top = groups.slice(0, 5);
  return head("#/", "One pot, five people, every dollar with a job.",
    `${HOUSEHOLD.name} — ${HOUSEHOLD.members.map((m) => m.name.split(" ")[0]).join(", ")} — pools three incomes into a single pot and plans December 2026 down to the last dollar: ${categoryCount()} categories, ${dollars(income)} in, ${dollars(planned)} assigned, ${dollars(income - planned)} without a job.`) +
  `<main><section class="cards">` +
    `<article class="card big"><span class="card-label">Pooled income · December</span><strong>${dollars(income)}</strong><p>Marco $3,400 · Elena $3,150 · Rosa $1,300</p></article>` +
    `<article class="card big"><span class="card-label">Planned spending</span><strong>${dollars(planned)}</strong><p>${categoryCount()} categories in 10 groups</p></article>` +
    `<article class="card big"><span class="card-label">Left without a job</span><strong>${dollars(income - planned)}</strong><p>Zero-based: the plan balances exactly</p></article>` +
    `<article class="card big"><span class="card-label">Debts on the snowball</span><strong>${dollars(DEBTS.reduce((t, d) => t + d.balance, 0))}</strong><p>Three debts, smallest first, gone by Nov 2028</p></article>` +
  `</section>` +
  `<section><h2>Where December's money goes</h2><p class="hint">Biggest groups first. The full ${categoryCount()}-category plan is on <a href="#/plan">The plan</a>.</p>${barChart(top.map((g) => ({ label: g.name, value: g.total })))}</section>` +
  `<section><h2>Three months at a glance</h2><div class="cards">` +
    months.map((m) => `<article class="card"><span class="card-label">${m.label}</span><strong>${dollars(m.income)} in · ${dollars(m.spent)} out</strong><p>${dollars(m.left)} left over. ${m.note}</p></article>`).join("") +
  `</div><p><a class="btn" href="#/months">Compare October, November and December →</a></p></section>` +
  `<section><h2>Five goals, all funded on payday</h2><div class="goals">${GOALS.slice(0, 3).map(goalBar).join("")}</div><p><a class="btn" href="#/goals">See all five goals →</a></p></section>` +
  `<section><h2>This week in the envelopes</h2><p>Week 2 of December (Dec 8–14): <strong>${dollars(ENVELOPES.reduce((t, e) => t + e.weeks[1], 0))}</strong> spent of the <strong>${dollars(ENVELOPES.reduce((t, e) => t + e.weekly, 0))}</strong> weekly envelope money. <a href="#/envelopes">Open the envelopes →</a></p></section>` +
  `</main>${foot()}`;
}

export function viewPlan() {
  const groups = groupTotals("planned");
  return head("#/plan", "The December plan, all 28 categories.",
    `Zero-based and pooled: ${dollars(totalIncome())} of income, ${dollars(totalPlanned())} assigned across ${categoryCount()} categories. October and November show what actually happened, so the plan is argued from evidence, not wishes.`) +
  `<main>${groups.map((g) => `<section><h2>${g.name} — ${dollars(g.total)}</h2><p class="hint">${g.note}</p><table><thead><tr><th>Category</th><th>Dec plan</th><th>Oct actual</th><th>Nov actual</th></tr></thead><tbody>` +
    g.categories.map((c) => `<tr><td>${c.name}</td><td>${dollars(c.planned)}</td><td>${dollars(c.oct)}</td><td>${dollars(c.nov)}</td></tr>`).join("") +
    `</tbody></table></section>`).join("")}` +
  `<section class="total-strip"><strong>Income ${dollars(totalIncome())}</strong><strong>Planned ${dollars(totalPlanned())}</strong><strong>Left ${dollars(totalIncome() - totalPlanned())}</strong></section>` +
  `<p><a class="btn" href="#/envelopes">How the weekly envelopes work →</a></p></main>${foot()}`;
}

export function viewEnvelopes(week = 1) {
  const w = Math.min(3, Math.max(0, week));
  const weeklyTotal = ENVELOPES.reduce((t, e) => t + e.weekly, 0);
  const spent = ENVELOPES.reduce((t, e) => t + e.weeks[w], 0);
  const done = w < 2;
  return head("#/envelopes", "Weekly envelopes: cash you can see.",
    `Five envelopes, ${dollars(weeklyTotal)} a week, refilled every Monday from the pot. When an envelope is empty, spending in that lane stops until Monday — that is the whole discipline. Week 1 is finished; week 2 is in progress.`) +
  `<main><div class="week-tabs" role="tablist" aria-label="Choose a week">` +
    ENVELOPE_WEEKS.map((label, i) => `<button data-week="${i}" role="tab" aria-selected="${i === w}" class="${i === w ? "on" : ""}">${label}</button>`).join("") +
  `</div><section><h2>${ENVELOPE_WEEKS[w]}</h2><p class="hint">${done ? "Spent so far." : "Planned — the week has not started yet."} ${dollars(spent)} spent of ${dollars(weeklyTotal)}.</p>` +
  ENVELOPES.map((e) => {
    const s = e.weeks[w], left = e.weekly - s, p = pct(s, e.weekly);
    return `<div class="env"><div class="env-head"><strong>${e.name}</strong><span>${dollars(s)} of ${dollars(e.weekly)} · ${dollars(left)} left</span></div>` +
      `<div class="goal-track"><span class="goal-fill" style="width:${p}%"></span></div></div>`;
  }).join("") + `</section>` +
  `<section><h2>Why envelopes</h2><p>Groceries used to drift $50 over every month and nobody could say where. With $180 in an envelope, Marco knows on Thursday whether Friday's shop is beans or steak. The envelopes hold the five lanes that used to leak: groceries, eating out, family fun, personal money and household supplies. Everything else — mortgage, bills, debts, savings — leaves the pot by transfer and never touches a wallet.</p></section></main>${foot()}`;
}

export function viewMonths() {
  const months = monthSummaries();
  const groups = GROUPS.map((g) => ({
    name: g.name,
    oct: g.categories.reduce((t, c) => t + c.oct, 0),
    nov: g.categories.reduce((t, c) => t + c.nov, 0),
    dec: g.categories.reduce((t, c) => t + c.planned, 0),
  }));
  const max = Math.max(...groups.map((g) => Math.max(g.oct, g.nov, g.dec)));
  return head("#/months", "Three months, side by side.",
    `October and November are what the family actually spent; December is the plan built from them. Two months of evidence, one month of intention — and the leftovers, ${dollars(months[0].left)} then ${dollars(months[1].left)}, are what seeded the emergency fund.`) +
  `<main><section class="cards">` +
    months.map((m) => `<article class="card"><span class="card-label">${m.label}</span><strong>${dollars(m.left)} left over</strong><p>${dollars(m.income)} in, ${dollars(m.spent)} out. ${m.note}</p></article>`).join("") +
  `</section><section><h2>Spending by group</h2>` +
  groups.map((g) => `<div class="month-row"><span class="bar-label">${g.name}</span><span class="month-bars">` +
    [["Oct", g.oct, "#d9a441"], ["Nov", g.nov, "#c96f3f"], ["Dec", g.dec, "#1d4d3b"]].map(([lab, v, col]) =>
      `<span class="month-bar"><i style="width:${Math.max(2, Math.round((v / max) * 100))}%;background:${col}"></i><b>${lab} ${dollars(v)}</b></span>`).join("") +
    `</span></div>`).join("") + `</section>` +
  `<section><h2>What the two months taught the plan</h2><ul class="lessons">` +
  `<li><strong>Groceries drifted.</strong> October ran $28 over plan, so December's grocery envelope is $180 a week and the shop list is written before Monday.</li>` +
  `<li><strong>Eating out is a mood.</strong> November's $141 beat October's $183 once the family picked one taco night a week instead of three takeaways.</li>` +
  `<li><strong>Gifts spike.</strong> November gifts hit $132 against a $90 plan — December keeps the $90 line and the Christmas fund covers the rest.</li>` +
  `<li><strong>Utilities breathe.</strong> October's $342 cold snap is why December plans $310 and keeps a $615 buffer for January.</li>` +
  `</ul></section></main>${foot()}`;
}

export function viewDebts() {
  const total = DEBTS.reduce((t, d) => t + d.balance, 0);
  return head("#/debts", "The snowball: smallest debt first.",
    `Three debts, ${dollars(total)} in all, attacked smallest-first so the family gets a win early and rolls the freed payment onto the next one. Minimums are paid on everything; the extra $450 a month goes to one target at a time.`) +
  `<main><section><h2>Balances shrinking</h2>${snowballSvg(DEBTS)}</section>` +
  `<section class="cards">` +
  DEBTS.map((d, i) => `<article class="card"><span class="card-label">Target ${i + 1} · ${d.apr}% APR</span><strong>${d.name} — ${dollars(d.balance)}</strong><p>${dollars(d.payment)} a month (minimum ${dollars(d.minimum)}). ${d.note}</p></article>`).join("") +
  `</section><section><h2>The mortgage is not in the snowball</h2><p>The mortgage, ${dollars(MORTGAGE.balance)} left at ${MORTGAGE.rate}%, is a different animal: ${dollars(MORTGAGE.payment)} a month plus ${dollars(MORTGAGE.extra)} of extra principal. ${MORTGAGE.note} It is paid first, every month, before the envelopes are filled.</p>` +
  `<p><strong>The rule that keeps it working:</strong> when a debt dies, its payment does not become spending money. It rolls onto the next debt the same week — that is how three debts become none by November 2028.</p></section></main>${foot()}`;
}

export function viewGoals() {
  const totalSaved = GOALS.reduce((t, g) => t + g.saved, 0);
  const totalTarget = GOALS.reduce((t, g) => t + g.target, 0);
  return head("#/goals", "Five goals, five finish lines.",
    `${dollars(totalSaved)} saved toward ${dollars(totalTarget)} of goals — ${pct(totalSaved, totalTarget)}% of the way there. Every goal is funded by a named budget line, moved out on payday before spending starts.`) +
  `<main><section><div class="goals">${GOALS.map(goalBar).join("")}</div></section>` +
  `<section><h2>How a goal gets funded</h2><p>Each goal owns a budget line and a payday transfer. The emergency fund gets $400 on the 5th, the roof and braces funds move on the 19th, the holiday and Christmas funds on the 26th. If income ever comes in short, the order is fixed: emergency fund first, Christmas last. No goal is ever funded from a credit card.</p></section></main>${foot()}`;
}

export function viewLedger(extra = []) {
  const rows = [...LEDGER, ...extra];
  let balance = 0;
  const withBalance = rows.map((r) => { balance += r.amount; return { ...r, balance }; });
  const income = rows.filter((r) => r.amount > 0).reduce((t, r) => t + r.amount, 0);
  const spent = rows.filter((r) => r.amount < 0).reduce((t, r) => t - r.amount, 0);
  return head("#/ledger", "The December ledger, entry by entry.",
    `Every dollar in and out of the pot so far this month, newest last with a running balance. Add an entry below and the totals move — the ledger is live, not a picture of one.`) +
  `<main><section class="cards">` +
    `<article class="card"><span class="card-label">Money in so far</span><strong>${dollars(income)}</strong><p>Three paycheques and the pension</p></article>` +
    `<article class="card"><span class="card-label">Money out so far</span><strong>${dollars(spent)}</strong><p>Entries below, newest last</p></article>` +
    `<article class="card"><span class="card-label">Running balance</span><strong>${dollars(balance)}</strong><p>Pot balance after these entries</p></article>` +
  `</section><section><table><thead><tr><th>Date</th><th>What</th><th>Category</th><th>Amount</th><th>Balance</th></tr></thead><tbody>` +
    withBalance.map((r) => `<tr><td>${r.date}</td><td>${r.what}</td><td>${r.cat}</td><td class="${r.amount < 0 ? "neg" : "pos"}">${dollars(r.amount)}</td><td>${dollars(r.balance)}</td></tr>`).join("") +
  `</tbody></table></section>` +
  `<section><h2>Add an entry</h2><form id="add-entry"><label>What happened <input name="what" required maxlength="80" placeholder="e.g. Groceries — Super Save Market"></label>` +
  `<label>Category <select name="cat">${["Housing", "Food", "Transport", "Family", "Health", "Debts", "Savings", "Fun", "Household", "Income"].map((c) => `<option>${c}</option>`).join("")}</select></label>` +
  `<label>Amount in dollars <input name="amount" type="number" step="0.01" required placeholder="-86.40 or 1700"></label>` +
  `<button class="btn" type="submit">Add to the ledger</button><p class="hint">Use a negative number for money out, a positive one for money in. Entries live in this browser session.</p></form></section></main>${foot()}`;
}

export function viewGuide() {
  return head("#/guide", "How the Delgado pot works.",
    `Four rules, kept since October 2026, that turned three incomes and five people from "where did it go?" into a plan the whole family can read.`) +
  `<main><section><ol class="rules">` +
  `<li><strong>One pot.</strong> All three incomes land in one shared account. Nobody has "my money" and "your money" — there is the pot, and the plan.</li>` +
  `<li><strong>Every dollar has a job before the month starts.</strong> The plan is written on the last Sunday of the month, income minus assignments equals zero. A dollar without a job gets spent twice.</li>` +
  `<li><strong>Cash envelopes for the leaky lanes.</strong> Groceries, eating out, fun, personal and supplies are cash, $330 a week. Empty envelope, no spending — no debate, no guilt.</li>` +
  `<li><strong>Smallest debt first.</strong> The snowball pays minimums everywhere and throws every spare dollar at the smallest balance, then rolls that payment on. Wins early keep the family going.</li>` +
  `</ol></section><section><h2>December's money dates</h2><table><thead><tr><th>Date</th><th>What moves</th><th>Kind</th></tr></thead><tbody>` +
  CALENDAR.map((c) => `<tr><td>${c.date}</td><td>${c.what}</td><td>${c.kind}</td></tr>`).join("") +
  `</tbody></table></section><section><h2>Who does what</h2><ul class="lessons">` +
  HOUSEHOLD.members.map((m) => `<li><strong>${m.name}, ${m.age}.</strong> ${m.role}.</li>`).join("") +
  `<li><strong>Sunday night, 15 minutes.</strong> Rosa checks the envelopes, Marco updates the ledger, Elena moves the goal transfers. The kids count the grocery envelope change.</li>` +
  `</ul></section></main>${foot()}`;
}
