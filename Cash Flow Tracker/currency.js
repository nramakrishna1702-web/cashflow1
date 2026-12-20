// Currency display and live exchange-rate support. Stored records remain in INR.
let currentCurrency = "INR";
let exchangeRate = 1; // selected currency units per 1 INR
const currencyNames = {
    INR: "Indian Rupee", AED: "UAE Dirham", SGD: "Singapore Dollar",
    USD: "US Dollar", EUR: "Euro", GBP: "British Pound",
    SAR: "Saudi Riyal", QAR: "Qatari Riyal", KWD: "Kuwaiti Dinar",
    BHD: "Bahraini Dinar", OMR: "Omani Rial", MYR: "Malaysian Ringgit",
    THB: "Thai Baht", AUD: "Australian Dollar", CAD: "Canadian Dollar",
    JPY: "Japanese Yen"
};

function getCurrencySymbol(currency = currentCurrency) {
    try {
        return new Intl.NumberFormat("en", {
            style: "currency", currency, currencyDisplay: "narrowSymbol"
        }).formatToParts(0).find(part => part.type === "currency").value;
    } catch {
        return currency;
    }
}

async function changeCurrency(currency) {
    const error = document.getElementById("formError");
    const selector = document.getElementById("currencySelect");
    error.textContent = "";
    selector.disabled = true;

    try {
        if (currency === "INR") {
            currentCurrency = "INR";
            exchangeRate = 1;
        } else {
            // Free, keyless exchange-rate endpoint; rates are based on INR.
            const response = await fetch("https://open.er-api.com/v6/latest/INR");
            if (!response.ok) throw new Error("Rate request failed");
            const data = await response.json();
            if (data.result !== "success" || !data.rates[currency]) {
                throw new Error("Selected currency is not available");
            }
            exchangeRate = Number(data.rates[currency]);
            currentCurrency = currency;
        }
        updateCurrencySymbols();
        renderDashboard();
    } catch (e) {
        selector.value = currentCurrency;
        error.textContent = "Could not load the exchange rate. Please check your internet and try again.";
    } finally {
        selector.disabled = false;
    }
}

function updateCurrencySymbols() {
    const symbol = getCurrencySymbol();
    document.querySelectorAll(".currency-symbol").forEach(el => el.textContent = symbol);
}

function displayCurrencyAmount(amount) {
    return formatMoney(Number(amount) * exchangeRate, currentCurrency);
}

// Convert selected-currency form entries back to INR for consistent saved data.
function inputAmountToINR(amount) {
    return Number(amount) / exchangeRate;
}
