import { useContext, useMemo } from "react";
import { CurrencyContext } from "../context/CurrencyContext";
import { localizeTimezone } from "../utils/time";

// Page copy is written in IST; US visitors (USD) see it in EST.
export function useTimezoneText(content) {
  const ctx = useContext(CurrencyContext);
  const isUSD = ctx?.currency === "USD";
  return useMemo(() => (isUSD ? localizeTimezone(content) : content), [content, isUSD]);
}
