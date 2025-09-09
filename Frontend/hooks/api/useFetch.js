import { useState } from "react";
import Constants from "expo-constants";
export function useFetch() {
  const { BACKEND_URL } = Constants.expoConfig.extra;
  const [data, setData] = useState(null);
  const [err, setErr] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchData = async (query) => {
    if (!query || query.trim() === "") {
      setErr("Not a valid input");
      return;
    }
    setLoading(true);
    setErr(null);

    try {
      const resp = await fetch(BACKEND_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userInput: query }),
      });

      if (!resp.ok) {
        const text = await resp.text();
        throw new Error(`HTTP ${resp.status}: ${text}`);
      }

      const json = await resp.json();
      // setting a time out,to see the activity indicator
      setTimeout(() => {
        setData(json);
        setLoading(false);
      }, 2000);
    } catch (error) {
      console.log(error);
      setErr(error.message);
      setLoading(false);
    }
  };

  return { data, err, loading, fetchData };
}
