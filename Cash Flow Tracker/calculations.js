// Keep the money calculations in one place so the dashboard stays consistent.
function getExpenseTotal(expenses) {
    return expenses.reduce((total, expense) => total + Number(expense.amount), 0);
}

function getRemainingBalance(salary, expenses) {
    return Number(salary) - getExpenseTotal(expenses);
}

function formatMoney(amount, currency = "INR") {
    const locale = currency === "INR" ? "en-IN" : "en-US";
    return new Intl.NumberFormat(locale, {
        style: "currency",
        currency,
        maximumFractionDigits: 2
    }).format(Number(amount) || 0);
}
