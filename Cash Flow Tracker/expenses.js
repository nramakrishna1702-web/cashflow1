function addExpense(name, amount) {
    appData.expenses.unshift({
        id: Date.now().toString(),
        name: name.trim(),
        amount: Number(amount),
        date: new Date().toISOString()
    });
}

function removeExpense(expenseId) {
    appData.expenses = appData.expenses.filter(expense => expense.id !== expenseId);
}

function renderExpenses() {
    const list = document.getElementById("expenseList");
    const emptyState = document.getElementById("emptyState");
    list.innerHTML = "";

    appData.expenses.forEach(expense => {
        const row = document.createElement("tr");
        const nameCell = document.createElement("td");
        const dateCell = document.createElement("td");
        const amountCell = document.createElement("td");
        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        nameCell.textContent = expense.name;
        dateCell.textContent = new Date(expense.date).toLocaleDateString("en-IN", {
            day: "2-digit", month: "short", year: "numeric"
        });
        amountCell.textContent = formatMoney(expense.amount * exchangeRate, currentCurrency);
        amountCell.className = "amount-cell";
        deleteButton.type = "button";
        deleteButton.className = "delete-button";
        deleteButton.textContent = "×";
        deleteButton.setAttribute("aria-label", "Delete " + expense.name);
        deleteButton.addEventListener("click", () => {
            removeExpense(expense.id);
            saveAppData(appData);
            renderDashboard();
        });

        actionCell.appendChild(deleteButton);
        row.append(nameCell, dateCell, amountCell, actionCell);
        list.appendChild(row);
    });

    emptyState.hidden = appData.expenses.length > 0;
}
