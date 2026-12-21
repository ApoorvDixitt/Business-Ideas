import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { nav, tracks } from "../../../../content/v4/nav";
import { playStageTick } from "../../../../lib/v4/sound";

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

MobileMenu.propTypes = {
  id: PropTypes.string.isRequired,
  open: PropTypes.bool.isRequired,
  top: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
};

export function MobileMenu({ id, open, top }) {
  const [trackId, setTrackId] = useState("gen");
  const tabRefs = useRef({});
  const track = tracks.find((t) => t.id === trackId) ?? tracks[0];
  const trackIndex = tracks.findIndex((t) => t.id === trackId);

  useEffect(() => {
    if (open) tabRefs.current[trackId]?.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const onTabKey = (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const ids = tracks.map((t) => t.id);
    const idx = ids.indexOf(trackId);
    const next = ids[(idx + (e.key === "ArrowRight" ? 1 : ids.length - 1)) % ids.length];
    setTrackId(next);
    tabRefs.current[next]?.focus();
  };

  const switchTrack = (id) => {
    if (id !== trackId) playStageTick();
    setTrackId(id);
  };

  return (
    <div
      id={id}
      role="region"
      aria-label={nav.explore.label}
      aria-hidden={!open}
      className={`v4-glass-bar fixed inset-x-0 bottom-0 z-40 overflow-y-auto overscroll-contain border-t border-white/[.08] bg-[rgba(14,14,14,.76)] pb-[calc(96px+env(safe-area-inset-bottom,0px))] text-[#f4f6f8] font-fira-sans backdrop-blur-[28px] backdrop-saturate-[1.6] ${
        open
          ? "visible translate-y-0 opacity-100 [transition:opacity_200ms_var(--v4-ease-out),transform_260ms_var(--v4-ease-out),visibility_0s]"
          : "invisible translate-y-[-8px] opacity-0 [transition:opacity_160ms_ease-out,transform_200ms_ease-out,visibility_0s_linear_200ms]"
      }`}
      style={{ top }}
      onClick={(e) => {
        const a = e.target.closest("a");
        if (a && !a.getAttribute("href")) e.preventDefault();
      }}
    >
      <div className="px-6">
        {/* 3-tab track switcher */}
        <div
          role="tablist"
          aria-label={nav.menu.trackGroupLabel}
          onKeyDown={onTabKey}
          className="relative mt-5 grid grid-cols-2 rounded-[12px] bg-white/[.05] p-1 shadow-[inset_0_0_0_1px_rgba(255,255,255,.06)]"
        >
          {/* Gliding indicator */}
          <span
            aria-hidden="true"
            className="absolute top-1 left-1 z-[1] h-10 rounded-[8px] bg-white/[.12] shadow-[inset_0_0_0_1px_rgba(255,255,255,.08)] [transition:transform_320ms_var(--v4-ease-out)]"
            style={{
              width: "calc((100% - 8px) / 2)",
              transform: `translateX(${trackIndex * 100}%)`,
            }}
          />
          {tracks.map((t) => {
            const selected = t.id === trackId;
            return (
              <button
                key={t.id}
                ref={(el) => { tabRefs.current[t.id] = el; }}
                type="button"
                role="tab"
                id={`${id}-tab-${t.id}`}
                aria-selected={selected}
                aria-controls={`${id}-list`}
                tabIndex={open && selected ? 0 : -1}
                onClick={() => switchTrack(t.id)}
                className={`relative z-[2] h-10 cursor-pointer px-2 text-[13px] leading-[120%] font-medium text-balance [transition:color_220ms_ease] ${
                  selected ? "text-white" : "text-[rgba(255,255,255,.40)]"
                }`}
              >
                {t.title}
              </button>
            );
          })}
        </div>

        {/* Track programs */}
        <div
          key={track.id}
          id={`${id}-list`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${track.id}`}
          style={{ animation: "trackIn 160ms ease-out 80ms both" }}
        >
          <p className="pt-5 text-[12px] leading-[150%] text-[rgba(255,255,255,.40)]">{track.who}</p>
          <div className="flex flex-col pt-1">
            {track.programs.map((p, i) => {
              const href = p.href || "#";
              const isExternal = p.href?.startsWith("http");
              return (
                <a
                  key={p.name}
                  href={href}
                  {...(isExternal ? { target: "_blank", rel: "noopener" } : {})}
                  tabIndex={open ? 0 : -1}
                  className={`group relative -mx-3 grid grid-cols-[minmax(0,1fr)_16px] items-center gap-x-4 rounded-[8px] px-3 py-4 [transition:background-color_150ms_ease] active:bg-white/[.06] ${
                    i > 0
                      ? "before:absolute before:inset-x-3 before:top-0 before:h-px before:bg-white/[.08] active:before:opacity-0"
                      : ""
                  }`}
                >
                  <span className="col-start-1 flex min-w-0 flex-wrap items-center gap-2">
                    <span className="text-[16px] leading-[150%] font-medium text-white">{p.name}</span>
                    {p.tag && <Tag tag={p.tag} />}
                    {p.time && (
                      <span className="ml-auto text-[12px] leading-[150%] whitespace-nowrap text-[rgba(255,255,255,.40)] tabular-nums">
                        {p.time}
                      </span>
                    )}
                  </span>
                  <span className="col-start-1 mt-1 text-[14px] leading-[145%] text-[rgba(255,255,255,.56)]">
                    {p.outcome}
                  </span>
                  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="col-start-2 row-span-2 size-4 justify-self-end text-[rgba(255,255,255,.40)]">
                    <path d="M6 3.5L10.5 8 6 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              );
            })}
          </div>
        </div>

        <div aria-hidden="true" className="mt-4 h-px bg-white/10" />

        {/* Main nav links */}
        <nav aria-label="Main" className="-mx-3 pt-2">
          {nav.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              tabIndex={open ? 0 : -1}
              className="flex h-12 items-center rounded-[8px] px-3 text-[16px] leading-[150%] font-medium [transition:background-color_150ms_ease] active:bg-white/[.07]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="pt-4">
          <a
            href={nav.login.href}
            tabIndex={open ? 0 : -1}
            data-sound-press
            data-sound-release
            className="flex h-12 w-full items-center justify-center rounded-[8px] border border-white/50 text-[16px] leading-[120%] font-medium [transition:transform_160ms_var(--v4-ease-out),background-color_150ms_ease] active:scale-[.98] active:bg-white/10"
          >
            {nav.login.label}
          </a>
        </div>
      </div>
    </div>
  );
}
