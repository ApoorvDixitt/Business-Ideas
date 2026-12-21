import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import PropTypes from "prop-types";
import { Helmet } from "react-helmet-async";
import { SoloContext } from "../components/soloindex/SoloContext";
import { fetchJSON, savePass } from "../components/soloindex/api";
import { AccessDialog, Footer, Header, SkipLink, Toast } from "../components/soloindex/Shell";
import Atlas from "../components/soloindex/Atlas";
import Reader from "../components/soloindex/Reader";
import Guide from "../components/soloindex/Guide";
import Match from "../components/soloindex/Match";
import appCss from "../components/soloindex/css/app.css?inline";
import atlasCss from "../components/soloindex/css/atlas.css?inline";
import readerCss from "../components/soloindex/css/reader.css?inline";
import guideCss from "../components/soloindex/css/guide.css?inline";
import matchCss from "../components/soloindex/css/match.css?inline";

// Solo Index at /soloindex. The screens are in components/soloindex; the data and passes come from the
// CMS backend (/api/soloindex). Routes inside the app are hash routes (#/index, #/idea/18, #/match ...).

const SHORTLIST_KEY = "solo-index:shortlist:v1";
const SITE_TITLE = "Solo Index | 500 AI business playbooks";
const STYLES = [appCss, atlasCss, readerCss, guideCss, matchCss].join("\n");

const readPath = () => {
  const raw = window.location.hash.slice(1) || "/";
  return raw.startsWith("/") ? raw : "/";
};
const cleanPath = (path) => path.split("?")[0].replace(/\/$/, "") || "/";

function readShortlist() {
  try {
    const raw = JSON.parse(localStorage.getItem(SHORTLIST_KEY) || "[]");
    return new Set(Array.isArray(raw) ? raw.map(Number).filter((id) => Number.isInteger(id) && id > 0 && id <= 500) : []);
  } catch {
    return new Set();
  }
}

/** The app's stylesheet, added while the page is open and removed when it closes. */
function useAppStyles() {
  useLayoutEffect(() => {
    const el = document.createElement("style");
    el.setAttribute("data-solo-index", "");
    el.textContent = STYLES;
    document.head.appendChild(el);
    return () => {
      el.remove();
      document.body.classList.remove("sh-modal-open");
    };
  }, []);
}

function Loading() {
  return (
    <div className="wrap sh-loading" role="status">
      <span className="sh-loader" aria-hidden="true"></span>Opening the index…
    </div>
  );
}

function Problem({ missing, onRetry }) {
  return (
    <section className="wrap sh-error">
      <div className="eyebrow">Solo Index</div>
      <h1>{missing ? "Page not found." : "The index couldn’t load."}</h1>
      <p>{missing ? "That page may have moved. Open the index to find a playbook." : "Check your connection and try again."}</p>
      <div className="sh-error-actions">
        {!missing && (
          <button className="button primary" type="button" onClick={onRetry}>
            Try again
          </button>
        )}
        <a className={"button " + (missing ? "primary" : "ghost")} href="#/index">
          The index
        </a>
      </div>
    </section>
  );
}

Problem.propTypes = { missing: PropTypes.bool, onRetry: PropTypes.func };

export default function SoloIndex() {
  useAppStyles();

  const [path, setPath] = useState(readPath);
  const [catalog, setCatalog] = useState(null);
  const [loadFailed, setLoadFailed] = useState(false);
  const [saved, setSaved] = useState(readShortlist);
  const savedRef = useRef(saved);
  const [menuOpen, setMenuOpen] = useState(false);
  const [accessOpen, setAccessOpen] = useState(false);
  const [direct, setDirect] = useState(false);
  // /soloindex?code=XXXX: the code is read on load and stays in the address, so the dialog opens on the lead form every time.
  const [linkCode] = useState(() => {
    try {
      const raw = (new URLSearchParams(window.location.search).get("code") || "").trim().toUpperCase();
      return /^[A-Z0-9][A-Z0-9_-]{2,63}$/.test(raw) ? raw : "";
    } catch {
      return "";
    }
  });
  const [toast, setToast] = useState("");
  const toastTimer = useRef(null);
  const catalogRequest = useRef(0);
  const opener = useRef(null);
  const mainRef = useRef(null);
  const firstRoute = useRef(true);

  const clean = cleanPath(path);
  const unlocked = Boolean(catalog?.unlocked);

  // ── routing (hash) ──
  useEffect(() => {
    const onHash = () => setPath(readPath());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const replaceHash = useCallback((hash) => {
    window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search + hash);
    setPath(readPath());
  }, []);
  const navigate = useCallback((to) => {
    const next = String(to).replace(/^#/, "");
    if (!next.startsWith("/")) return;
    if (readPath() === next) {
      setMenuOpen(false);
      return;
    }
    window.location.hash = next;
  }, []);

  // ── title and toast ──
  const setTitle = useCallback((text) => {
    const label = String(text || "");
    document.title = !label ? SITE_TITLE : label.includes("Solo Index") ? label : label + " | Solo Index";
  }, []);
  const notify = useCallback((message) => {
    clearTimeout(toastTimer.current);
    setToast(String(message));
    toastTimer.current = setTimeout(() => setToast(""), 3300);
  }, []);
  useEffect(() => () => clearTimeout(toastTimer.current), []);

  // ── catalog ──
  const loadCatalog = useCallback(async () => {
    const version = ++catalogRequest.current;
    const { ok, data } = await fetchJSON("/api/catalog");
    if (!ok || !Array.isArray(data.items) || !data.items.length) throw new Error("Catalog unavailable");
    if (version === catalogRequest.current) setCatalog(data);
    return data;
  }, []);
  const startLoad = useCallback(() => {
    setLoadFailed(false);
    loadCatalog().catch(() => setLoadFailed(true));
  }, [loadCatalog]);
  useEffect(() => {
    startLoad();
  }, [startLoad]);

  // ── shortlist ──
  const toggleSave = useCallback(
    (value) => {
      const id = Number(value);
      if (!Number.isInteger(id) || id < 1 || id > 500) return false;
      const next = new Set(savedRef.current);
      const on = !next.has(id);
      if (on) next.add(id);
      else next.delete(id);
      savedRef.current = next;
      setSaved(next);
      try {
        localStorage.setItem(SHORTLIST_KEY, JSON.stringify([...next]));
      } catch {
        notify("Your shortlist is available for this visit. Browser storage is unavailable.");
      }
      return on;
    },
    [notify],
  );
  useEffect(() => {
    const onStorage = (event) => {
      if (event.key !== SHORTLIST_KEY && event.key !== null) return;
      const next = readShortlist();
      savedRef.current = next;
      setSaved(next);
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // ── access dialog ──
  const openAccess = useCallback(
    (directEntry = false) => {
      if (unlocked && directEntry !== true) {
        notify("Your full workshop access is active.");
        return;
      }
      opener.current = document.activeElement;
      setDirect(directEntry === true);
      setMenuOpen(false);
      setAccessOpen(true);
    },
    [unlocked, notify],
  );
  useEffect(() => {
    document.body.classList.toggle("sh-modal-open", accessOpen);
  }, [accessOpen]);
  // A code in the link opens the access dialog and sends the code, as if it had been typed.
  const linkHandled = useRef(false);
  useEffect(() => {
    if (!linkCode || !catalog || linkHandled.current) return;
    linkHandled.current = true;
    if (!catalog.unlocked) openAccess(false);
  }, [linkCode, catalog, openAccess]);
  // /#/access opens the dialog over the landing page.
  useEffect(() => {
    if (clean === "/access" && catalog) openAccess(true);
  }, [clean, catalog, openAccess]);
  const onDialogClose = useCallback(() => {
    setAccessOpen(false);
    if (cleanPath(readPath()) === "/access") {
      replaceHash("#/");
      return;
    }
    const el = opener.current;
    if (el instanceof HTMLElement && el.isConnected && !el.hidden) el.focus({ preventScroll: true });
  }, [replaceHash]);
  const onRedeem = useCallback(
    async (code, extra = {}) => {
      try {
        const answer = await fetchJSON("/api/redeem", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code, ...extra }),
        });
        if (answer.data && answer.data.leadRequired === true) return { ok: false, leadRequired: true };
        if (!answer.ok || answer.data.ok !== true) {
          const fallback =
            answer.status === 429
              ? "Several attempts were made. Wait a moment and try again."
              : "That access pass was not recognized. Check the pass from your purchase.";
          return { ok: false, invalid: true, message: typeof answer.data.error === "string" ? answer.data.error : fallback };
        }
        savePass(answer.data.pass);
        const next = await loadCatalog();
        if (!next.unlocked) return { ok: true, message: "The pass was accepted. Reload this page to open the full index." };
        if (cleanPath(readPath()) === "/access") replaceHash("#/index");
        setAccessOpen(false);
        notify("Full access is active. All 500 playbooks are open.");
        return { ok: true };
      } catch {
        return { ok: false, message: "Couldn’t verify access. Check your connection, then try again." };
      }
    },
    [loadCatalog, notify, replaceHash],
  );
  const onSample = useCallback(
    (id) => {
      navigate("/idea/" + id);
      setAccessOpen(false);
    },
    [navigate],
  );

  // A new screen: close the menu and dialog, scroll to the top and move focus to the content.
  useEffect(() => {
    setMenuOpen(false);
    if (clean !== "/access") setAccessOpen(false);
    if (firstRoute.current) {
      firstRoute.current = false;
      return;
    }
    mainRef.current?.focus({ preventScroll: true });
    window.scrollTo({ left: 0, top: 0, behavior: "instant" });
  }, [clean]);

  const context = useMemo(
    () => ({
      catalog,
      isSaved: (id) => saved.has(Number(id)),
      toggleSave,
      savedCount: saved.size,
      navigate,
      openAccess,
      notify,
      setTitle,
      refreshCatalog: loadCatalog,
    }),
    [catalog, saved, toggleSave, navigate, openAccess, notify, setTitle, loadCatalog],
  );

  // ── which screen ──
  let screen = null;
  let missing = false;
  if (catalog) {
    const idea = clean.match(/^\/idea\/(\d+)$/);
    const ideaId = idea ? Number(idea[1]) : 0;
    if (clean === "/" || clean === "/access") screen = <Atlas key="/" route="/" />;
    else if (clean === "/index" || clean === "/saved") screen = <Atlas key={clean} route={clean} />;
    else if (clean === "/match") screen = <Match key="match" />;
    else if (clean === "/guide") screen = <Guide key="guide" />;
    else if (ideaId && catalog.items.some((entry) => Number(entry.id) === ideaId)) screen = <Reader key={"idea-" + ideaId} id={ideaId} />;
    else missing = true;
  }
  useEffect(() => {
    if (missing) setTitle("Page not found.");
    else if (loadFailed) setTitle("The index couldn’t load.");
    else if (clean === "/access" && catalog) setTitle("Workshop access");
  }, [missing, loadFailed, clean, catalog, setTitle]);

  return (
    <SoloContext.Provider value={context}>
      <Helmet>
        <title>Solo Index by Outskill | 500 AI business playbooks</title>
        <meta name="description" content="Explore Outskill's 500 researched AI business playbooks for solo founders. Find a focused market, test it with $1,000 and run the next step." />
        <meta property="og:title" content="Solo Index by Outskill | 500 AI business playbooks" />
        <meta property="og:description" content="Find a focused business, test it with $1,000 and use AI to run the next step." />
        <meta property="og:image" content="https://www.outskill.com/soloindex/solo-index-cover.png" />
        <meta property="og:url" content="https://www.outskill.com/soloindex" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href="https://www.outskill.com/soloindex" />
        <link rel="icon" href="/soloindex/favicon.svg" type="image/svg+xml" />
      </Helmet>

      <SkipLink
        onSkip={() => {
          mainRef.current?.focus();
          mainRef.current?.scrollIntoView();
        }}
      />
      <Header path={clean} unlocked={unlocked} savedCount={saved.size} menuOpen={menuOpen} setMenuOpen={setMenuOpen} openAccess={openAccess} />
      <main id="main-content" tabIndex={-1} ref={mainRef}>
        <div className="sh-route">
          {loadFailed ? <Problem missing={false} onRetry={startLoad} /> : !catalog ? <Loading /> : missing ? <Problem missing /> : screen}
        </div>
      </main>
      <Footer unlocked={unlocked} openAccess={openAccess} />
      <AccessDialog
        open={accessOpen}
        catalog={catalog}
        directEntryUnlocked={direct && unlocked}
        autoCode={unlocked ? "" : linkCode}
        onClose={onDialogClose}
        onRedeem={onRedeem}
        onSample={onSample}
      />
      <Toast message={toast} />
    </SoloContext.Provider>
  );
}
