// CommonPot data: the Delgado household budget, December 2026 plan.
// Every figure on the site comes from this file; views compute all totals
// from these rows, so a number shown anywhere always matches its source.
export const HOUSEHOLD = {
  name: "The Delgado Household",
  place: "Albuquerque, New Mexico",
  members: [
    { name: "Rosa Delgado", age: 62, role: "Retired teacher, pension" },
    { name: "Marco Delgado", age: 38, role: "Electrician" },
    { name: "Elena Delgado", age: 36, role: "Night-shift nurse" },
    { name: "Sofia Delgado", age: 10, role: "Fourth grade" },
    { name: "Leo Delgado", age: 6, role: "First grade" },
  ],
  month: "December 2026",
  method: "One shared pot, zero-based: every dollar of the pooled income has a job before the month starts.",
};

// Pooled income: three earners, one pot. Amounts are monthly.
export const INCOMES = [
  { who: "Marco — electrician", detail: "Paid every two weeks, $1,700 a cheque", amount: 3400 },
  { who: "Elena — night-shift nurse", detail: "Paid every two weeks, $1,575 a cheque", amount: 3150 },
  { who: "Rosa — teacher pension", detail: "Paid on the 3rd of each month", amount: 1300 },
];

// December plan plus October and November actuals, per category.
// planned = December plan, oct / nov = what was actually spent.
export const GROUPS = [
  { name: "Housing", note: "The roof over five people", categories: [
    { name: "Mortgage", planned: 1480, oct: 1480, nov: 1480 },
    { name: "Utilities — electric, gas, water", planned: 310, oct: 342, nov: 298 },
    { name: "Home insurance", planned: 145, oct: 145, nov: 145 },
    { name: "Internet and phones", planned: 185, oct: 185, nov: 185 },
  ]},
  { name: "Food", note: "Cooked at home six nights a week", categories: [
    { name: "Groceries", planned: 720, oct: 748, nov: 701 },
    { name: "Eating out", planned: 160, oct: 183, nov: 141 },
  ]},
  { name: "Transport", note: "One car, one bus pass, two bikes", categories: [
    { name: "Fuel", planned: 260, oct: 274, nov: 238 },
    { name: "Car insurance", planned: 190, oct: 190, nov: 190 },
    { name: "Bus and parking", planned: 60, oct: 44, nov: 72 },
  ]},
  { name: "Family", note: "Sofia (10) and Leo (6)", categories: [
    { name: "After-school care", planned: 320, oct: 320, nov: 320 },
    { name: "Kids activities", planned: 140, oct: 165, nov: 120 },
    { name: "Clothing", planned: 110, oct: 86, nov: 142 },
  ]},
  { name: "Health", note: "Rosa's prescriptions included", categories: [
    { name: "Pharmacy", planned: 95, oct: 112, nov: 78 },
    { name: "Dental fund", planned: 80, oct: 80, nov: 80 },
  ]},
  { name: "Debts — the snowball", note: "Smallest balance first, then roll the payment on", categories: [
    { name: "Store card — $515 a month", planned: 515, oct: 515, nov: 515 },
    { name: "Car loan", planned: 385, oct: 385, nov: 385 },
    { name: "Student loan (Elena)", planned: 110, oct: 110, nov: 110 },
  ]},
  { name: "Savings goals", note: "Moved out on payday, before spending starts", categories: [
    { name: "Emergency fund", planned: 400, oct: 400, nov: 400 },
    { name: "Roof fund", planned: 120, oct: 120, nov: 120 },
    { name: "Holiday fund", planned: 150, oct: 150, nov: 150 },
    { name: "Braces fund (Sofia)", planned: 150, oct: 150, nov: 150 },
  ]},
  { name: "Fun", note: "Planned joy, not leftover money", categories: [
    { name: "Family fun", planned: 120, oct: 96, nov: 148 },
    { name: "Gifts", planned: 90, oct: 45, nov: 132 },
  ]},
  { name: "Household", note: "The everyday running of the house", categories: [
    { name: "Household supplies", planned: 140, oct: 151, nov: 128 },
    { name: "Personal — each adult", planned: 180, oct: 164, nov: 197 },
  ]},
  { name: "Future and giving", note: "Money with a job beyond this month", categories: [
    { name: "Extra mortgage principal", planned: 500, oct: 0, nov: 0 },
    { name: "Giving — church and neighbours", planned: 120, oct: 120, nov: 120 },
    { name: "Buffer — next month's starter", planned: 615, oct: 615, nov: 615 },
  ]},
];

// Month summaries: income and spending actually recorded.
export const MONTHS = [
  { key: "oct", label: "October 2026", income: 7720, note: "Marco's overtime week came in $130 light." },
  { key: "nov", label: "November 2026", income: 7910, note: "Elena picked up two extra night shifts." },
  { key: "dec", label: "December 2026 — the plan", income: 7850, note: "Every dollar assigned; $0 left without a job." },
];

// Weekly cash envelopes for December: $330 a week, five envelopes.
export const ENVELOPES = [
  { name: "Groceries", weekly: 180, weeks: [164, 96, 0, 0] },
  { name: "Eating out", weekly: 40, weeks: [38, 12, 0, 0] },
  { name: "Family fun", weekly: 30, weeks: [22, 0, 0, 0] },
  { name: "Personal", weekly: 45, weeks: [41, 18, 0, 0] },
  { name: "Household supplies", weekly: 35, weeks: [29, 11, 0, 0] },
];
export const ENVELOPE_WEEKS = ["Week 1 · Dec 1–7", "Week 2 · Dec 8–14", "Week 3 · Dec 15–21", "Week 4 · Dec 22–31"];

// The debt snowball, smallest balance first.
export const DEBTS = [
  { name: "Store card", balance: 2340, apr: 24.9, payment: 515, minimum: 65,
    note: "Gone by March 2027. Its $515 then rolls onto the student loan." },
  { name: "Student loan (Elena)", balance: 4120, apr: 4.8, payment: 110, minimum: 110,
    note: "With the rolled snowball it is gone by October 2027." },
  { name: "Car loan", balance: 8900, apr: 6.4, payment: 385, minimum: 385,
    note: "Paid off November 2028. The car is a 2019 Civic, kept until it dies." },
];
export const MORTGAGE = { balance: 148000, rate: 5.1, payment: 1480, extra: 500,
  note: "Extra $500 of principal a month pulls the payoff about 7 years earlier." };

// Five savings goals. saved + monthly come from the budget lines above.
export const GOALS = [
  { name: "Emergency fund", target: 9000, saved: 6240, monthly: 400, line: "Emergency fund line",
    done: "July 2027", note: "Three months of bare-bones spending, for a layoff or a broken furnace." },
  { name: "New roof", target: 4800, saved: 1150, monthly: 120, line: "Roof fund line",
    done: "July 2029", note: "Two quotes in hand; the cheaper roofer is $4,800, booked when the fund fills." },
  { name: "Family holiday — Santa Fe", target: 1800, saved: 975, monthly: 150, line: "Holiday fund line",
    done: "June 2027", note: "Three nights, a cabin, one museum day the kids actually asked for." },
  { name: "Sofia's braces", target: 3600, saved: 900, monthly: 150, line: "Braces fund line",
    done: "June 2028", note: "Orthodontist quoted $3,600; the first fitting is booked for next summer." },
  { name: "Christmas 2027", target: 900, saved: 210, monthly: 90, line: "Gifts line",
    done: "August 2027", note: "Funded all year so December never goes on the card again." },
];

// December ledger so far: real entries, newest last.
export const LEDGER = [
  { date: "Dec 1", what: "Mortgage — Meridian Bank", cat: "Housing", amount: -1480 },
  { date: "Dec 2", what: "Paycheque — Marco, electrician", cat: "Income", amount: 1700 },
  { date: "Dec 3", what: "Pension — Rosa, teacher", cat: "Income", amount: 1300 },
  { date: "Dec 4", what: "Groceries — Super Save Market", cat: "Food", amount: -86.40 },
  { date: "Dec 5", what: "Paycheque — Elena, nurse", cat: "Income", amount: 1575 },
  { date: "Dec 5", what: "Fuel — Route 66 station", cat: "Transport", amount: -42.10 },
  { date: "Dec 6", what: "After-school care — first half", cat: "Family", amount: -160 },
  { date: "Dec 7", what: "Pharmacy — Rosa's prescriptions", cat: "Health", amount: -38.75 },
  { date: "Dec 8", what: "Eating out — Tia's Tacos", cat: "Food", amount: -24.60 },
  { date: "Dec 9", what: "Store card — snowball payment", cat: "Debts", amount: -515 },
  { date: "Dec 10", what: "Transfer — emergency fund", cat: "Savings", amount: -400 },
  { date: "Dec 10", what: "Groceries — Super Save Market", cat: "Food", amount: -77.60 },
];

// December dates that move money.
export const CALENDAR = [
  { date: "Dec 3", what: "Rosa's pension lands — $1,300", kind: "income" },
  { date: "Dec 5", what: "Marco's paycheque — $1,700 · Elena's paycheque — $1,575", kind: "income" },
  { date: "Dec 1", what: "Mortgage $1,480 · car insurance $190", kind: "bill" },
  { date: "Dec 9", what: "Store card snowball $515 · student loan $110", kind: "bill" },
  { date: "Dec 15", what: "Utilities due — about $310", kind: "bill" },
  { date: "Dec 19", what: "Marco's second paycheque — $1,700", kind: "income" },
  { date: "Dec 26", what: "Elena's second paycheque — $1,575", kind: "income" },
  { date: "Dec 28", what: "Envelopes reset for the last week of the year", kind: "plan" },
];
