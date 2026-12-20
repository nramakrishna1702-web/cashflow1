function updateBalanceAlert(salary, balance) {
    const alertBanner = document.getElementById("balanceAlert");
    const balanceDisplay = document.getElementById("balanceDisplay");

    const isLow = salary > 0 && balance < salary * 0.10;
    alertBanner.hidden = !isLow;
    balanceDisplay.classList.toggle("balance-low", isLow);
}
