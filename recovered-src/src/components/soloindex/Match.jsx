import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import PropTypes from "prop-types";
import { Icon, asset, copyText, pad } from "./common.jsx";
import { soloFetch } from "./api.js";
import { useSolo } from "./SoloContext.js";
import { OPTIONS, inferProfile, matchIdeas } from "./match-engine.js";

// "Find my 10": quiz or profile -> ten matching playbooks. Same flow, copy and storage as the original app.

const STORAGE_KEY = "solo-index-match-consented-v1";
const ROLES = ["Student", "Working professional", "Freelancer", "Founder"];
const LIST_KEYS = ["skills", "audiences", "sectors", "sales", "topics"];
const SINGLE_KEYS = { build: "builds", hours: "hours", budget: "budgets" };
const MAX_PICK = { skills: 4, audiences: 3, sectors: 3, sales: 3, topics: 4 };
const STAGES = ["Your strengths", "Your market", "Your working style"];
const IMPORT_MESSAGES = {
  rate_limited: "The import limit has been reached for now. Paste your professional details to get matches immediately.",
  invalid_url: "The profile URL could not be used. Check the link or paste your own professional summary.",
  private_profile: "This profile is unavailable publicly. Paste your own headline, about section or work experience below.",
  provider_unavailable: "The profile provider is unavailable. Paste your professional details below to continue.",
  no_profile_data: "The profile returned too little professional detail. Paste a few lines about your work below.",
};

const base = () => ({ role: "", skills: [], audiences: [], sectors: [], sales: [], topics: [], build: "", hours: "", budget: "" });
const hasSignals = (a) => Object.values(a).some((v) => (Array.isArray(v) ? v.length > 0 : Boolean(v)));
const opts = (k) => (Array.isArray(OPTIONS[k]) ? OPTIONS[k] : []);

// What the visitor chose is kept for the whole page visit (leaving and coming back to #/match keeps it).
let visit = null;

function cleanAnswers(a = {}) {
  const v = base();
  if (ROLES.includes(a.role)) v.role = a.role;
  for (const k of LIST_KEYS) {
    const ids = new Set(opts(k).map((o) => o.id));
    v[k] = Array.isArray(a[k]) ? [...new Set(a[k].filter((id) => ids.has(id)))].slice(0, MAX_PICK[k]) : [];
  }
  for (const [k, optionKey] of Object.entries(SINGLE_KEYS)) {
    if (opts(optionKey).some((o) => o.id === a[k])) v[k] = a[k];
  }
  return v;
}

function initState() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    const answers = cleanAnswers(stored?.answers);
    if (stored?.consent === true && hasSignals(answers)) return { answers, phase: "results", step: 0, remember: true };
  } catch {
    /* unreadable storage: start fresh */
  }
  return { answers: base(), phase: "intro", step: 0, remember: false };
}

function persist(state) {
  try {
    if (state.remember && hasSignals(state.answers)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ consent: true, answers: cleanAnswers(state.answers) }));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
    return true;
  } catch {
    return false;
  }
}

function label(k, id) {
  if (k === "role") return ROLES.includes(id) ? id : "";
  return opts(SINGLE_KEYS[k] || k).find((x) => x.id === id)?.label || "";
}

function picked(a, includeTopics = true) {
  const tags = [];
  if (a.role) tags.push(a.role);
  for (const k of LIST_KEYS.filter((key) => includeTopics || key !== "topics")) {
    for (const id of a[k]) {
      const name = label(k, id);
      if (name) tags.push(name);
    }
  }
  for (const k of Object.keys(SINGLE_KEYS)) {
    const name = label(k, a[k]);
    if (name) tags.push(name);
  }
  return tags;
}

function detect(text) {
  try {
    return cleanAnswers(inferProfile(String(text || "").slice(0, 4000)) || {});
  } catch {
    return base();
  }
}

function validURL(value) {
  try {
    const u = new URL(value);
    return (
      u.protocol === "https:" &&
      ["linkedin.com", "www.linkedin.com"].includes(u.hostname.toLowerCase()) &&
      !u.username &&
      !u.password &&
      !u.port &&
      /^\/in\/[\w%-]+\/?$/i.test(u.pathname)
    );
  } catch {
    return false;
  }
}

/** State that can also be read right after it is changed (the screen's event handlers rely on that). */
function useLive(initial) {
  const [value, setValue] = useState(initial);
  const ref = useRef(value);
  const update = useCallback((patch) => {
    ref.current = typeof patch === "function" ? patch(ref.current) : { ...ref.current, ...patch };
    setValue(ref.current);
    return ref.current;
  }, []);
  return [value, update, ref];
}

// ───────────────────────── small pieces ─────────────────────────

function TitleHeader({ kicker, title, copy = "" }) {
  return (
    <header className="mt-head">
      <p className="mt-label">{kicker}</p>
      <h1 tabIndex={-1} data-mt-focus>
        {title}
      </h1>
      {copy ? <p className="mt-intro-copy">{copy}</p> : null}
    </header>
  );
}
TitleHeader.propTypes = { kicker: PropTypes.string.isRequired, title: PropTypes.string.isRequired, copy: PropTypes.string };

function ActionButton({ action, text, kind = "ghost", symbol = "", disabled = false, onAction }) {
  return (
    <button type="button" className={"button " + kind} data-mt-action={action} disabled={disabled} onClick={() => onAction(action)}>
      {symbol ? <Icon name={symbol} size={17} /> : null}
      {text}
    </button>
  );
}
ActionButton.propTypes = {
  action: PropTypes.string.isRequired,
  text: PropTypes.string.isRequired,
  kind: PropTypes.string,
  symbol: PropTypes.string,
  disabled: PropTypes.bool,
  onAction: PropTypes.func.isRequired,
};

function Tags({ tags }) {
  return tags.map((t, i) => (
    <span key={t + i} className="mt-tag">
      {t}
    </span>
  ));
}
Tags.propTypes = { tags: PropTypes.arrayOf(PropTypes.string).isRequired };

function SpecialtyTags({ answers }) {
  const labels = answers.topics.map((id) => label("topics", id)).filter(Boolean);
  if (!labels.length) return null;
  return (
    <div className="mt-topic-recap">
      <b>Work specialties</b>
      <div className="mt-tags">
        <Tags tags={labels} />
      </div>
    </div>
  );
}
SpecialtyTags.propTypes = { answers: PropTypes.object.isRequired };

function Question({ field, title, hint, answers, onChoose }) {
  const options = field === "role" ? ROLES.map((x) => ({ id: x, label: x })) : opts(SINGLE_KEYS[field] || field);
  const selected = Array.isArray(answers[field]) ? answers[field] : [answers[field]].filter(Boolean);
  return (
    <fieldset className="mt-question">
      <legend>{title}</legend>
      <p>{hint}</p>
      <div className="mt-chips">
        {options.map((o) => {
          const on = selected.includes(o.id);
          return (
            <button key={o.id} type="button" data-mt-field={field} data-mt-value={o.id} aria-pressed={on} onClick={() => onChoose(field, o.id)}>
              <span className="mt-choice-mark">
                <Icon name={on ? "check" : "plus"} size={14} />
              </span>
              {o.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
Question.propTypes = {
  field: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  hint: PropTypes.string.isRequired,
  answers: PropTypes.object.isRequired,
  onChoose: PropTypes.func.isRequired,
};

function SpecialtyPicker({ answers, onChoose, onAdd }) {
  const options = opts("topics");
  if (!options.length) return null;
  const selected = answers.topics;
  const remaining = options
    .filter((o) => !selected.includes(o.id))
    .sort((a, b) => String(a.label).localeCompare(String(b.label)));
  const full = selected.length >= MAX_PICK.topics;
  return (
    <fieldset className="mt-question mt-specialty">
      <legend>What niche do you know well?</legend>
      <p>Optional. Choose up to four specialties where you know the work or the buyers firsthand.</p>
      <label className="mt-topic-select">
        <span className="sr-only">Add a work specialty</span>
        <select data-mt-topic-select disabled={full} value="" onChange={(e) => onAdd(e.target.value)}>
          <option value="">{full ? "Four specialties selected" : "Add a specialty"}</option>
          {remaining.map((o) => (
            <option key={o.id} value={o.id}>
              {o.label}
            </option>
          ))}
        </select>
        <Icon name="chevron" size={15} />
      </label>
      {selected.length > 0 ? (
        <div className="mt-topic-chosen">
          {selected.map((id) => (
            <button key={id} type="button" data-mt-field="topics" data-mt-value={id} aria-label={"Remove specialty: " + label("topics", id)} onClick={() => onChoose("topics", id)}>
              {label("topics", id)}
              <Icon name="x" size={14} />
            </button>
          ))}
        </div>
      ) : null}
    </fieldset>
  );
}
SpecialtyPicker.propTypes = { answers: PropTypes.object.isRequired, onChoose: PropTypes.func.isRequired, onAdd: PropTypes.func.isRequired };

// ───────────────────────── phases ─────────────────────────

function Intro({ onAction }) {
  return (
    <>
      <div className="mt-intro-hero">
        <TitleHeader kicker="PERSONAL PLAYBOOK MATCH" title="Find my 10." copy="Narrow 500 AI business ideas to ten that fit your skills, customers and working style." />
        <div className="mt-stamp mt-workflow-art" aria-hidden="true">
          <img src={asset("outskill-workflow.webp")} alt="" width="560" height="390" />
          <div className="mt-art-sheet mt-art-sheet-back"></div>
          <div className="mt-art-sheet">
            <span className="mt-art-series">SOLO INDEX</span>
            <strong>10</strong>
            <i></i>
          </div>
        </div>
      </div>
      <section className="mt-methods" aria-label="Choose a way to match">
        <button className="mt-method" type="button" data-mt-action="quiz" onClick={() => onAction("quiz")}>
          <span className="mt-method-icon">
            <Icon name="sliders" size={23} />
          </span>
          <span className="mt-method-body">
            <strong>Answer a few questions</strong>
            <span>Choose the skills you can use and the buyers you can reach. Skip anything you’re still figuring out.</span>
            <b>Start the questions</b>
          </span>
        </button>
        <button className="mt-method mt-method-alt" type="button" data-mt-action="profile" onClick={() => onAction("profile")}>
          <span className="mt-method-icon">
            <Icon name="briefcase" size={23} />
          </span>
          <span className="mt-method-body">
            <strong>Start with my profile</strong>
            <span>Use your own LinkedIn profile or paste professional details. Review what counts before seeing matches.</span>
            <b>Use professional details</b>
          </span>
        </button>
      </section>
      <div className="mt-explain">
        <Icon name="compass" size={21} />
        <div>
          <strong>What you’ll get</strong>
          <p>Ten playbooks, a reason for each match, the tradeoff to watch and one concrete action you can take first.</p>
        </div>
      </div>
    </>
  );
}
Intro.propTypes = { onAction: PropTypes.func.isRequired };

function Quiz({ step, answers, specialtiesRef, onChoose, onAdd, onAction }) {
  const q = (field, title, hint) => <Question key={field} field={field} title={title} hint={hint} answers={answers} onChoose={onChoose} />;
  const blocks = [
    () => (
      <>
        {q("role", "Which role fits you today?", "Choose one, or leave this open.")}
        {q("skills", "What can you already do well?", "Choose up to four strengths you could use in a paid pilot.")}
      </>
    ),
    () => (
      <>
        {q("audiences", "Who can you actually reach?", "Choose up to three groups where you could talk to five potential buyers.")}
        {q("sectors", "Which markets would you enjoy working in?", "Choose up to three, or leave this open to discover something new.")}
        <div data-mt-specialties ref={specialtiesRef}>
          <SpecialtyPicker answers={answers} onChoose={onChoose} onAdd={onAdd} />
        </div>
      </>
    ),
    () => (
      <>
        {q("sales", "How would you prefer to find customers?", "Choose up to three routes you could use consistently.")}
        {q("build", "How do you want to build the first version?", "Choose one approach that feels realistic right now.")}
        {q("hours", "How much time can you make each week?", "Choose one weekly time budget.")}
        {q("budget", "How much can you spend testing demand?", "Choose one cash budget for validation.")}
      </>
    ),
  ];
  return (
    <>
      <TitleHeader kicker="YOUR MATCHING QUESTIONS" title={STAGES[step] + "."} />
      <ol className="mt-steps" aria-label="Matching steps">
        {STAGES.map((t, i) => (
          <li key={t} aria-current={i === step ? "step" : undefined} className={i < step ? "mt-complete" : ""}>
            <span>{i < step ? <Icon name="check" size={13} /> : i + 1}</span>
            <b>{t}</b>
          </li>
        ))}
      </ol>
      <section className="mt-form">{blocks[step]()}</section>
      <div className="mt-form-end">
        <div>
          <ActionButton action="back" text={step ? "Previous" : "Change method"} kind="ghost" symbol="chevronLeft" onAction={onAction} />
        </div>
        <div className="mt-advance">
          {step < 2 ? (
            <>
              <button className="mt-plain" type="button" data-mt-action="finish" data-shortcut="" hidden={!hasSignals(answers)} onClick={() => onAction("finish")}>
                Match with these answers
              </button>
              <ActionButton action="next" text="Continue" kind="primary" onAction={onAction} />
            </>
          ) : (
            <ActionButton action="finish" text="Find my 10" kind="primary" symbol="compass" onAction={onAction} />
          )}
        </div>
      </div>
    </>
  );
}
Quiz.propTypes = {
  step: PropTypes.number.isRequired,
  answers: PropTypes.object.isRequired,
  specialtiesRef: PropTypes.object.isRequired,
  onChoose: PropTypes.func.isRequired,
  onAdd: PropTypes.func.isRequired,
  onAction: PropTypes.func.isRequired,
};

function ProfileEntry({ local, provider, onLocal, onAction }) {
  const manual = local.mode === "paste";
  const note =
    provider === "apify"
      ? "Importing sends your public LinkedIn URL to Apify to retrieve professional information."
      : "Importing asks LinkedIn for information visible on your public profile.";
  return (
    <>
      <TitleHeader
        kicker="YOUR PROFESSIONAL PROFILE"
        title="Use your experience."
        copy="Your role, skills and customer experience can give you a useful starting list without a questionnaire."
      />
      <div className="mt-tabs" aria-label="Profile input method">
        <button type="button" data-mt-action="use-url" aria-pressed={!manual} onClick={() => onAction("use-url")}>
          <Icon name="link" size={16} /> LinkedIn URL
        </button>
        <button type="button" data-mt-action="use-paste" aria-pressed={manual} onClick={() => onAction("use-paste")}>
          <Icon name="briefcase" size={16} /> Paste a profile
        </button>
      </div>
      {manual ? (
        <section className="mt-profile-box">
          <label htmlFor="mt-bio">Your headline, about section or work experience</label>
          <p>Include the work you do, tools you use and people you serve. A few specific sentences are enough.</p>
          <textarea
            id="mt-bio"
            maxLength={4000}
            rows={6}
            placeholder="I edit short videos for Shopify founders and manage their weekly creative tests."
            value={local.text}
            onChange={(e) => onLocal({ text: e.target.value })}
          />
          <p className="mt-privacy">
            <Icon name="lock" size={15} /> This text stays in this session. Only matching preferences can be remembered.
          </p>
          <div className="mt-form-end">
            <ActionButton action="method" text="Change method" kind="ghost" onAction={onAction} />
            <ActionButton action="preview-text" text="Review strengths" kind="primary" onAction={onAction} />
          </div>
        </section>
      ) : (
        <section className="mt-profile-box">
          <label htmlFor="mt-url">Your public LinkedIn profile URL</label>
          <p>Enter a link to your personal profile. You’ll be able to edit the excerpt before using it.</p>
          <input
            id="mt-url"
            type="url"
            inputMode="url"
            autoComplete="off"
            maxLength={600}
            placeholder="https://www.linkedin.com/in/your-profile"
            value={local.url}
            onChange={(e) => onLocal({ url: e.target.value })}
          />
          <label className="mt-check">
            <input id="mt-consent" type="checkbox" checked={local.consent} onChange={(e) => onLocal({ consent: e.target.checked })} />
            <span>This is my profile. I agree to import its public professional information.</span>
          </label>
          <p className="mt-privacy">
            <Icon name="lock" size={15} />
            {note}
          </p>
          <div className="mt-form-end">
            <ActionButton action="method" text="Change method" kind="ghost" onAction={onAction} />
            <ActionButton action="import" text={local.busy ? "Retrieving profile…" : "Import for review"} kind="primary" disabled={local.busy} onAction={onAction} />
          </div>
        </section>
      )}
    </>
  );
}
ProfileEntry.propTypes = {
  local: PropTypes.object.isRequired,
  provider: PropTypes.string,
  onLocal: PropTypes.func.isRequired,
  onAction: PropTypes.func.isRequired,
};

function Detected({ text }) {
  const a = detect(text);
  const tags = picked(a, false);
  if (!hasSignals(a)) {
    return <p className="mt-no-signals">No clear matching signals yet. Add the work you do or the customers you know, or answer the questions instead.</p>;
  }
  return (
    <>
      <p className="mt-detected-label">Matching signals found</p>
      {tags.length ? (
        <div className="mt-tags">
          <Tags tags={tags} />
        </div>
      ) : null}
      <SpecialtyTags answers={a} />
    </>
  );
}
Detected.propTypes = { text: PropTypes.string.isRequired };

function ReviewProfile({ local, onLocal, onAction }) {
  // The matching signals refresh 180ms after the last keystroke.
  const [shown, setShown] = useState(local.text);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  const change = (e) => {
    const text = e.target.value.slice(0, 4000);
    onLocal({ text });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setShown(text), 180);
  };
  return (
    <>
      <TitleHeader
        kicker="REVIEW BEFORE MATCHING"
        title="Make it yours."
        copy="Edit the professional details we should use. The matching signals below update as you type."
      />
      <section className="mt-profile-box">
        <label htmlFor="mt-excerpt">{local.source === "paste" ? "Your professional excerpt" : "Imported professional excerpt"}</label>
        <textarea id="mt-excerpt" maxLength={4000} rows={6} value={local.text} onChange={change} />
        <div className="mt-detected" data-mt-detected aria-live="polite">
          <Detected text={shown} />
        </div>
        <div className="mt-form-end">
          <div>
            <ActionButton action="back-profile" text="Back" kind="ghost" symbol="chevronLeft" onAction={onAction} />
          </div>
          <div className="mt-advance">
            <button type="button" className="mt-plain" data-mt-action="profile-quiz" onClick={() => onAction("profile-quiz")}>
              Refine with questions
            </button>
            <ActionButton action="accept-profile" text="Use these details" kind="primary" symbol="check" onAction={onAction} />
          </div>
        </div>
      </section>
    </>
  );
}
ReviewProfile.propTypes = { local: PropTypes.object.isRequired, onLocal: PropTypes.func.isRequired, onAction: PropTypes.func.isRequired };

function Results({ answers, remember, onAction, onRemember, onSave, notify }) {
  const { catalog, isSaved, savedCount } = useSolo();
  const [expanded, setExpanded] = useState(false);
  const matchesRef = useRef(null);
  const items = catalog.items;
  const recs = useMemo(() => matchIdeas(items, answers), [items, answers]);
  const byId = useMemo(() => new Map(items.map((i) => [Number(i.id), i])), [items]);
  const usable = Array.isArray(recs) ? recs.filter((r) => byId.has(Number(r.id))).slice(0, 10) : [];
  // Re-read the saved state whenever the shortlist changes.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const savedIds = useMemo(() => new Set(items.filter((i) => isSaved(Number(i.id))).map((i) => Number(i.id))), [items, isSaved, savedCount]);
  const signals = picked(answers, false);

  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    matchesRef.current?.querySelectorAll(".mt-rec-details").forEach((el) => {
      el.open = expanded;
    });
  }, [expanded]);

  if (!usable.length) {
    return (
      <>
        <TitleHeader kicker="PERSONAL PLAYBOOK MATCH" title="Add a little more detail." copy="Choose a skill or a buyer you can reach, then try matching again." />
        <ActionButton action="edit" text="Edit my answers" kind="primary" onAction={onAction} />
      </>
    );
  }

  const copyAction = async (id) => {
    const m = Array.isArray(recs) ? recs.find((r) => Number(r.id) === Number(id)) : null;
    if (m) {
      const ok = await copyText(m.firstStep);
      notify(ok ? "First action copied" : "Copy unavailable. Select and copy the action text.");
    }
  };

  return (
    <>
      <TitleHeader
        kicker="YOUR PERSONAL BUSINESS INDEX"
        title={"Your " + usable.length + " matches."}
        copy="Start with the ideas that use a strength you already have and a buyer you can reach this week."
      />
      <section className="mt-recap">
        <div>
          <strong>Based on your preferences</strong>
          <div className="mt-tags">
            <Tags tags={signals} />
          </div>
          <SpecialtyTags answers={answers} />
        </div>
        <div className="mt-recap-actions">
          <ActionButton action="edit" text="Edit answers" kind="ghost" symbol="sliders" onAction={onAction} />
          <ActionButton action="redo" text="Start fresh" kind="ghost" onAction={onAction} />
        </div>
      </section>
      <div className="mt-result-notes">
        <div>
          <Icon name="compass" size={18} />
          <p>Fit reflects your answers, the catalog’s buyer and build criteria, and tradeoffs. Revenue outcomes depend on validation and execution.</p>
        </div>
        <label className="mt-check">
          <input type="checkbox" data-mt-remember checked={remember} onChange={(e) => onRemember(e.target.checked)} />
          <span>Remember my preferences on this device</span>
        </label>
      </div>
      <div className="mt-result-view">
        <button type="button" className="mt-plain" data-mt-action="expand" aria-pressed={expanded} onClick={() => setExpanded((v) => !v)}>
          <Icon name="list" size={16} /> {expanded ? "Collapse tradeoffs and first actions" : "Show all tradeoffs and first actions"}
        </button>
      </div>
      <section className="mt-matches" aria-label="Recommended playbooks" ref={matchesRef}>
        {usable.map((m, i) => {
          const item = byId.get(Number(m.id));
          const on = savedIds.has(Number(m.id));
          const full = catalog.unlocked || catalog.owner || item.sample;
          const reasons = Array.isArray(m.reasons) ? m.reasons.map(String) : [];
          return (
            <article className="mt-rec" key={item.id}>
              <div className="mt-rec-top">
                <span className="mt-rank">{String(i + 1).padStart(2, "0")}</span>
                <div className="mt-rec-main">
                  <p className="mt-rec-code">
                    {item.sector} · PLAYBOOK {pad(item.id)}
                  </p>
                  <h2>
                    <a href={"#/idea/" + Number(item.id)}>{item.title}</a>
                  </h2>
                </div>
                <span className={"mt-fit " + (m.confidence === "Strong fit" ? "mt-fit-high" : "")}>{m.confidence || "Explore"}</span>
              </div>
              <p className="mt-rec-pitch">{item.pitch}</p>
              <div className="mt-fit-why">
                <b>Why it fits</b>
                <p>{reasons[0] || "A nearby idea to compare with your stated preferences."}</p>
              </div>
              <details className="mt-rec-details" open={i === 0}>
                <summary>
                  Tradeoff and first action <Icon name="chevron" size={16} />
                </summary>
                <div className="mt-rec-detail-grid">
                  {reasons.length > 1 ? (
                    <div className="mt-extra">
                      <b>Other fit signals</b>
                      <ul>
                        {reasons.slice(1).map((t, n) => (
                          <li key={n}>{t}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                  <div>
                    <b>Tradeoff</b>
                    <p>{m.tradeoff}</p>
                  </div>
                  <div>
                    <b>First action</b>
                    <p>{m.firstStep}</p>
                    <button type="button" className="mt-copy" data-mt-copy={Number(item.id)} onClick={() => copyAction(item.id)}>
                      <Icon name="copy" size={14} /> Copy action
                    </button>
                  </div>
                </div>
              </details>
              <div className="mt-rec-actions">
                <a href={"#/idea/" + Number(item.id)} className="mt-read">
                  <Icon name={full ? "book" : "lock"} size={16} /> {item.sample ? "Read open sample" : full ? "Open playbook" : "Preview playbook"}
                </a>
                <button
                  type="button"
                  className="mt-save"
                  data-mt-save={Number(item.id)}
                  aria-pressed={on}
                  aria-label={(on ? "Remove from shortlist: " : "Save to shortlist: ") + item.title}
                  onClick={() => onSave(Number(item.id))}
                >
                  <Icon name={on ? "check" : "bookmark"} size={16} /> {on ? "Saved" : "Save"}
                </button>
              </div>
            </article>
          );
        })}
      </section>
      <div className="mt-results-foot">
        <ActionButton action="edit" text="Refine my matches" kind="primary" symbol="sliders" onAction={onAction} />
        <a href="#/saved" className="button ghost">
          <Icon name="bookmark" size={16} /> View shortlist
        </a>
      </div>
    </>
  );
}
Results.propTypes = {
  answers: PropTypes.object.isRequired,
  remember: PropTypes.bool.isRequired,
  onAction: PropTypes.func.isRequired,
  onRemember: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  notify: PropTypes.func.isRequired,
};

// ───────────────────────── the screen ─────────────────────────

export default function Match() {
  const { catalog, toggleSave, notify, setTitle } = useSolo();

  const [st, setSt, stRef] = useLive(() => {
    if (!visit) visit = initState();
    return visit.phase === "review" ? { ...visit, phase: "profile" } : visit;
  });
  const [local, setLocal, localRef] = useLive({ mode: "url", url: "", text: "", source: "", consent: false, busy: false });
  const [status, setStatusText] = useState("");
  const [focusTick, setFocusTick] = useState(0);
  const [specialtyTick, setSpecialtyTick] = useState(0);
  const [focusId, setFocusId] = useState("");

  const viewRef = useRef(null);
  const specialtiesRef = useRef(null);
  const activeRequest = useRef(null);
  const mounted = useRef(true);

  const setState = useCallback(
    (patch) => {
      const next = setSt(patch);
      visit = next;
      return next;
    },
    [setSt],
  );

  useEffect(() => {
    setTitle("Find my 10");
  }, [setTitle]);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      activeRequest.current?.abort();
      activeRequest.current = null;
    };
  }, []);

  // A full redraw in the original app: clear the message and (usually) move focus to the heading.
  const draw = useCallback((focus = true) => {
    setStatusText("");
    if (focus) setFocusTick((t) => t + 1);
  }, []);

  useEffect(() => {
    if (!focusTick) return;
    viewRef.current?.querySelector("[data-mt-focus]")?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [focusTick]);

  useEffect(() => {
    if (!specialtyTick) return;
    specialtiesRef.current?.querySelector("select:not(:disabled),button")?.focus({ preventScroll: true });
  }, [specialtyTick]);

  useEffect(() => {
    if (!focusId) return;
    document.getElementById(focusId)?.focus({ preventScroll: true });
    setFocusId("");
  }, [focusId]);

  const wipeRaw = () => setLocal({ url: "", text: "", consent: false, source: "", busy: false });

  const finishWith = (answers) => {
    if (!hasSignals(answers)) {
      setStatusText("Choose at least one skill, buyer or working preference to generate your matches.");
      return;
    }
    const next = setState({ answers, phase: "results" });
    wipeRaw();
    if (next.remember && !persist(next)) {
      setState({ remember: false });
      notify("Browser storage is unavailable. Your matches are ready for this visit.");
    }
    draw();
  };

  const backToMethod = () => {
    activeRequest.current?.abort();
    activeRequest.current = null;
    wipeRaw();
    setState({ phase: "intro" });
    draw();
  };

  const setChoice = (key, id) => {
    const answers = stRef.current.answers;
    if (!(key in answers)) return;
    let next;
    if (Array.isArray(answers[key])) {
      const old = answers[key];
      if (old.includes(id)) next = old.filter((v) => v !== id);
      else if (old.length < MAX_PICK[key]) next = [...old, id];
      else {
        setStatusText("Choose up to " + MAX_PICK[key] + " for this question. Deselect one to add another.");
        return;
      }
    } else {
      next = answers[key] === id ? "" : id;
    }
    setState({ answers: { ...answers, [key]: next } });
    setStatusText("");
    if (key === "topics") setSpecialtyTick((t) => t + 1);
  };

  const addSpecialty = (id) => {
    const topics = stRef.current.answers.topics;
    if (opts("topics").some((o) => o.id === id) && !topics.includes(id) && topics.length < MAX_PICK.topics) {
      setState({ answers: { ...stRef.current.answers, topics: [...topics, id] } });
      setStatusText("");
      setSpecialtyTick((t) => t + 1);
    }
  };

  // Use the (edited) profile text to fill in the answers; false when it shows no clear signal.
  const captureReview = () => {
    const text = localRef.current.text.slice(0, 4000);
    setLocal({ text });
    const profile = detect(text);
    if (!hasSignals(profile)) return null;
    return { ...stRef.current.answers, role: profile.role, skills: profile.skills, audiences: profile.audiences, sectors: profile.sectors, topics: profile.topics };
  };

  const importURL = async () => {
    const url = localRef.current.url.trim();
    const consent = Boolean(localRef.current.consent);
    setLocal({ url, consent });
    if (!validURL(url)) {
      setStatusText("Enter your full https://www.linkedin.com/in/ profile URL.");
      viewRef.current?.querySelector("#mt-url")?.focus();
      return;
    }
    if (!consent) {
      setStatusText("Confirm this is your own profile and agree to the import.");
      viewRef.current?.querySelector("#mt-consent")?.focus();
      return;
    }
    if (localRef.current.busy) return;
    setLocal({ busy: true });
    draw(false);
    setStatusText("Looking for publicly available professional details…");
    const request = new AbortController();
    activeRequest.current = request;
    const responseWindow = catalog.importMode === "apify" ? 55000 : 14000;
    const timeout = setTimeout(() => request.abort(), responseWindow);
    const stale = () => activeRequest.current !== request || !mounted.current || stRef.current.phase !== "profile";
    try {
      const response = await soloFetch("/api/profile-import", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ url, consent: true }),
        signal: request.signal,
      });
      const payload = await response.json().catch(() => ({}));
      if (stale()) return;
      setLocal({ busy: false });
      if (response.ok && payload.ok && typeof payload.text === "string" && payload.text.trim()) {
        setLocal({ text: payload.text.trim().slice(0, 4000), source: String(payload.source || "LinkedIn") });
        setState({ phase: "review" });
        draw();
        return;
      }
      setLocal({ mode: "paste" });
      draw(false);
      setStatusText(IMPORT_MESSAGES[payload.reason] || "The import did not return a profile. Paste professional details below to continue.");
      setFocusId("mt-bio");
    } catch {
      if (stale()) return;
      setLocal({ busy: false, mode: "paste" });
      draw(false);
      setStatusText("The import could not finish. Paste your professional details below and continue here.");
      setFocusId("mt-bio");
    } finally {
      clearTimeout(timeout);
      if (activeRequest.current === request) activeRequest.current = null;
    }
  };

  const act = (action) => {
    const state = stRef.current;
    if (action === "quiz" || action === "edit") {
      setState({ phase: "quiz", step: 0 });
      draw();
    } else if (action === "profile") {
      setState({ phase: "profile" });
      setLocal({ mode: "url" });
      draw();
    } else if (action === "method") {
      backToMethod();
    } else if (action === "back") {
      if (state.step > 0) {
        setState({ step: state.step - 1 });
        draw();
      } else backToMethod();
    } else if (action === "next") {
      setState({ step: Math.min(2, state.step + 1) });
      draw();
    } else if (action === "finish") {
      finishWith(state.answers);
    } else if (action === "redo") {
      const next = setState({ answers: base(), remember: false, step: 0 });
      persist(next);
      backToMethod();
    } else if (action === "use-url" || action === "use-paste") {
      if (localRef.current.busy) {
        activeRequest.current?.abort();
        activeRequest.current = null;
        setLocal({ busy: false });
      }
      setLocal({ mode: action === "use-url" ? "url" : "paste" });
      draw(false);
    } else if (action === "import") {
      importURL();
    } else if (action === "preview-text") {
      const text = localRef.current.text.trim().slice(0, 4000);
      setLocal({ text });
      if (!text) {
        setStatusText("Add a few lines about your role, skills or customers first.");
        viewRef.current?.querySelector("#mt-bio")?.focus();
        return;
      }
      setLocal({ source: "paste" });
      setState({ phase: "review" });
      draw();
    } else if (action === "back-profile") {
      setState({ phase: "profile" });
      setLocal({ mode: localRef.current.source === "paste" ? "paste" : "url" });
      draw();
    } else if (action === "accept-profile" || action === "profile-quiz") {
      const answers = captureReview();
      if (!answers || action === "profile-quiz") {
        if (answers) setState({ answers });
        wipeRaw();
        setState({ phase: "quiz", step: 0 });
        draw();
        if (!answers) setStatusText("Your excerpt did not identify a clear work signal. Choose a role or strength to build your list.");
        return;
      }
      setState({ answers });
      finishWith(answers);
    }
  };

  const save = (id) => {
    const on = toggleSave(id);
    notify(on ? "Saved to your shortlist" : "Removed from your shortlist");
  };

  const changeRemember = (checked) => {
    const next = setState({ remember: checked });
    if (!persist(next)) {
      setState({ remember: false });
      setStatusText("Your browser could not save these preferences. You can still use your matches here.");
    } else {
      notify(next.remember ? "Matching preferences saved on this device" : "Remembered matching preferences removed");
    }
  };

  let body;
  if (st.phase === "intro") body = <Intro onAction={act} />;
  else if (st.phase === "quiz") body = <Quiz step={st.step} answers={st.answers} specialtiesRef={specialtiesRef} onChoose={setChoice} onAdd={addSpecialty} onAction={act} />;
  else if (st.phase === "profile") body = <ProfileEntry local={local} provider={catalog.importMode} onLocal={setLocal} onAction={act} />;
  else if (st.phase === "review") body = <ReviewProfile local={local} onLocal={setLocal} onAction={act} />;
  else body = <Results answers={st.answers} remember={st.remember} onAction={act} onRemember={changeRemember} onSave={save} notify={notify} />;

  return (
    <div className="mt-wrap wrap" ref={viewRef}>
      <div className="mt-crumb">
        <a href="#/">Solo Index</a>
        <span>/</span>
        <span>Find my 10</span>
      </div>
      {body}
      <p className="mt-status" role="status" aria-live="polite" data-mt-status hidden={!status}>
        {status}
      </p>
    </div>
  );
}
