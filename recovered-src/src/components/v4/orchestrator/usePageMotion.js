import { useEffect } from "react";

// Orchestrator page motion (ported from the reference repo's orchestrator page):
//  1. Section titles arrive word by word, each coming into focus (.orc-hw).
//  2. The content under each section header rises in once (.orc-rv).
// Both skip sections that run their own reveal, the pinned curriculum, hero and footer.
// Only classes are added to existing elements; the one DOM change is splitting a plain-text
// h2 into word spans, and only for titles that never re-render with new text.
const OWN = "#why-now, #tasks-outcomes, #framework, #v4-curriculum";

export function usePageMotion(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const sections = [...root.querySelectorAll(":scope > section")].filter((s) => !s.matches(OWN) && !s.querySelector("#wif-title"));

    // 1. Words
    const titles = [];
    sections.forEach((sec) => {
      sec.querySelectorAll("h2").forEach((h) => {
        if (h.closest("[data-reveal]") || h.children.length || !h.textContent.trim()) return;
        const words = h.textContent.split(/(\s+)/);
        h.textContent = "";
        words.forEach((w, i) => {
          if (!w || /^\s+$/.test(w)) { h.append(w); return; }
          const span = document.createElement("span");
          span.className = "orc-hw";
          span.style.setProperty("--w", String(i / 2));
          span.textContent = w;
          h.append(span);
        });
        h.classList.add("orc-hw-title");
        titles.push(h);
      });
    });

    // 2. Content blocks
    const blocks = [];
    sections.forEach((sec) => {
      const box = sec.querySelector(":scope > div") ?? sec;
      [...box.children].forEach((el, i) => {
        if (!(el instanceof HTMLElement) || el.tagName === "HEADER" || el.querySelector("h2") || el.dataset.reveal !== undefined) return;
        el.classList.add("orc-rv");
        el.style.setProperty("--rv-d", `${Math.min(i, 4) * 60}ms`);
        blocks.push(el);
      });
    });

    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
      { rootMargin: "0px 0px -10% 0px" }
    );
    [...titles, ...blocks].forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [rootRef]);
}
