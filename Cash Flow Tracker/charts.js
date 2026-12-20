let expenseChart = null;

function updateExpenseChart(expensesTotal, balance) {
    const canvas = document.getElementById("expenseChart");
    const safeBalance = Math.max(balance, 0);
    const chartData = [expensesTotal, safeBalance];

    if (expenseChart) {
        expenseChart.destroy();
    }

    expenseChart = new Chart(canvas, {
        type: "doughnut",
        data: {
            labels: ["Total expenses", "Remaining balance"],
            datasets: [{
                data: chartData,
                backgroundColor: ["#4b72d8", "#168b68"],
                borderWidth: 0,
                hoverOffset: 5
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: "68%",
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: context => context.label + ": " + formatMoney(context.raw, currentCurrency)
                    }
                }
            }
        }
    });
}
