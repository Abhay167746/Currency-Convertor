// import{ useEffect, useState} from "react"

// function useCurrencyInfo(currency){
//     useEffect(()=> {
//         fetch(`https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/${currency}.json`)
//         .then((res)=>res.json())
//         .then((res)=>SVGMetadataElement(res[currency]))
//         console.log(data);
//     },[currency])
//     console.log(data);
//     return data
// }
// export default useCurrencyInfo;


import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
  const [data, setData] = useState({}); // ✅ Define data state

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(
          `https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/${currency}.json`
        );
        const json = await res.json();
        setData(json[currency]); // ✅ Store conversion info in data
      } catch (error) {
        console.error("Error fetching currency data:", error);
        setData({});
      }
    };

    fetchData();
  }, [currency]);

  return data; 
}

export default useCurrencyInfo;
