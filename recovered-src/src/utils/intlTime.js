// International visitors (USD pricing) see Eastern time: the same clock times, "EST" for "IST".
export const toEst = (content) =>
  JSON.parse(
    JSON.stringify(content)
      .replaceAll("IST (Indian Standard Time)", "EST (Eastern Time)")
      .replaceAll(" IST", " EST"),
  );

// International visitors see the dollar fee in place of the rupee one (Orchestrator: ₹49,999 → $5,999).
export const toUsdFee = (content) => JSON.parse(JSON.stringify(content).replaceAll("₹49,999", "$5,999"));

// The two workshop pages for international visitors: Eastern time and the dollar fee (₹499 → $99).
export const toIntl = (content) => JSON.parse(JSON.stringify(toEst(content)).replaceAll("₹499", "$99"));
