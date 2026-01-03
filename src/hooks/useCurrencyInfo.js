import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
  const [data, setData] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(
          `https://api.exchangerate-api.com/v4/latest/${currency.toUpperCase()}`
        );

        if (!res.ok) throw new Error("API failed");

        const json = await res.json();
        setData(json.rates); // 👈 key difference
      } catch (error) {
        console.error("Currency fetch error:", error);
        setData({});
      }
    };

    fetchData();
  }, [currency]);

  return data;
}

export default useCurrencyInfo;
