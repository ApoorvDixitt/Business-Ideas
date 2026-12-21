import { useSyncExternalStore } from "react";

// Whether the Explore Courses menu is open. Nav sets it; the mobile hero reads
// it to pause its autoplay while the menu covers it.

let open = false;
const listeners = new Set();

export function setMenuOpen(next) {
  if (next === open) return;
  open = next;
  listeners.forEach((l) => l());
}

const subscribe = (l) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export function useMenuOpen() {
  return useSyncExternalStore(subscribe, () => open, () => false);
}
