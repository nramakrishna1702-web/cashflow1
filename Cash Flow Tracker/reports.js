function downloadExpenseReport() {
    if (!window.jspdf || !window.jspdf.jsPDF) {
        alert("The PDF library could not load. Check your internet connection and try again.");
        return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const total = getExpenseTotal(appData.expenses);
    const balance = getRemainingBalance(appData.salary, appData.expenses);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(19);
    doc.text("Cash-Flow Expense Report", 16, 20);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.text("Monthly salary: " + formatMoney(appData.salary * exchangeRate, currentCurrency), 16, 32);
    doc.text("Total expenses: " + formatMoney(total * exchangeRate, currentCurrency), 16, 40);
    doc.text("Remaining balance: " + formatMoney(balance * exchangeRate, currentCurrency), 16, 48);

    let y = 62;
    doc.setFont("helvetica", "bold");
    doc.text("Expense", 16, y);
    doc.text("Date", 105, y);
    doc.text("Amount", 155, y);
    doc.setFont("helvetica", "normal");
    y += 8;

    appData.expenses.forEach(expense => {
        if (y > 275) {
            doc.addPage();
            y = 20;
        }
        doc.text(expense.name.substring(0, 40), 16, y);
        doc.text(new Date(expense.date).toLocaleDateString("en-IN"), 105, y);
        doc.text(formatMoney(expense.amount * exchangeRate, currentCurrency), 155, y);
        y += 8;
    });

    doc.save("cash-flow-report.pdf");
}
