// money.js — one job: format dollars and add up the budget rows in data.js.
// Every total the site shows is computed here from the raw rows, never typed
// in by hand, so the dashboard, the months table and the plan can never drift.
import { GROUPS, INCOMES, MONTHS } from "./data.js";

export function dollars(n) {
  const sign = n < 0 ? "−" : "";
  const abs = Math.abs(n);
  const whole = Math.floor(abs).toLocaleString("en-US");
  const cents = abs % 1 === 0 ? "" : "." + String(Math.round((abs % 1) * 100)).padStart(2, "0");
  return sign + "$" + whole + cents;
}

export function pct(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}

export function sumCategories(list, key) {
  return list.reduce((t, c) => t + (c[key] || 0), 0);
}

export function groupTotals(key) {
  return GROUPS.map((g) => ({ name: g.name, note: g.note, total: sumCategories(g.categories, key), categories: g.categories }));
}

export function totalPlanned() {
  return GROUPS.reduce((t, g) => t + sumCategories(g.categories, "planned"), 0);
}

export function totalActual(key) {
  return GROUPS.reduce((t, g) => t + sumCategories(g.categories, key), 0);
}

export function totalIncome() {
  return INCOMES.reduce((t, i) => t + i.amount, 0);
}

export function categoryCount() {
  return GROUPS.reduce((t, g) => t + g.categories.length, 0);
}

// Month roll-up: income, spending and what was left, from the same rows.
export function monthSummary(month) {
  if (month.key === "dec") {
    return { income: month.income, spent: totalPlanned(), left: month.income - totalPlanned() };
  }
  const spent = totalActual(month.key);
  return { income: month.income, spent, left: month.income - spent };
}

export function monthSummaries() {
  return MONTHS.map((m) => ({ ...m, ...monthSummary(m) }));
}
