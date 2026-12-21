import { createContext, useContext } from "react";

/**
 * What every Solo Index screen can use (provided by pages/SoloIndex.jsx):
 *   catalog        { items, sourceCount, unlocked, owner, checkoutUrl, importMode }
 *   isSaved(id)    true when the playbook is on the shortlist
 *   toggleSave(id) add or remove it; returns the new saved state
 *   savedCount     number of saved playbooks (re-renders screens when the shortlist changes)
 *   navigate(path) go to an in-app route such as "/idea/5" (hash routing)
 *   openAccess()   open the "Get access" dialog
 *   notify(text)   show a short toast
 *   setTitle(text) set the browser tab title
 *   refreshCatalog() reload the catalog (after unlocking)
 */
export const SoloContext = createContext(null);

export function useSolo() {
  const ctx = useContext(SoloContext);
  if (!ctx) throw new Error("useSolo must be used inside the Solo Index page");
  return ctx;
}
