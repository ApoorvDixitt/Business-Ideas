import { useState, useCallback } from "react";
import PropTypes from "prop-types";
import { CurrencyContext } from "./CurrencyContext";

// Only a currency picked through setCurrency is remembered, under its own key.
// The old "currency" key held auto-detected values too, so it is ignored.
const CHOICE_KEY = "currencyChoice";

// INR for visitors whose browser time zone is India's, USD for everyone else.
function deriveFromTimezone() {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return tz === "Asia/Kolkata" || tz === "Asia/Calcutta" ? "INR" : "USD";
}

export const CurrencyProvider = ({ children }) => {
  // A choice made through setCurrency (the older currency toggles) is saved and
  // wins; otherwise the time zone decides on every visit.
  const [currency, setCurrencyState] = useState(() => {
    try {
      const stored = localStorage.getItem(CHOICE_KEY);
      if (stored === "INR" || stored === "USD") return stored;
    } catch {
      // storage blocked: fall through to the time zone
    }
    return deriveFromTimezone();
  });

  const setCurrency = useCallback((next) => {
    setCurrencyState(next);
    try {
      localStorage.setItem(CHOICE_KEY, next);
    } catch {
      // storage blocked: the choice lasts for this visit only
    }
  }, []);

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
};

CurrencyProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export default CurrencyProvider;
