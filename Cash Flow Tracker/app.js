// App startup and page events live here.
let appData = loadAppData();

function renderDashboard() {
    const totalExpenses = getExpenseTotal(appData.expenses);
    const balance = getRemainingBalance(appData.salary, appData.expenses);

    document.getElementById("salaryDisplay").textContent = displayCurrencyAmount(appData.salary);
    document.getElementById("expenseTotal").textContent = displayCurrencyAmount(totalExpenses);
    document.getElementById("balanceDisplay").textContent = displayCurrencyAmount(balance);

    const balanceFoot = document.getElementById("balanceFoot");
    balanceFoot.textContent = balance < 0 ? "You have spent more than your salary" :
        "Available to use for the rest of the month";

    renderExpenses();
    updateExpenseChart(totalExpenses * exchangeRate, balance * exchangeRate);
    updateBalanceAlert(appData.salary, balance);
}

document.getElementById("expenseForm").addEventListener("submit", event => {
    event.preventDefault();

    const salaryInput = document.getElementById("salaryInput");
    const expenseName = document.getElementById("expenseName");
    const expenseAmount = document.getElementById("expenseAmount");
    const errorMessage = document.getElementById("formError");

    const salary = Number(salaryInput.value);
    const name = expenseName.value.trim();
    const amount = Number(expenseAmount.value);

    if (salaryInput.value.trim() === "" || name === "" || expenseAmount.value.trim() === "") {
        errorMessage.textContent = "Please fill in all three fields before adding an expense.";
        return;
    }
    if (!Number.isFinite(salary) || !Number.isFinite(amount) || salary < 0 || amount <= 0) {
        errorMessage.textContent = "Salary cannot be negative and expense amount must be greater than zero.";
        return;
    }

    // Store all records in INR so changing the display currency never changes saved values.
    appData.salary = inputAmountToINR(salary);
    addExpense(name, inputAmountToINR(amount));
    saveAppData(appData);
    errorMessage.textContent = "";
    expenseName.value = "";
    expenseAmount.value = "";
    renderDashboard();
});

document.getElementById("currencySelect").addEventListener("change", event => changeCurrency(event.target.value));
document.getElementById("downloadReport").addEventListener("click", downloadExpenseReport);

// Load saved salary and expenses as soon as the page is ready.
renderDashboard();
