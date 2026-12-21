import { useEffect, useMemo, useRef, useState } from "react";
import PropTypes from "prop-types";
import { Icon, asset, num, pad } from "./common.jsx";
import { useSolo } from "./SoloContext.js";

const PROFILES = ["Student", "Working professional", "Freelancer", "Founder"];
const SAMPLE_IDS = [18, 59, 69];
const PAGE_SIZE = 9;
const LOOKS = {
  "Mind & body": ["var(--atlas-tile)", "wave"],
  Learning: ["var(--atlas-tile)", "steps"],
  "Everyday life": ["var(--atlas-tile)", "orbit"],
  "Creator tools": ["var(--atlas-tile)", "frames"],
  Commerce: ["var(--atlas-tile)", "bars"],
  "Professional services": ["var(--atlas-tile)", "mesh"],
  "Business operations": ["var(--atlas-tile)", "steps"],
  "Local business": ["var(--atlas-tile)", "frames"],
  "Software & data": ["var(--atlas-tile)", "mesh"],
  "Home & property": ["var(--atlas-tile)", "orbit"],
};
const INSIDE_ICONS = { samples: "book", evidence: "compass", budget: "calculator", agents: "layers" };
const SAMPLE_VISUALS = {
  18: { src: "sample-ad.webp", alt: "A studio camera frames an amber dropper bottle under directional light." },
  59: { src: "sample-invoice.webp", alt: "A hand highlights a line on a printed invoice beside a calculator and a coffee cup." },
  69: { src: "sample-interview.webp", alt: "A speaker in headphones leans toward a microphone in blue and magenta light." },
};
const INSIDE = [
  ["evidence", "Find a buyer", "Study the customer, comparable products and a sourced market estimate with the assumptions exposed."],
  ["budget", "Spend the first $1,000", "Get an itemized budget, a paid-pilot test and an ad concept with creative, targeting and a stopping rule."],
  ["agents", "Operate it solo", "Use product, growth and customer-success agents with defined inputs, outputs and decisions you approve."],
];

// ───────── filter state, remembered per tab (same keys as before) ─────────

const blank = () => ({ q: "", sector: "", profile: "", access: "", page: 1 });
const memory = {};

function getState(key) {
  if (!memory[key]) {
    let saved;
    try {
      saved = JSON.parse(sessionStorage.getItem("solo-atlas-v1-" + key));
    } catch {
      /* no saved state */
    }
    const base = blank();
    for (const field of ["q", "sector", "profile", "access"]) {
      if (typeof saved?.[field] === "string") base[field] = saved[field];
    }
    if (Number.isSafeInteger(saved?.page) && saved.page > 0) base.page = saved.page;
    memory[key] = base;
  }
  return memory[key];
}

function remember(key, state) {
  memory[key] = state;
  try {
    sessionStorage.setItem("solo-atlas-v1-" + key, JSON.stringify(state));
  } catch {
    /* storage blocked */
  }
}

function norm(s) {
  return String(s ?? "")
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

const itemLink = (id) => "#/idea/" + Number(id);
const isSample = (item) => Boolean(item.sample || SAMPLE_IDS.includes(Number(item.id)));
const formatId = (id) => String(pad(id)).padStart(3, "0");
const sampleLabel = (id) => ({ 18: "Build for creators", 59: "Build for freelancers", 69: "Build for learners" })[Number(id)] || "Open playbook";

// ───────── artwork ─────────

/** Ink artwork drawn as paths, so its texture stays crisp at any screen size. */
function Glyph({ which }) {
  const paths = [];
  if (which === "frames") {
    for (let i = 0; i < 8; i++) paths.push(<path key={i} d={`M${9 + i * 1.65} ${14 + i * 2.1} l29 -7 9 27 -29 7z`} />);
  } else if (which === "steps") {
    for (let i = 0; i < 10; i++) {
      paths.push(<path key={i} d={`M7 ${49 - i * 2.7} h${9 + i * 1.4} v-${9 + i * 1.3} h${10 + i * 0.3} v-${6 + i * 0.7} h11`} />);
    }
  } else if (which === "bars") {
    let x = 6;
    [1, 2, 1, 4, 2, 3, 1, 2, 3, 1, 2, 3].forEach((w, i) => {
      paths.push(<path key={i} d={`M${x} 12v38`} strokeWidth={w} />);
      x += w + 2;
    });
  } else if (which === "wave") {
    for (let i = 0; i < 9; i++) {
      paths.push(<path key={i} d={`M4 ${15 + i * 3.5} Q18 ${1 + i * 3.5} 31 ${21 + i * 3.5} T60 ${22 + i * 3.5}`} />);
    }
  } else if (which === "mesh") {
    for (let i = 0; i < 10; i++) {
      paths.push(<path key={i} d={`M8 ${12 + i * 4.3} L${11 + i * 4.7} 9 M${12 + i * 4.6} 53 L55 ${10 + i * 4.4}`} />);
    }
  } else {
    for (let i = 0; i < 8; i++) {
      paths.push(<ellipse key={i} cx="32" cy="32" rx={9 + i * 2.4} ry="22" transform={`rotate(${i * 10 - 31} 32 32)`} />);
    }
  }
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round">
      {paths}
    </svg>
  );
}
Glyph.propTypes = { which: PropTypes.string.isRequired };

function EditionArtwork() {
  return (
    <figure className="atlas-edition" role="img" aria-label="The Solo Index field guide on Outskill’s gold studio backdrop.">
      <img className="atlas-edition-light" src={asset("outskill-workflow.webp")} width="1024" height="1024" alt="" {...{ fetchpriority: "high" }} decoding="async" />
      <div className="atlas-edition-cover" aria-hidden="true">
        <img src={asset("outskill-logo.svg")} width="94" height="19" alt="" />
        <span className="atlas-edition-name">
          Solo
          <br />
          Index
        </span>
        <span className="atlas-edition-ink"></span>
      </div>
    </figure>
  );
}

// ───────── shortlist bookmark ─────────

const itemShape = PropTypes.shape({
  id: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
  title: PropTypes.string,
  sector: PropTypes.string,
  pitch: PropTypes.string,
  sample: PropTypes.bool,
  profiles: PropTypes.arrayOf(PropTypes.string),
});

function Bookmark({ item }) {
  const { catalog, isSaved, toggleSave, notify } = useSolo();
  const id = Number(item.id);
  const on = isSaved(id);

  const onClick = (event) => {
    event.preventDefault();
    if (!catalog.items.find((x) => Number(x.id) === id)) return;
    const holder = event.currentTarget.closest(".atlas-land, .atlas-browse");
    const nowSaved = toggleSave(id);
    notify(nowSaved ? "Saved to your shortlist" : "Removed from your shortlist");
    // Keep keyboard focus on the bookmark that was just used (if it is still on screen).
    requestAnimationFrame(() => holder?.querySelector(`[data-save="${id}"]`)?.focus({ preventScroll: true }));
  };

  return (
    <button
      type="button"
      className={"atlas-bookmark" + (on ? " is-on" : "")}
      data-save={id}
      aria-pressed={on}
      aria-label={on ? "Remove " + item.title + " from shortlist" : "Save " + item.title + " to shortlist"}
      title={on ? "Remove from shortlist" : "Save to shortlist"}
      onClick={onClick}
    >
      <Icon name={on ? "check" : "bookmark"} size={19} />
    </button>
  );
}
Bookmark.propTypes = { item: itemShape.isRequired };

// ───────── landing ─────────

function SampleCard({ item }) {
  const id = Number(item.id);
  const visual = SAMPLE_VISUALS[id];
  return (
    <article className="atlas-sample">
      {visual && (
        <div className={"atlas-sample-image atlas-sample-image-" + id}>
          <img src={asset(visual.src)} alt={visual.alt} width="880" height="440" loading="lazy" decoding="async" />
        </div>
      )}
      <div className="atlas-sample-body">
        <div className="atlas-sample-top">
          <span className="atlas-sample-id">PLAYBOOK {formatId(item.id)}</span>
          <Bookmark item={item} />
        </div>
        <p className="atlas-audience">{sampleLabel(item.id)}</p>
        <h3>
          <a className="atlas-full-link" href={itemLink(item.id)}>
            {item.title}
          </a>
        </h3>
        <p className="atlas-pitch">{item.pitch}</p>
        <span className="atlas-card-foot">
          <Icon name="book" size={16} /> Read full sample
        </span>
      </div>
    </article>
  );
}
SampleCard.propTypes = { item: itemShape.isRequired };

function AccessPanel() {
  const { catalog, openAccess } = useSolo();
  const open = catalog.unlocked || catalog.owner;
  return (
    <section className="atlas-access">
      <div>
        <p className="atlas-kicker">{open ? "YOUR WORKSHOP LIBRARY" : "THE COMPLETE FIELD GUIDE"}</p>
        <h2>{open ? "Your full index is open." : "The complete Solo Index."}</h2>
        <p>
          {open
            ? "All 500 playbooks are ready to explore. Your shortlist keeps the ones you want to build."
            : "Get the full collection of 500 playbooks, including every launch plan, ad test and agent workflow."}
        </p>
      </div>
      <div className="atlas-access-action">
        {open ? (
          <a className="button lime" href="#/index">
            Open directory
          </a>
        ) : (
          <>
            <div className="atlas-price">
              <strong>$100</strong>
              <span>Workshop price</span>
            </div>
            <button className="button lime" type="button" data-atlas-access onClick={() => openAccess()}>
              Get access
            </button>
          </>
        )}
      </div>
    </section>
  );
}

function Landing() {
  const { catalog, setTitle } = useSolo();
  useEffect(() => {
    setTitle("Solo Index | 500 AI business playbooks");
  }, [setTitle]);

  const items = catalog.items || [];
  const samples = SAMPLE_IDS.map((id) => items.find((item) => Number(item.id) === id)).filter(Boolean);
  const sectors = new Set(items.map((i) => i.sector)).size;
  const sourceCount = Number(catalog.sourceCount);
  const sources = sourceCount > 0 ? num(sourceCount) + " source links" : "Linked sources";

  return (
    <div className="atlas-land wrap">
      <section className="atlas-hero">
        <div className="atlas-hero-copy">
          <p className="atlas-kicker">
            <span className="atlas-line"></span>OUTSKILL WORKSHOP
          </p>
          <h1>
            One founder.
            <br />
            <em>500</em> playbooks.
          </h1>
          <p className="atlas-lede">
            Match your skills, time and budget to 10 AI businesses you can test with $1,000. Each playbook gives you a buyer, a build plan, a first ad and the numbers behind a path to scale.
          </p>
          <div className="atlas-actions">
            <a href="#/match" className="button primary atlas-match-cta">
              <Icon name="compass" size={18} /> Find my 10
            </a>
            <a href="#/index" className="atlas-text-link">
              Explore the index
            </a>
          </div>
        </div>
        <EditionArtwork />
      </section>

      <div className="atlas-facts">
        <div>
          <b>{num(items.length)}</b>
          <span>Business playbooks</span>
        </div>
        <div>
          <b>{num(sectors)}</b>
          <span>Market sectors</span>
        </div>
        <div>
          <b>$1,000</b>
          <span>Launch budget per idea</span>
        </div>
        <div>
          <b>{sources}</b>
          <span>Research you can inspect</span>
        </div>
      </div>

      <section className="atlas-samples">
        <div className="atlas-section-title">
          <div>
            <p className="atlas-kicker">OPEN SAMPLES</p>
            <h2>{catalog.unlocked || catalog.owner ? "Three places to start." : "Read before you buy."}</h2>
          </div>
          <a className="atlas-text-link" href="#/index">
            Browse all playbooks <Icon name="grid" size={17} />
          </a>
        </div>
        <div className="atlas-sample-grid">
          {samples.map((item) => (
            <SampleCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section className="atlas-inside">
        <div>
          <p className="atlas-kicker">INSIDE EACH PLAYBOOK</p>
          <h2>From idea to first customer.</h2>
        </div>
        <div className="atlas-inside-grid">
          {INSIDE.map(([k, title, text]) => (
            <div key={k}>
              <span className="atlas-inside-icon">
                <Icon name={INSIDE_ICONS[k]} size={21} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
        <a className="atlas-text-link atlas-guide-link" href="#/guide">
          <Icon name="compass" size={17} /> Open the founder field guide
        </a>
      </section>

      <AccessPanel />
    </div>
  );
}

// ───────── directory (index and shortlist) ─────────

function EntryCard({ item }) {
  const { catalog } = useSolo();
  const [color, shape] = LOOKS[item.sector] || ["var(--atlas-tile)", "orbit"];
  const open = catalog.unlocked || catalog.owner || isSample(item);
  const access = isSample(item) ? "Open sample" : open ? "Included" : "Full edition";
  return (
    <article className="atlas-entry" style={{ "--ac": color }}>
      <div className="atlas-entry-top">
        <span className="atlas-entry-art">
          <Glyph which={shape} />
        </span>
        <div>
          <span className="atlas-id">PLAYBOOK {formatId(item.id)}</span>
          <p>{item.sector}</p>
        </div>
        <Bookmark item={item} />
      </div>
      <h3>
        <a className="atlas-full-link" href={itemLink(item.id)}>
          {item.title}
        </a>
      </h3>
      <p className="atlas-pitch">{item.pitch}</p>
      <div className="atlas-entry-foot">
        <span className={isSample(item) ? "atlas-open" : ""}>
          <Icon name={open ? "book" : "lock"} size={15} />
          {access}
        </span>
        <span>{item.profiles?.[0] || ""}</span>
      </div>
    </article>
  );
}
EntryCard.propTypes = { item: itemShape.isRequired };

function Directory({ saved }) {
  const { catalog, isSaved, savedCount, setTitle } = useSolo();
  const key = saved ? "saved" : "index";
  const items = useMemo(() => catalog.items || [], [catalog.items]);
  const sectors = useMemo(() => [...new Set(items.map((x) => x.sector))].filter(Boolean).sort(), [items]);

  const [state, setState] = useState(() => {
    const s = { ...getState(key) };
    if (!sectors.includes(s.sector)) s.sector = "";
    if (!PROFILES.includes(s.profile)) s.profile = "";
    if (!["", "sample"].includes(s.access)) s.access = "";
    return s;
  });
  const queryRef = useRef(null);
  const toolsRef = useRef(null);
  const scrollOnPage = useRef(false);

  useEffect(() => {
    setTitle(saved ? "Your shortlist" : "The directory");
  }, [saved, setTitle]);

  const open = catalog.unlocked || catalog.owner;

  // The shortlist count is read so the shortlist view re-filters the moment a playbook is saved or removed.
  const { all, filtered } = useMemo(() => {
    const everything = items.filter((i) => !saved || isSaved(Number(i.id)));
    const tokens = norm(state.q).trim().split(/\s+/).filter(Boolean);
    const matches = everything.filter((i) => {
      if (state.sector && i.sector !== state.sector) return false;
      if (state.profile && !(i.profiles || []).includes(state.profile)) return false;
      if (state.access === "sample" && !isSample(i)) return false;
      const hay = norm(
        [i.id, formatId(i.id), i.title, i.sector, i.pitch, i.buyer, ...(i.match?.topics || []).map((t) => t.replaceAll("-", " ")), ...(i.profiles || [])].join(" "),
      );
      return tokens.every((t) => hay.includes(t));
    });
    matches.sort((a, b) => {
      const af = isSample(a);
      const bf = isSample(b);
      if (af !== bf && !open) return af ? -1 : 1;
      return Number(a.id) - Number(b.id);
    });
    return { all: everything, filtered: matches };
    // savedCount is not used inside, but a change in it means isSaved() answers changed
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items, saved, state.q, state.sector, state.profile, state.access, open, savedCount]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const page = Math.min(Math.max(1, state.page), pages);
  const offset = (page - 1) * PAGE_SIZE;
  const shown = filtered.slice(offset, offset + PAGE_SIZE);
  const hasFilters = Boolean(state.q || state.sector || state.profile || state.access);

  useEffect(() => {
    remember(key, { ...state, page });
  }, [key, state, page]);

  useEffect(() => {
    if (scrollOnPage.current) {
      scrollOnPage.current = false;
      toolsRef.current?.scrollIntoView({ block: "start" });
    }
  }, [page]);

  const update = (patch) => setState((s) => ({ ...s, page: 1, ...patch }));
  const goToPage = (n) => {
    scrollOnPage.current = true;
    setState((s) => ({ ...s, page: n }));
  };
  const reset = () => {
    setState(blank());
    queryRef.current?.focus({ preventScroll: true });
  };

  const count = filtered.length
    ? (filtered.length === 1 ? "1 playbook" : num(filtered.length) + " playbooks") +
      (pages > 1 ? " · Showing " + num(offset + 1) + "–" + num(offset + shown.length) : "")
    : "0 playbooks";

  return (
    <div className="atlas-browse wrap">
      <div className="atlas-browse-head">
        <div className="atlas-breadcrumb">
          <a href="#/">Solo Index</a>
          <span>/</span>
          <span>{saved ? "Shortlist" : "Directory"}</span>
        </div>
        <p className="atlas-kicker">{saved ? "YOUR WORKSPACE" : "THE COMPLETE INDEX"}</p>
        <h1>{saved ? "Your shortlist." : "The directory."}</h1>
        <p className="atlas-browse-intro">
          {saved
            ? "Keep promising businesses together while you compare buyers, budgets and launch plans."
            : "Browse 500 focused AI businesses. Pick the buyer, sector and starting point that fit you."}
        </p>
      </div>

      <section className="atlas-controls" aria-label="Find playbooks">
        <label className="atlas-search">
          <span className="sr-only">Search playbooks</span>
          <Icon name="search" size={20} />
          <input
            ref={queryRef}
            type="search"
            data-atlas-query
            placeholder="Search ideas, buyers or keywords"
            autoComplete="off"
            value={state.q}
            onChange={(e) => update({ q: e.target.value })}
          />
        </label>
        <div className="atlas-selects">
          <label>
            <span>Sector</span>
            <div className="atlas-select-wrap">
              <select data-atlas-filter="sector" value={state.sector} onChange={(e) => update({ sector: e.target.value })}>
                <option value="">All sectors</option>
                {sectors.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
              <Icon name="chevron" size={16} />
            </div>
          </label>
          <label>
            <span>Founder profile</span>
            <div className="atlas-select-wrap">
              <select data-atlas-filter="profile" value={state.profile} onChange={(e) => update({ profile: e.target.value })}>
                <option value="">All profiles</option>
                {PROFILES.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
              <Icon name="chevron" size={16} />
            </div>
          </label>
        </div>
      </section>

      <div className="atlas-result-tools" ref={toolsRef}>
        <div className="atlas-count" data-atlas-count role="status" aria-live="polite">
          {count}
        </div>
        <div className="atlas-subfilters">
          <button
            className="atlas-filter-toggle"
            type="button"
            data-atlas-samples
            aria-pressed={state.access === "sample"}
            onClick={() => update({ access: state.access ? "" : "sample" })}
          >
            <Icon name="book" size={16} /> Open samples
          </button>
          <button className="atlas-clear" type="button" data-atlas-clear hidden={!hasFilters} onClick={reset}>
            Clear filters
          </button>
        </div>
      </div>

      <div data-atlas-results>
        {shown.length ? (
          <div className="atlas-result-grid">
            {shown.map((i) => (
              <EntryCard key={i.id} item={i} />
            ))}
          </div>
        ) : saved && !all.length ? (
          <div className="atlas-empty">
            <Icon name="bookmark" size={29} />
            <h2>Your first save goes here.</h2>
            <p>Tap the bookmark on a playbook to keep it in your shortlist on this device.</p>
            <a href="#/index" className="button primary">
              Explore the directory
            </a>
          </div>
        ) : (
          <div className="atlas-empty">
            <Icon name="search" size={29} />
            <h2>No matching playbooks.</h2>
            <p>Try a broader phrase or clear your filters to see more ideas.</p>
            <button className="button primary" type="button" data-atlas-reset onClick={reset}>
              Reset filters
            </button>
          </div>
        )}
      </div>

      <div data-atlas-pages>
        {pages > 1 && (
          <nav className="atlas-pagination" aria-label="Directory pages">
            <button type="button" data-page="prev" disabled={page === 1} onClick={() => goToPage(page - 1)}>
              <Icon name="chevronLeft" size={17} /> Previous
            </button>
            <label className="atlas-page-jump">
              Page{" "}
              <select aria-label="Jump to directory page" data-jump value={page} onChange={(e) => goToPage(Number(e.target.value))}>
                {Array.from({ length: pages }, (_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {i + 1}
                  </option>
                ))}
              </select>{" "}
              of {num(pages)}
            </label>
            <button type="button" data-page="next" disabled={page === pages} onClick={() => goToPage(page + 1)}>
              Next <Icon name="chevron" size={17} />
            </button>
          </nav>
        )}
      </div>
    </div>
  );
}
Directory.propTypes = { saved: PropTypes.bool.isRequired };

// ───────── screen ─────────

/** The Solo Index home page ("/"), the directory ("/index") and the shortlist ("/saved"). */
export default function Atlas({ route }) {
  const clean = String(route || "/").replace(/^#/, "").split("?")[0].replace(/\/$/, "");
  if (clean === "/saved" || clean === "saved") return <Directory key="saved" saved />;
  if (clean === "/index" || clean === "index") return <Directory key="index" saved={false} />;
  return <Landing />;
}
Atlas.propTypes = { route: PropTypes.string };
