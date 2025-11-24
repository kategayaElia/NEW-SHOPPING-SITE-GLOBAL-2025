// currency js

// Currency conversion utility
const exchangeRates = {
  USD: 1,
  EUR: 0.92,
  UGX: 3800,
  GBP: 0.8
};

function convertCurrency(amount, from, to) {
  if (!exchangeRates[from] || !exchangeRates[to]) {
    console.error("Unsupported currency");
    return null;
  }
  const usdValue = amount / exchangeRates[from];
  return (usdValue * exchangeRates[to]).toFixed(2);
}

// Example usage:
// console.log(convertCurrency(100, "USD", "UGX"));