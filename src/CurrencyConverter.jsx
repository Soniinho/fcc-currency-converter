import { useState, useMemo } from "react";

export function CurrencyConverter() {
  const [amount, setAmount] = useState("1");
  const [startCurrency, setStartCurrency] = useState("USD");
  const [targetCurrency, setTargetCurrency] = useState("EUR");

  const rates = useMemo(() => {
    return { USD: 1, EUR: 0.92, GBP: 0.78, JPY: 156.7 };
  }, []);

  const fromAmount = useMemo(() => {
    const numericAmount = Number(amount);
    if (!numericAmount || !startCurrency) return 0;
    return numericAmount / rates[startCurrency];
  }, [amount, startCurrency, rates]);

  const result = fromAmount * rates[targetCurrency];

  return (
    <>
      <div className="currency-converter-container">
        <h2>Currency Converter</h2>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <label htmlFor="start-currency">Start Currency:</label>
        <select
          id="start-currency"
          name="start-currency"
          value={startCurrency}
          onChange={(e) => setStartCurrency(e.target.value)}
        >
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="GBP">GBP</option>
          <option value="JPY">JPY</option>
        </select>
        <label htmlFor="target-currency">Target Currency:</label>
        <select
          id="target-currency"
          name="target-currency"
          value={targetCurrency}
          onChange={(e) => setTargetCurrency(e.target.value)}
        >
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="GBP">GBP</option>
          <option value="JPY">JPY</option>
        </select>

        <h3>{result > 0 && `${result.toFixed(2)} ${targetCurrency}`}</h3>
      </div>
    </>
  );
}
