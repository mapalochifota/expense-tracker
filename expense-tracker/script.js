const amountInput = document.getElementById("amount");
const peopleInput = document.getElementById("people");
const baseCurrencySelect = document.getElementById("baseCurrency");
const targetCurrencySelect = document.getElementById("targetCurrency");
const calculateBtn = document.getElementById("calculateBtn");
const result = document.getElementById("result");
const error = document.getElementById("error");
const loading = document.getElementById("loading");

calculateBtn.addEventListener("click", async () => {
    const amount = parseFloat(amountInput.value);
    const people = parseInt(peopleInput.value);
    const baseCurrency = baseCurrencySelect.value;
    const targetCurrency = targetCurrencySelect.value;

    error.textContent = "";
    result.textContent = "";
    loading.textContent = "";

    if (!amount || !people || people <= 0) {
        error.textContent = "Please enter valid values.";
        return;
    }

    loading.textContent = "Fetching exchange rate...";

    try {
        const response = await fetch(
            `https://open.er-api.com/v6/latest/${baseCurrency}`
        );

        const data = await response.json();

        if (data.result !== "success") {
          throw new Error("API error");
        }

        const rate = data.rates[targetCurrency];
        const convertedAmount = amount * rate;
        const splitAmount = convertedAmount / people;


        const formatter = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: targetCurrency
        });

        result.textContent = `Each person pays ${formatter.format(splitAmount)}`;
        loading.textContent = "";

    } catch (err) {
        loading.textContent = "";
        error.textContent = "Failed to fetch exchange rates. Check your internet.";
    }
});
