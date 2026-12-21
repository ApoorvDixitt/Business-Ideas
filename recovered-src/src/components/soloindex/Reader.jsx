import { useCallback, useEffect, useState } from "react";
import PropTypes from "prop-types";
import { Icon, asset, copyText, num, pad } from "./common.jsx";
import { soloFetch } from "./api.js";
import { useSolo } from "./SoloContext.js";

// ───────────────────────── constants and helpers ─────────────────────────

const CHAPTERS = [
  ["brief", "Business brief", "book"],
  ["validate", "Validate demand", "target"],
  ["build", "Build the product", "layers"],
  ["budget", "Launch budget", "briefcase"],
  ["ads", "Run the ads", "play"],
  ["agents", "AI workflows", "spark"],
  ["model", "Revenue model", "calculator"],
  ["scale", "Scale the business", "chart"],
  ["sources", "Evidence & sources", "link"],
];
const numberFormat = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });
const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0, maximumFractionDigits: 2 });
const round = (n) => Math.round(n * 1e8) / 1e8;
const amount = (n) => dollars.format(n);
const percent = (n) => (n > 0 && n < 0.01 ? "<0.01%" : numberFormat.format(n) + "%");
const storeKey = (id, type) => "solo-index.reader.v1." + type + "." + id;

function stored(id, type) {
  try {
    return JSON.parse(localStorage.getItem(storeKey(id, type)));
  } catch {
    return null;
  }
}
function persist(id, type, value) {
  try {
    localStorage.setItem(storeKey(id, type), JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
function safeUrl(url) {
  try {
    const u = new URL(url);
    return u.protocol === "https:" || u.protocol === "http:" ? u.href : "";
  } catch {
    return "";
  }
}

const READER_IMAGES = {
  18: ["sample-ad.webp", "A camera frames an amber product bottle under studio light."],
  59: ["sample-invoice.webp", "A hand marks an invoice alongside a calculator."],
  69: ["sample-interview.webp", "A speaker wearing headphones leans toward a microphone."],
};
// React 18 only knows the lowercase attribute name for fetch priority.
const HIGH_PRIORITY = { fetchpriority: "high" };
const LOCK_POINTS = [
  "A paid pilot and a $1,000 launch budget",
  "MVP build steps, ad creative and three AI workflows",
  "Market evidence and an editable revenue model",
];

function checkedSteps(d) {
  const data = stored(d.id, "checks");
  return new Set((Array.isArray(data) ? data : []).filter((i) => Number.isInteger(i) && i >= 0 && i < d.validation.length));
}

function agentPrompt(d, a) {
  return `You are the ${a.role.toLowerCase()} assistant for ${d.title}.\n\nCustomer\n${d.buyer}\n\nInput\n${a.input}\n\nTask\n${a.action}\n\nApproval rule\n${a.gate}\n\nReturn the deliverable, the evidence used, and any outstanding decision for the human reviewer. If a required input is missing, identify it before proceeding.`;
}

// Revenue model
const REQUIRED_KEYS = ["price", "cost", "pop", "eligible"];
const OPTIONAL_KEYS = ["cac", "churn"];
const defaults = (d) => ({
  price: d.price,
  cost: d.cost,
  pop: d.market.population,
  eligible: Number((d.market.fraction * 100).toPrecision(12)),
  cac: null,
  churn: null,
});
function valid(v) {
  return (
    REQUIRED_KEYS.every((k) => typeof v[k] === "number" && Number.isFinite(v[k]) && v[k] >= 0) &&
    v.eligible <= 100 &&
    v.pop <= 1e12 &&
    v.price <= 1e8 &&
    v.cost <= 1e8 &&
    OPTIONAL_KEYS.every((k) => v[k] == null || (Number.isFinite(v[k]) && v[k] >= 0 && v[k] <= (k === "churn" ? 100 : 1e9)))
  );
}
function initialModel(d) {
  const v = { ...defaults(d), ...stored(d.id, "model") };
  return valid(v) ? v : defaults(d);
}
const toRaw = (v) => Object.fromEntries(Object.entries(v).map(([k, value]) => [k, value == null ? "" : String(value)]));
// The numbers behind the inputs: an empty optional field is null, an empty or malformed required field is NaN.
function toValues(raw, bad) {
  const v = {};
  for (const k of [...REQUIRED_KEYS, ...OPTIONAL_KEYS]) {
    v[k] = bad[k] ? NaN : raw[k] === "" ? (OPTIONAL_KEYS.includes(k) ? null : NaN) : Number(raw[k]);
  }
  return v;
}

// ───────────────────────── small pieces ─────────────────────────

function SiteLink({ s }) {
  const url = safeUrl(s?.url);
  if (!url) return <>{s?.name || ""}</>;
  return (
    <a className="rd-source-link" href={url} target="_blank" rel="noopener noreferrer">
      {s.name} <Icon name="external" size={14} />
    </a>
  );
}
SiteLink.propTypes = { s: PropTypes.object };

function Section({ id, subtitle, children }) {
  const chapter = CHAPTERS.find((x) => x[0] === id);
  return (
    <section className="rd-section" id={`rd-${id}`} data-chapter={id} aria-labelledby={`rd-heading-${id}`}>
      <header className="rd-section-head">
        <span className="rd-section-icon">
          <Icon name={chapter[2]} size={20} />
        </span>
        <div>
          <h2 tabIndex={-1} id={`rd-heading-${id}`}>
            {chapter[1]}
          </h2>
          {subtitle ? <p>{subtitle}</p> : null}
        </div>
      </header>
      {children}
    </section>
  );
}
Section.propTypes = { id: PropTypes.string.isRequired, subtitle: PropTypes.string, children: PropTypes.node };

function SaveButton({ saved, onSave }) {
  return (
    <button type="button" className="rd-btn rd-save" data-rd-save="" aria-pressed={saved} onClick={onSave}>
      <Icon name={saved ? "check" : "bookmark"} size={17} />
      <span>{saved ? "Saved" : "Save playbook"}</span>
    </button>
  );
}
SaveButton.propTypes = { saved: PropTypes.bool.isRequired, onSave: PropTypes.func.isRequired };

function Hero({ d, locked, saved, onSave, onAccess, onJump }) {
  const image = READER_IMAGES[Number(d.id)];
  const priceCard = (
    <aside className="rd-price-card" aria-label="Proposed business economics">
      <div className="rd-price-kicker">
        <span>PROPOSED OFFER</span>
        <span aria-hidden="true" className="rd-punch"></span>
      </div>
      <div className="rd-bigprice">
        {amount(d.price)}
        <span>/mo</span>
      </div>
      <p>Per {d.unit}</p>
      <div className="rd-card-rule"></div>
      <div className="rd-price-footer">
        <span>Launch budget</span>
        <strong>$1,000</strong>
      </div>
    </aside>
  );
  const offerPanel = image ? (
    <div className="rd-photo-offer">
      <img src={asset(image[0])} alt={image[1]} width="880" height="440" decoding="async" {...HIGH_PRIORITY} />
      {priceCard}
    </div>
  ) : (
    priceCard
  );
  return (
    <header className="rd-hero">
      <div className="rd-bound">
        <div className="rd-utility">
          <a className="rd-back" href="#/index">
            <Icon name="chevronLeft" size={15} /> All playbooks
          </a>
          <SaveButton saved={saved} onSave={onSave} />
        </div>
        <div className={`rd-hero-grid${image ? " rd-photo-grid" : ""}`}>
          <div className="rd-headcopy">
            <div className="rd-class">
              <span className="rd-id">Nº {pad(d.id)}</span>
              <span>{d.sector}</span>
              {d.sample ? <span className="rd-sample">Free sample</span> : null}
            </div>
            <h1>{d.title}</h1>
            <p className="rd-intro">{d.pitch}</p>
            <div className="rd-hero-actions">
              {locked ? (
                <button type="button" className="rd-btn rd-solid" data-rd-access="" onClick={onAccess}>
                  <Icon name="lock" size={16} /> Get full access
                </button>
              ) : (
                <>
                  <button type="button" className="rd-btn rd-solid" data-jump="validate" onClick={() => onJump("validate")}>
                    <Icon name="play" size={16} /> Start validating
                  </button>
                  <button type="button" className="rd-btn rd-paper" data-jump="model" onClick={() => onJump("model")}>
                    <Icon name="calculator" size={16} /> Run the numbers
                  </button>
                </>
              )}
            </div>
          </div>
          {offerPanel}
        </div>
      </div>
    </header>
  );
}
Hero.propTypes = {
  d: PropTypes.object.isRequired,
  locked: PropTypes.bool.isRequired,
  saved: PropTypes.bool.isRequired,
  onSave: PropTypes.func.isRequired,
  onAccess: PropTypes.func.isRequired,
  onJump: PropTypes.func.isRequired,
};

function Preview({ d, items, saved, onSave, onAccess, onJump }) {
  const examples = items.filter((x) => x.sample && x.id !== d.id);
  return (
    <>
      <Hero d={d} locked saved={saved} onSave={onSave} onAccess={onAccess} onJump={onJump} />
      <div className="rd-bound rd-locked">
        <div className="rd-lock-copy">
          <span className="rd-section-icon">
            <Icon name="lock" size={21} />
          </span>
          <h2>Inside this playbook</h2>
          <p>{d.buyer}</p>
          <div className="rd-lock-list">
            {LOCK_POINTS.map((t) => (
              <div key={t}>
                <Icon name="check" size={15} /> {t}
              </div>
            ))}
          </div>
          <button type="button" data-rd-access="" className="rd-btn rd-solid" onClick={onAccess}>
            Unlock the full index
          </button>
        </div>
        <aside className="rd-sample-list">
          <h3>Read a full sample</h3>
          {examples.map((x) => (
            <a key={x.id} href={`#/idea/${Number(x.id)}`}>
              <span>
                <small>{x.sector}</small>
                <strong>{x.title}</strong>
              </span>
              <Icon name="chevron" size={15} />
            </a>
          ))}
        </aside>
      </div>
    </>
  );
}
Preview.propTypes = {
  d: PropTypes.object.isRequired,
  items: PropTypes.array.isRequired,
  saved: PropTypes.bool.isRequired,
  onSave: PropTypes.func.isRequired,
  onAccess: PropTypes.func.isRequired,
  onJump: PropTypes.func.isRequired,
};

function Rail({ active, onJump }) {
  return (
    <aside className="rd-rail">
      <nav aria-label="Playbook sections">
        <p className="rd-label">In this playbook</p>
        {CHAPTERS.map(([id, label, glyph]) => (
          <button
            type="button"
            key={id}
            data-jump={id}
            className="rd-navlink"
            aria-current={active === id ? "location" : undefined}
            onClick={() => onJump(id)}
          >
            <Icon name={glyph} size={16} />
            <span>{label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}
Rail.propTypes = { active: PropTypes.string.isRequired, onJump: PropTypes.func.isRequired };

function MobileNav({ active, onJump }) {
  return (
    <div className="rd-mobnav">
      <label htmlFor="rd-jump">
        <Icon name="list" size={17} /> Section
      </label>
      <div className="rd-picker">
        <select id="rd-jump" aria-label="Jump to playbook section" value={active} onChange={(e) => onJump(e.target.value)}>
          {CHAPTERS.map(([id, label]) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
        <Icon name="chevron" size={15} />
      </div>
    </div>
  );
}
MobileNav.propTypes = { active: PropTypes.string.isRequired, onJump: PropTypes.func.isRequired };

function Steps({ items, checks, onToggle }) {
  return (
    <ol className={`rd-steps${checks ? " rd-checklist" : ""}`}>
      {items.map((line, i) => (
        <li key={i}>
          {checks ? (
            <label>
              <input className="rd-step-check" type="checkbox" data-step={i} checked={checks.has(i)} onChange={(e) => onToggle(i, e.target.checked)} />
              <span>{line}</span>
            </label>
          ) : (
            <>
              <span className="rd-step-no" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p>{line}</p>
            </>
          )}
        </li>
      ))}
    </ol>
  );
}
Steps.propTypes = { items: PropTypes.array.isRequired, checks: PropTypes.instanceOf(Set), onToggle: PropTypes.func };

function Budget({ d }) {
  const total = d.budget.reduce((sum, row) => sum + row[1], 0);
  return (
    <>
      <div className="rd-budget-total">
        <span>Initial cash allocation</span>
        <strong>{amount(total)}</strong>
      </div>
      <div className="rd-budget-rows">
        {d.budget.map(([label, value]) => (
          <div className="rd-budget-row" key={label}>
            <span>{label}</span>
            <strong>{amount(value)}</strong>
            <div className="rd-budget-line" aria-hidden="true">
              <i style={{ width: `${Math.max(0, Math.min(100, (100 * value) / total))}%` }}></i>
            </div>
          </div>
        ))}
      </div>
      <p className="rd-footnote">USD estimates for the first test. Founder time is additional.</p>
    </>
  );
}
Budget.propTypes = { d: PropTypes.object.isRequired };

function Agents({ d, notify }) {
  const copy = async (i) => {
    const ok = await copyText(agentPrompt(d, d.agents[i]));
    notify(ok ? "Agent prompt copied." : "Copy unavailable. Select the workflow text to copy it.");
  };
  return (
    <div className="rd-agents">
      {d.agents.map((a, i) => (
        <details className="rd-agent" key={a.role + i} open={i === 0}>
          <summary>
            <span className="rd-agent-icon">
              <Icon name={["layers", "chart", "users"][i] || "spark"} size={17} />
            </span>
            <strong>{a.role}</strong>
            <span className="rd-expand" aria-hidden="true">
              <Icon name="plus" size={15} />
            </span>
          </summary>
          <div className="rd-agent-content">
            <dl>
              <dt>Input</dt>
              <dd>{a.input}</dd>
              <dt>Action</dt>
              <dd>{a.action}</dd>
              <dt>Human review</dt>
              <dd>{a.gate}</dd>
            </dl>
            <button type="button" data-copy-agent={i} className="rd-btn rd-paper" onClick={() => copy(i)}>
              <Icon name="copy" size={15} /> Copy agent prompt
            </button>
          </div>
        </details>
      ))}
    </div>
  );
}
Agents.propTypes = { d: PropTypes.object.isRequired, notify: PropTypes.func.isRequired };

function Scale({ d }) {
  const labels = ["First 10 customers", "$1M annual sales", "$10M expansion"];
  return (
    <>
      <div className="rd-scale">
        {d.scale.map((t, i) => (
          <div key={i}>
            <span className="rd-pin" aria-hidden="true"></span>
            <h3>{labels[i] || "Next stage"}</h3>
            <p>{t}</p>
          </div>
        ))}
      </div>
      <div className="rd-risk">
        <h3>When to change direction</h3>
        <p>{d.risk}</p>
      </div>
    </>
  );
}
Scale.propTypes = { d: PropTypes.object.isRequired };

function Field({ name, label, help, raw, max, optional, onChange }) {
  return (
    <label className="rd-field">
      <span>{label}</span>
      <input
        inputMode="decimal"
        type="number"
        name={name}
        min="0"
        max={max}
        step="any"
        value={raw}
        placeholder={optional ? "Optional" : undefined}
        onChange={(e) => onChange(name, e.target)}
      />
      <small>{help}</small>
    </label>
  );
}
Field.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  help: PropTypes.string.isRequired,
  raw: PropTypes.string.isRequired,
  max: PropTypes.number.isRequired,
  optional: PropTypes.bool,
  onChange: PropTypes.func.isRequired,
};

function Results({ v }) {
  if (!valid(v)) {
    return (
      <p className="rd-invalid" role="status">
        Enter valid non-negative values. Percentages must be between 0 and 100.
      </p>
    );
  }
  const eligible = (v.pop * v.eligible) / 100;
  const pool = eligible * v.price * 12;
  const margin = v.price - v.cost;
  const gap = 10000000 > pool;
  const target = (t) => {
    const units = v.price ? Math.ceil(t / (v.price * 12)) : null;
    const share = eligible && units !== null ? percent((100 * units) / eligible) : null;
    return (
      <tr key={t}>
        <th scope="row">{t === 1e6 ? "$1M" : "$10M"}</th>
        <td>{units === null ? "No paid unit price" : num(units)}</td>
        <td>{share ? share : "No modeled share"}</td>
      </tr>
    );
  };
  const extra = [];
  if (v.cac !== null) {
    extra.push(
      <div key="cac">
        <span>CAC payback</span>
        <strong>{margin > 0 ? numberFormat.format(v.cac / margin) + " paid months" : "No positive contribution"}</strong>
      </div>,
    );
  }
  if (v.churn !== null) {
    extra.push(
      <div key="churn">
        <span>Monthly replacements at $1M</span>
        <strong>{v.price ? num(Math.ceil((Math.ceil(1e6 / (v.price * 12)) * v.churn) / 100)) : "No paid unit price"}</strong>
      </div>,
    );
  }
  return (
    <>
      <div className="rd-result-tiles">
        <div>
          <span>Modeled annual entry pool</span>
          <strong>{amount(round(pool))}</strong>
          <small>
            {numberFormat.format(eligible)} eligible paying units × 12 × {amount(v.price)}
          </small>
        </div>
        <div>
          <span>Contribution per paid month</span>
          <strong>{amount(round(margin))}</strong>
          <small>{v.price ? percent((100 * margin) / v.price) + " before fixed costs" : "No percentage at zero price"}</small>
        </div>
      </div>
      <table className="rd-targets">
        <caption>Customers needed at this price</caption>
        <thead>
          <tr>
            <th>Annual sales</th>
            <th>Average paid units per month</th>
            <th>Share of entry pool</th>
          </tr>
        </thead>
        <tbody>
          {target(1e6)}
          {target(1e7)}
        </tbody>
      </table>
      <p className="rd-scale-note">
        <strong>{gap ? "Expansion required at $10M." : "$10M fits the modeled pool."}</strong>{" "}
        {gap
          ? "At this price the modeled entry segment falls short by " +
            amount(round(1e7 - pool)) +
            " annually. The scale plan identifies other buyers or pricing to test."
          : "The required share is a distribution and retention challenge. Use paid pilots to test whether you can reach it."}
      </p>
      {extra.length ? <div className="rd-model-extra">{extra}</div> : null}
    </>
  );
}
Results.propTypes = { v: PropTypes.object.isRequired };

function Model({ d, notify }) {
  const m = d.market;
  const s = d.sources[m.source];
  const [raw, setRaw] = useState(() => toRaw(initialModel(d)));
  const [bad, setBad] = useState({});
  const v = toValues(raw, bad);

  const change = (key, input) => {
    const nextRaw = { ...raw, [key]: input.value };
    const nextBad = { ...bad, [key]: input.validity.badInput };
    setRaw(nextRaw);
    setBad(nextBad);
    const next = toValues(nextRaw, nextBad);
    if (valid(next)) persist(d.id, "model", next);
  };
  const reset = () => {
    const original = defaults(d);
    setRaw(toRaw(original));
    setBad({});
    persist(d.id, "model", original);
    notify("Original assumptions restored.");
  };
  const field = (key, label, help, max, optional) => (
    <Field name={key} label={label} help={help} raw={raw[key]} max={max} optional={optional} onChange={change} />
  );

  return (
    <>
      <div className="rd-evidence">
        <div className="rd-label">
          <Icon name="globe" size={15} /> Market reference
        </div>
        <strong>{num(m.population)}</strong>
        <p>
          {m.unit} · {m.geo}
        </p>
        <SiteLink s={s} />
      </div>
      <h3 className="rd-subtitle">The entry-market assumption</h3>
      <p>{m.logic}</p>
      <div className="rd-calc">
        <div className="rd-calc-head">
          <div>
            <h3>Model your scenario</h3>
            <p>Change an assumption to recalculate the targets.</p>
          </div>
          <button type="button" className="rd-reset" data-rd-reset="" onClick={reset}>
            Reset
          </button>
        </div>
        <div className="rd-fields">
          {field("price", "Price per paid month ($)", "Per " + d.unit, 1e8)}
          {field("cost", "Variable cost ($)", "Per paid month", 1e8)}
          {field("pop", "Reference population", "Broad source count", 1e12)}
          {field("eligible", "Eligible share (%)", "Assumed fit within the population", 100)}
        </div>
        <details className="rd-advanced">
          <summary>Acquisition and churn assumptions</summary>
          <div className="rd-fields">
            {field("cac", "Acquisition cost ($)", "Cash spent per new paying unit", 1e9, true)}
            {field("churn", "Monthly churn (%)", "Share of paying units to replace", 100, true)}
          </div>
        </details>
        <div data-rd-results="">
          <Results v={v} />
        </div>
      </div>
      <p className="rd-footnote">
        Targets are modeled annual sales in USD. A one-month pass or seasonal purchase counts in the month sold. Twelve equivalent months of demand are needed to
        sustain the annual figure. Costs exclude founder labor, fixed expenses and taxes unless specified.
      </p>
      <h3 className="rd-subtitle">Unit cost and founder capacity</h3>
      <p>{d.economics}</p>
    </>
  );
}
Model.propTypes = { d: PropTypes.object.isRequired, notify: PropTypes.func.isRequired };

function Article({ d, notify }) {
  const [checks, setChecks] = useState(() => checkedSteps(d));
  const toggle = (i, on) => {
    const next = new Set(checks);
    if (on) next.add(i);
    else next.delete(i);
    setChecks(next);
    if (!persist(d.id, "checks", [...next])) notify("Progress will last for this visit.");
  };
  return (
    <article className="rd-article">
      <Section id="brief">
        <div className="rd-brief-block">
          <h3>First buyer</h3>
          <p>{d.buyer}</p>
        </div>
        <div className="rd-brief-block">
          <h3>Market entry</h3>
          <p>{d.wedge}</p>
        </div>
        <div className="rd-offer">
          <h3>The first offer</h3>
          <p>{d.offer}</p>
        </div>
      </Section>
      <Section id="validate">
        <div className="rd-progress">
          <span>Validation checklist</span>
          <span data-rd-tally="">
            {checks.size} of {d.validation.length} complete
          </span>
        </div>
        <Steps items={d.validation} checks={checks} onToggle={toggle} />
        <div className="rd-metric">
          <span>
            <Icon name="target" size={15} /> Activation or retention signal
          </span>
          <p>{d.metric}</p>
        </div>
      </Section>
      <Section id="build">
        <Steps items={d.build} />
      </Section>
      <Section id="budget">
        <Budget d={d} />
      </Section>
      <Section id="ads">
        <h3 className="rd-subtitle">Channel and audience</h3>
        <p>{d.ads.channel}</p>
        <figure className="rd-hook">
          <figcaption>The opening line</figcaption>
          <blockquote>“{d.ads.hook}”</blockquote>
        </figure>
        <h3 className="rd-subtitle">15-second storyboard</h3>
        <Steps items={d.ads.shots} />
        <div className="rd-offer">
          <h3>Spend, measure, decide</h3>
          <p>{d.ads.test}</p>
        </div>
      </Section>
      <Section id="agents" subtitle="Use each workflow with your own AI assistant or automation tool.">
        <Agents d={d} notify={notify} />
      </Section>
      <Section id="model">
        <Model d={d} notify={notify} />
      </Section>
      <Section id="scale">
        <Scale d={d} />
      </Section>
      <Section id="sources">
        <div className="rd-sources">
          {d.sources.map((s, i) => (
            <div key={i}>
              <span className="rd-source-no">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <SiteLink s={s} />
                <p>{s.fact}</p>
              </div>
            </div>
          ))}
        </div>
        <a className="rd-btn rd-paper rd-return" href="#/index">
          <Icon name="grid" size={16} /> Browse all playbooks
        </a>
      </Section>
    </article>
  );
}
Article.propTypes = { d: PropTypes.object.isRequired, notify: PropTypes.func.isRequired };

// The unlocked playbook: hero, section navigation and the full article.
function Playbook({ d, saved, onSave, onAccess, notify }) {
  const [active, setActive] = useState(CHAPTERS[0][0]);

  const jump = useCallback((id) => {
    const target = document.getElementById("rd-" + id);
    if (!target) return;
    const h = target.querySelector("h2");
    if (h) h.focus({ preventScroll: true });
    target.scrollIntoView({ behavior: "instant", block: "start" });
    setActive(id);
  }, []);

  // Keep the section navigation in step with the scroll position of the mounted article.
  useEffect(() => {
    const sections = [...document.querySelectorAll(".rd-view .rd-section")];
    if (!sections.length || !("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver(
      () => {
        const sectionMargin = parseFloat(getComputedStyle(sections[0]).scrollMarginTop) || 0;
        const viewportPadding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
        const offset = sectionMargin + viewportPadding;
        const past = sections.filter((s) => s.getBoundingClientRect().top <= offset + 7);
        setActive((past.length ? past[past.length - 1] : sections[0]).dataset.chapter);
      },
      { rootMargin: "-9% 0px -55% 0px", threshold: [0, 0.05, 0.3, 0.7] },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [d.id]);

  return (
    <>
      <Hero d={d} locked={false} saved={saved} onSave={onSave} onAccess={onAccess} onJump={jump} />
      <MobileNav active={active} onJump={jump} />
      <div className="rd-bound rd-layout">
        <Rail active={active} onJump={jump} />
        <Article key={d.id} d={d} notify={notify} />
      </div>
    </>
  );
}
Playbook.propTypes = {
  d: PropTypes.object.isRequired,
  saved: PropTypes.bool.isRequired,
  onSave: PropTypes.func.isRequired,
  onAccess: PropTypes.func.isRequired,
  notify: PropTypes.func.isRequired,
};

// ───────────────────────── the screen ─────────────────────────

export default function Reader({ id }) {
  const { catalog, isSaved, toggleSave, openAccess, notify, setTitle } = useSolo();
  const d = catalog.items.find((x) => Number(x.id) === Number(id));
  const dId = d ? Number(d.id) : null;
  const dTitle = d ? d.title : "Playbook unavailable";
  const open = Boolean(d && (d.sample || catalog.unlocked || catalog.owner));
  const [load, setLoad] = useState({ status: "loading", forId: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    setTitle(dTitle);
  }, [dTitle, setTitle]);

  // Fetch the full playbook (not for a locked one: it shows the preview without a request).
  useEffect(() => {
    if (dId === null || !open) return undefined;
    let live = true;
    const request = new AbortController();
    const timer = setTimeout(() => request.abort(), 15000);
    setLoad({ status: "loading", forId: dId });
    (async () => {
      try {
        const response = await soloFetch("/api/idea/" + dId, { cache: "no-store", signal: request.signal });
        if (!live) return;
        if (response.status === 403) {
          setLoad({ status: "locked", forId: dId });
          return;
        }
        if (!response.ok) throw new Error("Unavailable");
        const full = await response.json();
        if (!live) return;
        setLoad({ status: "ready", forId: dId, full });
      } catch {
        if (live) setLoad({ status: "error", forId: dId });
      } finally {
        clearTimeout(timer);
      }
    })();
    return () => {
      live = false;
      clearTimeout(timer);
      request.abort();
    };
  }, [dId, open, attempt]);

  const onAccess = () => openAccess();
  const onJump = () => {};

  let view;
  if (!d) {
    view = (
      <div className="rd-bound rd-error">
        <h1>Playbook unavailable</h1>
        <a className="rd-btn rd-solid" href="#/index">
          Browse the index
        </a>
      </div>
    );
  } else {
    const saved = isSaved(dId);
    const onSave = () => {
      toggleSave(dId);
    };
    // Results from an earlier playbook never show for this one.
    const state = !open ? { status: "locked" } : load.forId === dId ? load : { status: "loading" };
    if (state.status === "locked") {
      view = <Preview d={d} items={catalog.items} saved={saved} onSave={onSave} onAccess={onAccess} onJump={onJump} />;
    } else if (state.status === "ready") {
      view = <Playbook d={{ ...state.full, sample: d.sample }} saved={saved} onSave={onSave} onAccess={onAccess} notify={notify} />;
    } else if (state.status === "error") {
      view = (
        <div className="rd-bound rd-error">
          <h1>This playbook could not load.</h1>
          <p>Check your connection and try again.</p>
          <button type="button" className="rd-btn rd-solid" data-rd-retry="" onClick={() => setAttempt((n) => n + 1)}>
            Try again
          </button>{" "}
          <a href="#/index" className="rd-btn rd-paper">
            Browse the index
          </a>
        </div>
      );
    } else {
      view = (
        <div className="rd-bound rd-loading" role="status">
          <span className="rd-label">Loading playbook</span>
          <div></div>
          <div></div>
        </div>
      );
    }
  }

  return <div className="rd-view">{view}</div>;
}
Reader.propTypes = { id: PropTypes.number.isRequired };
