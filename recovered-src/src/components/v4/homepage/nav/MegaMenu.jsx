import { useEffect, useRef, useState } from "react";
import { nav, tracks } from "../../../../content/v4/nav";
import { playTick } from "../../../../lib/v4/sound";
import "./mega-menu.css";

const DWELL_MS = 90;

function Tag({ tag }) {
  const tone =
    tag === "Free"
      ? "bg-[rgba(196,246,74,.14)] text-v4-lime"
      : "bg-white/[.08] text-[rgba(255,255,255,.56)]";
  return (
    <span className={`inline-flex h-5 flex-none items-center rounded-[4px] px-[6px] text-[12px] leading-[150%] font-medium whitespace-nowrap ${tone}`}>
      {tag}
    </span>
  );
}

export function MegaMenu({ id, open }) {
  const dwellRef = useRef(null);
  const [shown, setShown] = useState({ t: 0, p: 0 });
  const preview = tracks[shown.t].programs[shown.p];
  const programs = tracks.flatMap((t, ti) => t.programs.map((p, pi) => ({ ...p, ti, pi })));

  useEffect(() => () => { if (dwellRef.current) clearTimeout(dwellRef.current); }, []);

  const onRowEnter = () => {
    if (dwellRef.current) clearTimeout(dwellRef.current);
    dwellRef.current = setTimeout(() => playTick(false), DWELL_MS);
  };
  const onRowLeave = () => {
    if (dwellRef.current) clearTimeout(dwellRef.current);
  };

  return (
    <div
      id={id}
      role="region"
      aria-label={nav.explore.label}
      data-open={open || undefined}
      style={{ "--amb": preview.preview?.amb }}
      className="mega-sheet absolute top-[calc(100%+12px)] right-0 w-[1052px] max-w-[calc(100vw-48px)] rounded-[16px] bg-[rgba(16,17,19,.64)] backdrop-blur-[32px] backdrop-saturate-[1.7] font-fira-sans"
      onClick={(e) => {
        const a = e.target.closest("a");
        if (!a?.getAttribute("href")) e.preventDefault();
      }}
    >
      <div className="relative grid grid-cols-[1fr_1fr_296px] items-stretch">
        {tracks.map((t, ti) => (
          <div
            key={t.id}
            className={`relative flex min-w-0 flex-col ${ti > 0 ? "border-l border-white/[.08]" : ""}`}
          >
            <div className="border-b border-white/[.08] px-7 pt-6 pb-4">
              <h3 className="text-[20px] leading-[130%] font-medium tracking-[-0.004em] text-white">
                {t.title}
              </h3>
              <p className="mt-1 text-[12px] leading-[150%] text-[rgba(255,255,255,.40)]">{t.who}</p>
            </div>

            <div className="flex flex-col gap-[2px] p-3">
              {t.programs.map((p, pi) => {
                const href = p.href || "#";
                const isExternal = p.href?.startsWith("http");
                return (
                  <a
                    key={p.name}
                    href={href}
                    {...(isExternal ? { target: "_blank", rel: "noopener" } : {})}
                    tabIndex={open ? 0 : -1}
                    onMouseEnter={() => { onRowEnter(); setShown({ t: ti, p: pi }); }}
                    onMouseLeave={onRowLeave}
                    onFocus={() => { onRowEnter(); setShown({ t: ti, p: pi }); }}
                    onBlur={onRowLeave}
                    data-current={shown.t === ti && shown.p === pi ? "" : undefined}
                    className="mega-row block min-w-0"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="mega-name text-[16px] leading-[150%] tracking-[-0.002em] whitespace-nowrap text-[rgba(255,255,255,.88)]">
                        {p.name}
                      </span>
                      {p.tag && <Tag tag={p.tag} />}
                      {p.time && (
                        <span className="ml-auto pl-4 text-[12px] leading-[150%] whitespace-nowrap text-[rgba(255,255,255,.40)] tabular-nums">
                          {p.time}
                        </span>
                      )}
                    </span>
                    <span className="mega-out text-[12px] leading-[150%] text-[rgba(255,255,255,.56)] [text-wrap:pretty]">
                      <span>{p.outcome}</span>
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        ))}

        <aside className="relative min-h-[360px]">
          <a
            href={preview.href || "#"}
            tabIndex={open ? 0 : -1}
            aria-label={`${preview.preview.name}: view program`}
            className="mega-card group absolute inset-2 block overflow-hidden rounded-[8px] bg-[#141414]"
          >
            {programs.map((p) => (
              <span
                key={p.name + p.ti}
                aria-hidden="true"
                data-active={p.ti === shown.t && p.pi === shown.p ? "" : undefined}
                style={{ "--deep": p.preview.deep }}
                className="mega-layer absolute inset-0"
              >
                <img src={p.preview.image} alt="" loading="lazy" className="size-full object-cover" />
              </span>
            ))}
            <span className="absolute inset-x-0 bottom-0 block p-5">
              <span className="block text-[14px] leading-[150%] font-medium text-white/[.72]">{preview.preview.name}</span>
              <span className="mt-1 block text-[20px] leading-[130%] font-medium tracking-[-0.004em] text-white [text-wrap:balance]">
                {preview.preview.headline}
              </span>
              <span className="mt-4 flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-[12px] leading-[150%] text-white/[.72] tabular-nums">
                  {preview.time && <span>{preview.time}</span>}
                  {preview.tag && (
                    <span className={`inline-flex h-5 items-center rounded-[4px] px-[6px] text-[12px] font-medium ${preview.tag === "Free" ? "bg-[rgba(196,246,74,.14)] text-v4-lime" : "bg-white/[.14] text-white/80"}`}>
                      {preview.tag}
                    </span>
                  )}
                </span>
                <span className="mega-arrow inline-flex h-8 w-12 items-center justify-center rounded-full">
                  <svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </span>
            </span>
          </a>
        </aside>
      </div>
    </div>
  );
}
