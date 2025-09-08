let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function addExpense() {
  const name = document.getElementById("expense-name").value;
  const amount = parseFloat(document.getElementById("expense-amount").value);
  const category = document.getElementById("expense-category").value;

  if (!name || !amount) return alert("Please fill out all fields!");

  expenses.push({ name, amount, category });
  localStorage.setItem("expenses", JSON.stringify(expenses));
  displayExpenses();
}

function displayExpenses() {
  const list = document.getElementById("expense-list");
  list.innerHTML = "";
  let total = 0;

  expenses.forEach((exp, index) => {
    total += exp.amount;
    const li = document.createElement("li");
    li.textContent = `${exp.name} - ${exp.amount} (${exp.category})`;
    list.appendChild(li);
  });

  document.getElementById("total").textContent = total.toFixed(2);
}

displayExpenses();
