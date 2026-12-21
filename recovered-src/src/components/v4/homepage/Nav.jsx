import { useCallback, useEffect, useRef, useState } from "react";
import { Container } from "./shared/Container";
import { nav } from "../../../content/v4/nav";
import { useReducedMotion } from "../../../hooks/useReducedMotion";
import { useIsMobile } from "../../../hooks/useIsMobile";
import { bindUiSounds } from "../../../lib/v4/sound";
import { setMenuOpen } from "../../../hooks/useMenuOpen";
import { MegaMenu } from "./nav/MegaMenu";
import { MobileMenu } from "./nav/MobileMenu";

const MENU_ID = "v4-explore-courses-menu";

export function Nav({ forceDark = false }) {
  const [open, setOpen] = useState(false);
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const triggerRef = useRef(null);
  const headerRef = useRef(null);
  const [sheetTop, setSheetTop] = useState(68);

  useEffect(() => bindUiSounds(), []);

  // Let the mobile hero know when the menu is open so it can pause autoplay.
  useEffect(() => { setMenuOpen(open); }, [open]);

  const close = useCallback((returnFocus) => {
    setOpen(false);
    if (returnFocus) triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && close(true);
    const onRoute = () => close(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("hashchange", onRoute);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("hashchange", onRoute);
    };
  }, [open, close]);

  // Mobile sheet: lock page scroll and measure nav bottom edge on open
  useEffect(() => {
    if (!open || !isMobile) return;
    setSheetTop(
      Math.max(0, headerRef.current?.getBoundingClientRect().bottom ?? 68),
    );
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = prev;
    };
  }, [open, isMobile]);

  return (
    <>
      {/* Veil — desktop only */}
      <div
        aria-hidden="true"
        onClick={() => close(false)}
        className={`v4-glass-veil fixed inset-0 z-40 mobile:hidden bg-[rgba(0,0,0,.42)] backdrop-blur-[24px] backdrop-saturate-[130%] [transition:opacity_180ms_var(--v4-ease-out)] ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <header
        ref={headerRef}
        className="absolute inset-x-0 top-0 z-50 font-fira-sans"
      >
        <div
          aria-hidden="true"
          className={`v4-glass-bar absolute inset-0 border-b border-white/10 bg-[rgba(16,20,30,.7)] [transition:opacity_180ms_var(--v4-ease-out)] ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />

        <Container className="relative flex h-[68px] mobile:h-16 items-center">
          <a
            href="/"
            aria-label="Outskill"
            className="transition-opacity duration-200 hover-fine:hover:opacity-80"
          >
            {/* Desktop logo */}
            <img
              src="/images/v4/homepage/nav/logo.svg"
              alt="Outskill"
              width={94}
              height={19}
              className={`block h-[19px] w-[94px] mobile:hidden${forceDark ? " invert" : ""}`}
            />
            {/* Mobile logo */}
            <img
              src="/images/v4/homepage/nav/logo-mobile.svg"
              alt="Outskill"
              width={69}
              height={20}
              className={`hidden h-5 w-[68.6px] mobile:block${forceDark ? " invert" : ""}`}
            />
          </a>

          {/* Desktop nav links */}
          <nav
            aria-label="Main"
            className="absolute left-1/2 flex mobile:hidden -translate-x-1/2 items-center gap-6"
          >
            {nav.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                data-sound-hover="tick"
                className={`relative py-1 text-[14px] leading-none whitespace-nowrap transition-colors duration-200 after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:transition-all after:duration-300 after:ease-out ${
                  forceDark
                    ? "text-black/50 after:bg-black hover-fine:hover:text-black hover-fine:hover:after:w-full"
                    : "text-white/60 after:bg-white hover-fine:hover:text-white hover-fine:hover:after:w-full"
                }`}
                style={{ fontFeatureSettings: '"ss04" 1, "dlig" 1' }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="relative ml-auto flex h-full items-center gap-[10px]">
            {/* Desktop Log in */}
            <a
              href={nav.login.href}
              data-sound-press
              data-sound-release
              className={`flex h-10 items-center justify-center rounded-[8px] px-5 text-[14px] mobile:hidden leading-none font-medium whitespace-nowrap transition-colors duration-200 ${
                  forceDark ? "text-black hover-fine:hover:bg-black/5" : "text-white hover-fine:hover:bg-white/10"
                }`}
            >
              {nav.login.label}
            </a>

            {isMobile ? (
              /* Mobile hamburger → cross */
              <button
                ref={triggerRef}
                type="button"
                aria-expanded={open}
                aria-controls={MENU_ID}
                aria-label={open ? nav.menu.closeLabel : nav.menu.openLabel}
                onClick={() => setOpen((o) => !o)}
                // The menu's snap: a touch higher opening, lower closing.
                data-sound-press={open ? "stepPrev" : "stepNext"}
                className="-mr-3 flex size-11 cursor-pointer items-center justify-center rounded-[8px] [transition:transform_160ms_var(--v4-ease-out)] active:scale-[.94]"
              >
                <span
                  aria-hidden="true"
                  className="relative block h-[13.5px] w-5"
                >
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className={`absolute left-0 h-[1.5px] w-full rounded-[1px] ${forceDark ? "bg-black" : "bg-white"}`}
                      style={{
                        top: i * 6,
                        transform: open
                          ? i === 0
                            ? "translateY(6px) rotate(45deg)"
                            : i === 2
                              ? "translateY(-6px) rotate(-45deg)"
                              : "none"
                          : "none",
                        opacity: open && i === 1 ? 0 : 1,
                        transition: reducedMotion
                          ? "none"
                          : "transform 240ms var(--v4-ease-out), opacity 160ms ease",
                      }}
                    />
                  ))}
                </span>
              </button>
            ) : (
              /* Desktop Explore Courses button */
              <button
                ref={triggerRef}
                type="button"
                aria-expanded={open}
                aria-controls={MENU_ID}
                // The menu's snap: a touch higher opening, lower closing.
                data-sound-press={open ? "stepPrev" : "stepNext"}
                onClick={() => setOpen((o) => !o)}
                className={`flex h-10 cursor-pointer items-center justify-center gap-[6px] rounded-[8px] border px-5 text-[14px] leading-none font-medium whitespace-nowrap backdrop-blur-[24px] [transition:transform_160ms_var(--v4-ease-out),background-color_150ms_ease,border-color_150ms_ease] active:scale-[.97] ${
                  forceDark
                    ? open
                      ? "text-black border-black/20 bg-black/8"
                      : "text-black border-black/30 hover-fine:hover:border-black hover-fine:hover:bg-black/5"
                    : open
                      ? "text-white border-white/25 bg-white/10"
                      : "text-white border-white/50 hover-fine:hover:border-white hover-fine:hover:bg-white/10"
                }`}
              >
                {nav.explore.label}
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className={`size-3 [transition:transform_200ms_var(--v4-ease-out)] ${open ? "rotate-180" : ""}`}
                >
                  <path
                    d="M4 6l4 4 4-4"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            )}

            {!isMobile && (
              <MegaMenu
                id={MENU_ID}
                open={open}
              />
            )}
          </div>
        </Container>
      </header>

      {isMobile && (
        <MobileMenu
          id={MENU_ID}
          open={open}
          top={sheetTop}
        />
      )}
    </>
  );
}
