import PropTypes from "prop-types";

// Shared bits for the Solo Index screens: icons, number formatting, asset paths.
const ICONS = {
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
  search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.7 4.7"/>',
  bookmark: '<path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4V4.5Z"/>',
  check: '<path d="m5 12 4.5 4.5L19.5 6.5"/>',
  x: '<path d="m6 6 12 12M18 6 6 18"/>',
  menu: '<path d="M3.5 7h17M3.5 12h17M3.5 17h17"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
  book: '<path d="M3 4.5c3.7-1 6.5-.7 9 1.2 2.5-1.9 5.3-2.2 9-1.2v14.7c-3.4-1-6.3-.6-9 1.1-2.7-1.7-5.6-2.1-9-1.1V4.5ZM12 6v14"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m16 8-2.8 5.2L8 16l2.8-5.2L16 8Z"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  sliders: '<path d="M3 6h3m5 0h10M3 12h10m5 0h3M3 18h5m5 0h8"/><circle cx="8.5" cy="6" r="2.5"/><circle cx="15.5" cy="12" r="2.5"/><circle cx="10.5" cy="18" r="2.5"/>',
  chevron: '<path d="m9 5 7 7-7 7"/>',
  chevronLeft: '<path d="m15 5-7 7 7 7"/>',
  copy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',
  calculator: '<rect x="5" y="2.5" width="14" height="19" rx="2"/><path d="M8 7h8M8.5 11h1m5 0h1m-7 4h1m5 0h1"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  chart: '<path d="M3.5 3v17h17M7 16v-4m5 4V9m5 7V5"/>',
  link: '<path d="m10 13 4-4m-6 6-1 1a3.6 3.6 0 0 1-5-5l3-3a3.6 3.6 0 0 1 5 0m4 0 1-1a3.6 3.6 0 1 1 5 5l-3 3a3.6 3.6 0 0 1-5 0"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  spark: '<path d="m12 2 2.1 6.8L21 11l-6.9 2.3L12 20l-2.2-6.7L3 11l6.8-2.2L12 2Z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-4.5 4.3-4.5 13.7 0 18 4.5-4.3 4.5-13.7 0-18Z"/>',
  filter: '<path d="M3 5h18l-7 8v5l-4 2v-7L3 5Z"/>',
  users: '<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6m1 3c2.5.4 4 2 4 4v2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M3 12c5 2.5 13 2.5 18 0M11 13v2h2v-2"/>',
  leaf: '<path d="M20 3c1 8.5-1 14-8 15.5-4 .8-7-1.8-7-5.6C5 6.8 13 7.5 20 3ZM4 21l12-12"/>',
  zap: '<path d="m13 2-9 12h7l-1 8 10-13h-7l0-7Z"/>',
  play: '<path d="m7 4 13 8-13 8V4Z"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.1M3 12h.1M3 18h.1"/>',
  external: '<path d="M13 4h7v7m0-7-10 10M10 5H5a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-5"/>'
};

/** An outline icon from the Solo Index set. */
export function Icon({ name, size = 20 }) {
  const dimension = Number.isFinite(Number(size)) ? Math.max(8, Math.min(160, Number(size))) : 20;
  return (
    <svg
      className="ui-icon"
      width={dimension}
      height={dimension}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: ICONS[name] || "" }}
    />
  );
}
Icon.propTypes = { name: PropTypes.string.isRequired, size: PropTypes.number };

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2, minimumFractionDigits: 0 });
const numberFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });
export const money = (value) => (Number.isFinite(Number(value)) ? usd.format(Number(value)) : "Unavailable");
export const num = (value) => (Number.isFinite(Number(value)) ? numberFormat.format(Number(value)) : "Unavailable");
export const pad = (id) => String(id).padStart(3, "0");

/** Path of a static Solo Index file (images, logo) in /public/soloindex. */
export const asset = (name) => "/soloindex/" + name;

export async function copyText(value) {
  const text = String(value ?? "");
  if (!text) return false;
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    /* fall back to a hidden textarea */
  }
  const original = document.activeElement;
  const field = document.createElement("textarea");
  field.value = text;
  field.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0";
  document.body.append(field);
  let success = false;
  try {
    field.select();
    success = document.execCommand("copy");
  } catch {
    /* ignore */
  } finally {
    field.remove();
    if (original instanceof HTMLElement) original.focus({ preventScroll: true });
  }
  return success;
}
