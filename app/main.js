// main.js — one job: the router and the two working controls.
// Hash routes switch pages without a reload; the envelope week tabs and the
// ledger form both work, in the browser, with no network.
import { viewDashboard, viewPlan, viewEnvelopes, viewMonths, viewDebts, viewGoals, viewLedger, viewGuide } from "./views.js";

const root = document.getElementById("app");
const addedEntries = [];
let envelopeWeek = 1;

function render() {
  const hash = location.hash || "#/";
  const [path, query] = hash.slice(2).split("?");
  const params = new URLSearchParams(query || "");
  if (path.startsWith("envelopes")) envelopeWeek = Number(params.get("week") || envelopeWeek || 1);
  const pages = {
    "": viewDashboard,
    plan: viewPlan,
    envelopes: () => viewEnvelopes(envelopeWeek),
    months: viewMonths,
    debts: viewDebts,
    goals: viewGoals,
    ledger: () => viewLedger(addedEntries),
    guide: viewGuide,
  };
  const page = pages[path] || viewDashboard;
  root.innerHTML = page();
  wire();
  window.scrollTo(0, 0);
}

function wire() {
  root.querySelectorAll("[data-week]").forEach((btn) => {
    btn.addEventListener("click", () => {
      envelopeWeek = Number(btn.dataset.week);
      location.hash = `#/envelopes?week=${envelopeWeek}`;
      render();
    });
  });
  const form = root.querySelector("#add-entry");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const amount = Number(data.get("amount"));
      if (!data.get("what") || !Number.isFinite(amount) || amount === 0) return;
      addedEntries.push({
        date: "Dec 10",
        what: String(data.get("what")),
        cat: String(data.get("cat")),
        amount,
      });
      render();
    });
  }
}

window.addEventListener("hashchange", render);
render();
