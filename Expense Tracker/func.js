class ExpenseTracker {
  constructor() {
    this.expenses = this.loadFromStorage();
    this.budget = Number(localStorage.getItem("budget")) || 0;
  }

  save() {
    localStorage.setItem("expenses", JSON.stringify(this.expenses));
  }

  loadFromStorage() {
    return JSON.parse(localStorage.getItem("expenses")) || [];
  }

  addExpense(expense) {
    expense.id = Date.now();
    this.expenses.push(expense);
    this.save();
  }

  deleteExpense(id) {
    this.expenses = this.expenses.filter(e => e.id !== id);
    this.save();
  }

  updateExpense(id, data) {
    const exp = this.expenses.find(e => e.id === id);
    Object.assign(exp, data);
    this.save();
  }

  getExpensesByCategory() {
    return this.expenses.reduce((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + e.amount;
      return acc;
    }, {});
  }

  filterByDateRange(start, end) {
    return this.expenses.filter(e => {
      const d = new Date(e.date);
      return (!start || d >= start) && (!end || d <= end);
    });
  }
}

const tracker = new ExpenseTracker();

/* ---------- UI LOGIC ---------- */

const tableBody = document.getElementById("expenseTable");
const modal = document.getElementById("expenseModal");
const form = document.getElementById("expenseForm");
const budgetInput = document.getElementById("budgetInput");
const warning = document.getElementById("budgetWarning");

let editId = null;
let pieChart, lineChart;

budgetInput.value = tracker.budget;

function renderTable(data = tracker.expenses) {
  tableBody.innerHTML = "";
  data.forEach(e => {
    tableBody.innerHTML += `
      <tr>
        <td>${e.date}</td>
        <td>${e.category}</td>
        <td>${e.description || ""}</td>
        <td>${e.amount.toFixed(2)}</td>
        <td>
          <button onclick="editExpense(${e.id})">✏️</button>
          <button onclick="deleteExpense(${e.id})">🗑️</button>
        </td>
      </tr>`;
  });
}

function updateBudgetWarning() {
  const total = tracker.expenses.reduce((s, e) => s + e.amount, 0);
  warning.textContent =
    tracker.budget && total > tracker.budget ? "Budget Exceeded!" : "";
}

function renderCharts() {
  const byCat = tracker.getExpensesByCategory();

  if (pieChart) pieChart.destroy();
  if (lineChart) lineChart.destroy();

  pieChart = new Chart(document.getElementById("categoryChart"), {
    type: "pie",
    data: {
      labels: Object.keys(byCat),
      datasets: [{ data: Object.values(byCat) }]
    }
  });

  const sorted = [...tracker.expenses].sort((a,b)=>new Date(a.date)-new Date(b.date));

  lineChart = new Chart(document.getElementById("lineChart"), {
    type: "line",
    data: {
      labels: sorted.map(e => e.date),
      datasets: [{
        label: "Spending",
        data: sorted.map(e => e.amount),
        fill: false,
        borderColor: "blue"
      }]
    }
  });
}

/* ---------- EVENTS ---------- */

document.getElementById("addExpenseBtn").onclick = () => {
  modal.classList.remove("hidden");
};

document.getElementById("closeModal").onclick = () => {
  modal.classList.add("hidden");
  form.reset();
  editId = null;
};

form.onsubmit = e => {
  e.preventDefault();

  const expense = {
    date: form.date.value,
    category: form.category.value,
    description: form.description.value,
    amount: Number(form.amount.value)
  };

  if (expense.amount <= 0) return alert("Invalid amount");

  editId
    ? tracker.updateExpense(editId, expense)
    : tracker.addExpense(expense);

  modal.classList.add("hidden");
  form.reset();
  editId = null;

  refresh();
};

window.deleteExpense = id => {
  tracker.deleteExpense(id);
  refresh();
};

window.editExpense = id => {
  const e = tracker.expenses.find(x => x.id === id);
  form.date.value = e.date;
  form.category.value = e.category;
  form.description.value = e.description;
  form.amount.value = e.amount;
  editId = id;
  modal.classList.remove("hidden");
};

budgetInput.onchange = () => {
  tracker.budget = Number(budgetInput.value);
  localStorage.setItem("budget", tracker.budget);
  updateBudgetWarning();
};

document.getElementById("exportCSV").onclick = () => {
  const rows = [
    ["Date","Category","Description","Amount"],
    ...tracker.expenses.map(e => [e.date,e.category,e.description,e.amount])
  ];
  const csv = rows.map(r => r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "expenses.csv";
  a.click();
};

function refresh() {
  renderTable();
  renderCharts();
  updateBudgetWarning();
}

refresh();
