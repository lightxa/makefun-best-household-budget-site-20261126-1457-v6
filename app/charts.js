// charts.js — one job: small inline SVG charts drawn from plain numbers.
// No library, no canvas, no network: every chart is markup the page owns.
import { dollars, pct } from "./money.js";

// Horizontal bars: label, value, share of the biggest bar. Used for the
// December plan by group and for the three-month comparison.
export function barChart(rows, maxValue) {
  const max = maxValue || Math.max(...rows.map((r) => r.value), 1);
  return rows.map((r) => {
    const w = Math.max(2, Math.round((r.value / max) * 100));
    return `<div class="bar-row"><span class="bar-label">${r.label}</span>` +
      `<span class="bar-track"><span class="bar-fill" style="width:${w}%"></span></span>` +
      `<span class="bar-value">${dollars(r.value)}</span></div>`;
  }).join("");
}

// Goal progress: a labelled bar with the saved share and the finish date.
export function goalBar(goal) {
  const p = pct(goal.saved, goal.target);
  const left = goal.target - goal.saved;
  const months = Math.ceil(left / goal.monthly);
  return `<div class="goal"><div class="goal-head"><strong>${goal.name}</strong>` +
    `<span>${dollars(goal.saved)} of ${dollars(goal.target)} · ${p}%</span></div>` +
    `<div class="goal-track"><span class="goal-fill" style="width:${p}%"></span></div>` +
    `<p class="goal-note">${goal.note} ${dollars(goal.monthly)} a month from the ${goal.line.toLowerCase()} — ` +
    `about ${months} months to go, done around ${goal.done}.</p></div>`;
}

// Debt snowball: an SVG timeline of the three balances shrinking to zero.
export function snowballSvg(debts) {
  const W = 640, H = 190, pad = 8;
  const maxBal = Math.max(...debts.map((d) => d.balance));
  const months = [0, 6, 12, 18, 24];
  const x = (m) => pad + (m / 24) * (W - pad * 2);
  const y = (v) => H - 28 - (v / maxBal) * (H - 52);
  const colors = ["#c96f3f", "#1d4d3b", "#d9a441"];
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Debt balances shrinking to zero over 24 months" class="snow-svg">`;
  months.forEach((m, mi) => {
    const anchor = mi === 0 ? "start" : mi === months.length - 1 ? "end" : "middle";
    const tx = mi === 0 ? x(m) + 2 : mi === months.length - 1 ? x(m) - 2 : x(m);
    s += `<line x1="${x(m)}" y1="12" x2="${x(m)}" y2="${H - 28}" stroke="#e3d9c8" stroke-width="1"/>` +
      `<text x="${tx}" y="${H - 10}" font-size="11" fill="#6b6257" text-anchor="${anchor}">Month ${m}</text>`;
  });
  debts.forEach((d, i) => {
    // Straight-line payoff sketch from the payment schedule in data.js.
    const life = Math.max(1, Math.ceil(d.balance / d.payment));
    const pts = [];
    for (let m = 0; m <= Math.min(24, life); m++) {
      pts.push(`${x(m)},${y(Math.max(0, d.balance - d.payment * m))}`);
    }
    s += `<polyline points="${pts.join(" ")}" fill="none" stroke="${colors[i]}" stroke-width="3" stroke-linejoin="round"/>` +
      `<circle cx="${x(0)}" cy="${y(d.balance)}" r="4" fill="${colors[i]}"/>` +
      `<text x="${x(0) + 8}" y="${y(d.balance) + 4}" font-size="12" fill="#22312b">${d.name} ${dollars(d.balance)}</text>`;
  });
  s += `<text x="${W - pad}" y="26" font-size="12" fill="#1d4d3b" text-anchor="end">All three gone by Nov 2028</text></svg>`;
  return s;
}
