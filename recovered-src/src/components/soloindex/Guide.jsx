import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { Icon, copyText } from "./common.jsx";
import { soloFetch } from "./api.js";
import { useSolo } from "./SoloContext.js";

const STORAGE = "solo-index-field-guide-v1";
const weeks = [
  {
    title: "Find the buyer", hours: "6–8 hours", timing: "Days 1–7", output: "Five interview notes, one narrow offer and a paid pilot invitation.",
    tasks: [
      ["Recruit five people with the exact problem.", "Start with a reachable community, supplier or colleague. Ask who last handled this job and request a 15-minute call. Log refusals as well as replies."],
      ["Watch one real instance of the job.", "Ask “Can you show me the last time this happened?” Record the trigger, current workaround, frequency, buyer and consequence. Get permission before saving examples."],
      ["Offer a small result at a real price.", "Write a one-paragraph offer with the input, promised output, delivery date and price. Ask for a paid pilot or a refundable deposit with clear terms."],
    ],
    pass: "At least three independent buyers describe the same recent pain and two agree to a dated pilot at the stated price.",
    fail: "If nobody commits, change one thing: either the buyer or the job. Run five fresh interviews before building.",
  },
  {
    title: "Deliver by hand", hours: "8–10 hours", timing: "Days 8–14", output: "Two paid deliveries, a baseline and a tiny set of examples for testing.",
    tasks: [
      ["Deliver the result manually for two buyers.", "Use their real input with permission. Time the full job, including cleanup, checking and answering questions. Keep the first drafts and the accepted results."],
      ["Make a ten-case quality test.", "Cover five normal inputs, three incomplete ones and two awkward edge cases. Write what a good output must preserve and when the tool should ask a person."],
      ["Calculate cash contribution per delivery.", "Subtract inference, storage, payment fees and variable human review from price. Track your own minutes separately. Ask each buyer to schedule the next use."],
    ],
    pass: "Two customers pay and accept the delivered result. At least one books another use or introduces a buyer with the same problem.",
    fail: "If people pay but reject the output, repair the delivery. If they praise it but do not pay, revisit the offer before automating.",
  },
  {
    title: "Ship one workflow", hours: "10–12 hours", timing: "Days 15–21", output: "One live workflow with a retry path, an event log and a founder approval step.",
    tasks: [
      ["Build the part buyers already used.", "Choose the smallest repeated action. Use a form, a database, one model call with a structured output, a review screen and a delivery link. Start with test records."],
      ["Break it on purpose.", "Replay the ten cases, upload the same input twice, revoke access and interrupt a request. Verify a retry cannot double-send, duplicate charges or cross customer accounts."],
      ["Have three people use it unassisted.", "Give each a fresh start and observe. Measure time to the first useful result, correction rate, model spend and founder support minutes. Fix the biggest shared obstacle."],
    ],
    pass: "Three users reach the intended result, at least two unassisted. All critical quality cases pass, and there is a working fallback for failed deliveries.",
    fail: "If people cannot reach the result, stop adding features. Fix the first broken step, rerun the same cases and repeat the observation.",
  },
  {
    title: "Buy a signal", hours: "7–9 hours", timing: "Days 22–28", output: "One channel test, a cohort ledger and a written keep, change or stop decision.",
    tasks: [
      ["Test one channel inside the dossier budget.", "Choose one buyer, one landing page and two creative openings. Put a real price and a sample output above the call to action. Tag each visit through activation and payment."],
      ["Compare paid customers with the manual cohort.", "Track spend, paying customers, refunds, repeat use and support minutes. Record which people returned without personal follow-up. Avoid treating clicks as sales."],
      ["Make a decision and book the next review.", "Write the spend, result, strongest objection and one proposed change. Schedule a follow-up one full usage cycle later if the product is monthly or seasonal."],
    ],
    pass: "As a starting gate, acquire two paying customers in the channel test, see one repeat use when due, and model CAC payback inside three months of gross contribution.",
    fail: "Pause acquisition if the limit is reached without evidence. With thin volumes or a long buying cycle, label the result inconclusive and interview lost buyers before retesting.",
  },
];
const roles = [
  {
    name: "Research", icon: "compass", job: "Find the weakest assumption", input: "Buyer notes, source links and the current offer", output: "Evidence ledger and next five interview questions",
    instruction: "You are my customer research analyst. Extract the customer’s actual last occurrence, workload, workaround, payer and switching cost. Separate direct observation, customer opinion and our hypothesis. For any web evidence, give the original URL, date and exact metric definition. Compare two real alternatives and one manual workaround. Return a compact evidence ledger, the single weakest assumption, five non-leading interview questions and one test with a numerical pass/fail rule. If a fact is missing write unknown. Do not invent interviews, market counts or quotations. I approve all participant contact and source claims.",
  },
  {
    name: "Product", icon: "layers", job: "Build one testable change", input: "Approved requirement, sample inputs and observed failures", output: "Small implementation brief, fixtures and rollback plan",
    instruction: "You are my product engineer. Convert the one repeated customer failure into a small change a single founder can review. Map trigger, permissions, input schema, model task, deterministic checks, review screen, delivery and retry path. Provide the minimum data fields and a ten-case test table with expected outputs. Cover duplicates, missing permission and interrupted delivery. Preserve accepted examples. Return one implementation slice, risks, acceptance checks, unit-cost estimate and a rollback step. Use synthetic records for examples. I review code, data access and external effects before deployment.",
  },
  {
    name: "Growth", icon: "target", job: "Test one paid acquisition claim", input: "Approved evidence, target buyer, price and spending cap", output: "Two ad scripts, test ledger and decision rule",
    instruction: "You are my acquisition analyst. Work within the stated test budget and one channel. Make two 15-second scripts with different openings, the same actual product demonstration, an honest call to action and matching landing-page copy. Specify audience, exclusions, daily pacing, campaign tags and tracking from visit to paid activation. Separate observed claims from proposed benefits. Calculate CAC and payback using gross contribution, showing every assumption. Return the creative matrix, tracking events and a stop/revise rule for weak results. Do not invent testimonials, outcomes or competitor figures. I approve spend, creative rights and publication.",
  },
  {
    name: "Customer success", icon: "users", job: "Get each buyer to the first useful result", input: "Product limits, redacted tickets and activation events", output: "Response drafts, an escalation queue and one product fix",
    instruction: "You are my customer success lead. For each redacted ticket, identify the blocked step and cite the approved product documentation supporting your answer. Draft a short reply, propose a reversible next step and classify urgency. Put billing disputes, privacy requests, safety questions, missing knowledge and repeated failures in a human queue. Write a three-step onboarding message centered on the activation event and propose one product improvement related to recurring tickets. Return drafts, escalation owner and a weekly review metric. If a claim is unsupported ask for the missing source. I authorize any message, refund, account change or deletion.",
  },
];
const references = [
  ["Paul Graham", "Do Things That Don’t Scale", "Use manual recruitment and hands-on delivery to learn what the first customers need.", "https://www.paulgraham.com/ds.html"],
  ["Strategyzer", "Validate Your Ideas with the Test Card", "Set the hypothesis, experiment, measurement and success condition before the test.", "https://www.strategyzer.com/library/validate-your-ideas-with-the-test-card"],
  ["Rahul Vohra", "How Superhuman Built an Engine to Find Product Market Fit", "Study the users who would miss the product and investigate what holds other users back.", "https://review.firstround.com/how-superhuman-built-an-engine-to-find-product-market-fit/"],
];
const workshopPicks = [
  [2, "Gita in Two Minutes", "A cited verse and a short reflection give readers a daily ritual. The first test is whether they trust the interpretation enough to return."],
  [16, "CAT Logic Replay", "One exam creates a natural practice cycle. Candidates can revisit a missed deduction and try another set before their test date."],
  [20, "App Carousel Workshop", "An app marketer can tag each creative and follow it through to installs. That makes a paid test easier to evaluate."],
];
const checkpoints = [
  ["Day 30", "Find a repeatable buyer source", "For B2B, track qualified conversations that become deposits. For consumer apps, track the path from one creative to installs and first purchases."],
  ["Day 60", "Find the return event", "For B2B, count accounts using the workflow again on the next real job. For consumers, look at the share of each signup cohort returning when the habit is due."],
  ["Day 90", "Check the economics", "For B2B, compare renewals, human support time and contribution per account. For consumers, compare repeat purchases, refunds, platform fees and acquisition cost by cohort."],
];
const rhythm = [
  ["Monday", "30 min", "Read the previous cohort. Choose one constraint and write the week’s test before changing the product."],
  ["Daily", "30 min", "Review failed jobs, spend and escalations. Speak to one customer or observe one real use."],
  ["Friday", "60 min", "Check paid conversions, repeat use, cash contribution and founder minutes. Record the decision and the next review date."],
];

const PUBLIC_BRIEF = "Using the public idea brief. Full access adds the playbook’s execution details.";

function loadGuide() {
  try {
    const s = JSON.parse(localStorage.getItem(STORAGE)) || {};
    return { id: Number(s.id) || 0, ideas: s.ideas && typeof s.ideas === "object" ? s.ideas : {} };
  } catch {
    return { id: 0, ideas: {} };
  }
}
function saveGuide(state) {
  try {
    localStorage.setItem(STORAGE, JSON.stringify(state));
  } catch {
    /* The sprint remains usable in memory. */
  }
}
const safeText = (input) => (typeof input === "string" ? input : "");

const pickIdea = (items, id) => items.find((x) => Number(x.id) === id) || items.find((x) => x.sample) || items[0];
const doneFor = (guide, ideaId) => {
  const list = guide.ideas[String(ideaId)];
  return new Set(Array.isArray(list) ? list.filter((k) => /^w[0-3]t[0-2]$/.test(k)) : []);
};
const firstOpenWeek = (done) => {
  const i = weeks.findIndex((wk, wi) => wk.tasks.some((_, ti) => !done.has("w" + wi + "t" + ti)));
  return i === -1 ? 3 : i;
};

// The text the agent starts with: the role's brief plus whatever we know about the selected idea.
function basePrompt(idea, roleIndex, rich) {
  const role = roles[roleIndex];
  const lines = [role.instruction, "", "PROJECT CONTEXT", "Idea: " + idea.title, "Buyer: " + safeText(idea.buyer), "Promise: " + safeText(idea.pitch), "Modeled price: US$" + idea.price + " per " + idea.unit + " per month."];
  if (rich) {
    lines.push("Wedge: " + safeText(rich.wedge), "Activation metric: " + safeText(rich.metric));
    if (roleIndex === 0) lines.push("Pilot tests: " + (rich.validation || []).join(" "), "Research sources: " + (rich.sources || []).map((s) => s.name + " " + s.url).join(" | "));
    if (roleIndex === 1) lines.push("Implementation notes: " + (rich.build || []).join(" "), "Main risk: " + safeText(rich.risk));
    if (roleIndex === 2) lines.push("Test channel: " + safeText(rich.ads?.channel), "Ad experiment: " + safeText(rich.ads?.test), "Budget ceiling: " + (rich.budget || []).map((a) => a[0] + " $" + a[1]).join(", ") + ".");
    if (roleIndex === 3) {
      const cs = (rich.agents || []).find((a) => /success|support/i.test(a.role));
      lines.push("Offer: " + safeText(rich.offer), "Support handoff: " + (cs ? [cs.input, cs.action, cs.gate].join(" ") : safeText(rich.risk)));
    }
  }
  lines.push("", "MY INPUTS", "[Paste approved, redacted " + role.input.toLowerCase() + " here.]", "", "DELIVERABLE", role.output + ". Mark all unverified assumptions.");
  return lines.join("\n");
}

function WorkshopPicks() {
  return (
    <section className="gd-workshop" aria-labelledby="gd-workshop-title">
      <div className="gd-workshop-head">
        <div>
          <span className="gd-kicker">Workshop shortlist</span>
          <h2 id="gd-workshop-title">Vaibhav’s three starting picks</h2>
        </div>
        <a href="#/match">Find my personal match</a>
      </div>
      <p>
        Vaibhav Sisinty highlighted these three categories in <cite>20 Micro-Products Worth Building</cite> (pp. 3–4). This editorial shortlist is a starting point. Your personal match uses your skills and the buyers you can reach.
      </p>
      <div className="gd-pick-grid">
        {workshopPicks.map(([id, title, reason]) => (
          <a key={id} className="gd-workshop-pick" href={"#/idea/" + id}>
            <span className="gd-pick-title">
              <small>№ {String(id).padStart(2, "0")}</small>
              <strong>{title}</strong>
            </span>
            <span>{reason}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

function FollowThrough() {
  return (
    <details className="gd-follow">
      <summary>
        <strong>After the sprint</strong>
        <span>30 / 60 / 90 days</span>
        <Icon name="chevron" size={16} />
      </summary>
      <div className="gd-follow-inner">
        <p>Count from your first interview. Adapted from Vaibhav’s workshop review rhythm (p. 8). Page 50 distinguishes revenue estimates from verified figures. Use your own cohort records for the decision.</p>
        <div className="gd-checkpoint-list">
          {checkpoints.map(([when, title, body]) => (
            <div key={when}>
              <span className="gd-kicker">{when}</span>
              <div>
                <b>{title}</b>
                <p>{body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </details>
  );
}

function WeekPanel({ week, weekIndex, done, onToggle }) {
  return (
    <div className="gd-week-panel" data-week-content>
      <div className="gd-week-head">
        <div>
          <span className="gd-kicker">{week.timing}</span>
          <h3>{week.title}</h3>
        </div>
        <span className="gd-time">
          <Icon name="clock" size={16} />
          {week.hours}
        </span>
      </div>
      <p className="gd-output">
        <b>Finish with</b> {week.output}
      </p>
      <div className="gd-checks">
        {week.tasks.map(([title, desc], ti) => {
          const k = "w" + weekIndex + "t" + ti;
          return (
            <label key={k} className="gd-task">
              <input type="checkbox" data-task={k} checked={done.has(k)} onChange={(e) => onToggle(k, e.target.checked)} />
              <span>
                <strong>{title}</strong>
                <small>{desc}</small>
              </span>
            </label>
          );
        })}
      </div>
      <div className="gd-gates">
        <div>
          <strong>Proceed when</strong>
          <p>{week.pass}</p>
        </div>
        <div>
          <strong>If it falls short</strong>
          <p>{week.fail}</p>
        </div>
      </div>
    </div>
  );
}
WeekPanel.propTypes = {
  week: PropTypes.object.isRequired,
  weekIndex: PropTypes.number.isRequired,
  done: PropTypes.instanceOf(Set).isRequired,
  onToggle: PropTypes.func.isRequired,
};

function GuideBody({ items }) {
  const { catalog, openAccess, notify } = useSolo();
  const [guide, setGuide] = useState(loadGuide);
  const [selectedWeek, setSelectedWeek] = useState(() => firstOpenWeek(doneFor(guide, pickIdea(items, guide.id).id)));
  const [roleIndex, setRoleIndex] = useState(0);
  const [edits, setEdits] = useState({});
  const [fetched, setFetched] = useState({ key: "", record: null });
  const editor = useRef(null);

  const idea = pickIdea(items, guide.id);
  const available = Boolean(catalog.unlocked || catalog.owner || idea.sample);
  const done = doneFor(guide, idea.id);
  const role = roles[roleIndex];
  const week = weeks[selectedWeek];

  // The selected playbook's execution details (full access only). A stale answer is ignored.
  const fetchKey = idea.id + ":" + available;
  useEffect(() => {
    if (!available) return undefined;
    let stale = false;
    const controller = new AbortController();
    (async () => {
      try {
        const result = await soloFetch("/api/idea/" + Number(idea.id), { signal: controller.signal });
        if (!result.ok) throw new Error("unavailable");
        const record = await result.json();
        if (!stale) setFetched({ key: fetchKey, record });
      } catch {
        if (!stale) setFetched({ key: fetchKey, record: null });
      }
    })();
    return () => {
      stale = true;
      controller.abort();
    };
  }, [available, idea.id, fetchKey]);

  const settled = available && fetched.key === fetchKey;
  const rich = settled ? fetched.record : null;
  const detailStatus = !available
    ? PUBLIC_BRIEF
    : !settled
      ? "Loading playbook inputs…"
      : rich
        ? "Includes execution details from the selected playbook."
        : "Using the public brief. Reselect this idea to retry the full context.";

  const promptKey = idea.id + ":" + roleIndex;
  const promptText = edits[promptKey] ?? basePrompt(idea, roleIndex, rich);

  const changeIdea = (value) => {
    const next = items.find((x) => Number(x.id) === Number(value));
    if (!next) return;
    const nextGuide = { ...guide, id: Number(next.id) };
    saveGuide(nextGuide);
    setGuide(nextGuide);
    setSelectedWeek(firstOpenWeek(doneFor(nextGuide, next.id)));
  };
  const toggleTask = (k, checked) => {
    const next = new Set(done);
    if (checked) next.add(k);
    else next.delete(k);
    const nextGuide = { ...guide, ideas: { ...guide.ideas, [String(idea.id)]: Array.from(next) } };
    saveGuide(nextGuide);
    setGuide(nextGuide);
  };
  const resetPrompt = () => {
    setEdits((prev) => {
      const next = { ...prev };
      delete next[promptKey];
      return next;
    });
  };
  const copyPrompt = async () => {
    const copied = await copyText(editor.current ? editor.current.value : promptText);
    if (copied) {
      notify("Agent prompt copied.");
    } else {
      if (editor.current) {
        editor.current.focus();
        editor.current.select();
      }
      notify("Prompt selected. Use your device’s copy command.");
    }
  };

  return (
    <div className="guide-page">
      <section className="gd-mast">
        <div className="gd-shell gd-mast-inner">
          <div className="gd-mast-copy">
            <span className="gd-kicker">Founder field guide</span>
            <h1>
              From idea to
              <br />
              <em>paid pilot.</em>
            </h1>
            <p>A four-week working sprint for one founder. Choose a playbook, test it with real buyers and give your AI agents a precise job to do.</p>
          </div>
          <div className="gd-mast-panel">
            <span className="gd-kicker">The working target</span>
            <strong>2 paid pilots</strong>
            <span>One buyer, one job and a result you can deliver by hand.</span>
            <div className="gd-mast-meta">
              <b>4 weeks</b>
              <b>31–39 hours</b>
              <b>$1k ceiling</b>
            </div>
          </div>
        </div>
      </section>
      <div className="gd-shell gd-body">
        <section className="gd-selector" aria-label="Active playbook">
          <div>
            <label className="gd-kicker" htmlFor="guide-playbook">Your active playbook</label>
            <select id="guide-playbook" value={idea.id} onChange={(e) => changeIdea(e.target.value)}>
              {items.map((x) => (
                <option key={x.id} value={Number(x.id)}>
                  {x.title + (x.sample ? " · Sample" : "")}
                </option>
              ))}
            </select>
          </div>
          <div className="gd-selected-desc">
            <b data-selected-title>{idea.title}</b>
            <p data-selected-pitch>{idea.pitch}</p>
            <a data-idea-link href={"#/idea/" + idea.id}>
              Read playbook <Icon name="external" size={15} />
            </a>
          </div>
        </section>

        <WorkshopPicks />

        <section className="gd-evening">
          <div>
            <span className="gd-kicker">Your first evening · 60 minutes</span>
            <h2>Start with one conversation.</h2>
          </div>
          <ol>
            <li><b>10 min</b><span>Write the buyer, the last time the problem occurred and the smallest deliverable you could sell.</span></li>
            <li><b>20 min</b><span>List ten reachable prospects. Send three personal invitations to discuss the last time they did the job.</span></li>
            <li><b>30 min</b><span>Make one sample with invented data. Leave room in your calendar for the first two interviews.</span></li>
          </ol>
        </section>

        <section className="gd-section" aria-labelledby="gd-sprint-title">
          <div className="gd-heading">
            <div>
              <span className="gd-kicker">Execution plan</span>
              <h2 id="gd-sprint-title">The four-week sprint</h2>
            </div>
            <div className="gd-progress">
              <small data-progress-count>{done.size} of 12 tasks</small>
              <progress max="12" value={done.size} data-guide-progress aria-label="Sprint task completion" />
            </div>
          </div>
          <p className="gd-intro">Use these as starting gates. If your playbook specifies a different threshold or a longer buying cycle, record that decision before the test. Progress saves in this browser for each idea.</p>
          <div className="gd-sprint">
            <div className="gd-week-nav" aria-label="Choose a sprint week">
              {weeks.map((wk, i) => (
                <button key={wk.title} type="button" data-week={i} aria-pressed={i === selectedWeek} onClick={() => setSelectedWeek(i)}>
                  <span>Week {i + 1}</span>
                  <b>{wk.title}</b>
                  <small>{wk.tasks.filter((_, ti) => done.has("w" + i + "t" + ti)).length}/3</small>
                </button>
              ))}
            </div>
            <WeekPanel week={week} weekIndex={selectedWeek} done={done} onToggle={toggleTask} />
          </div>
        </section>

        <section className="gd-agent-zone" aria-labelledby="gd-agent-title">
          <div className="gd-heading">
            <div>
              <span className="gd-kicker">Solo operations</span>
              <h2 id="gd-agent-title">Your agent workbench</h2>
            </div>
          </div>
          <p className="gd-intro">Choose a role, edit its instructions, then copy them into your preferred AI tool. Add your own redacted inputs where indicated. You approve actions involving customers or money.</p>
          <div className="gd-role-nav" aria-label="Choose agent role">
            {roles.map((r, i) => (
              <button key={r.name} type="button" data-role={i} aria-pressed={i === roleIndex} onClick={() => setRoleIndex(i)}>
                <Icon name={r.icon} size={17} />
                {r.name}
              </button>
            ))}
          </div>
          <div className="gd-agent-grid">
            <div className="gd-agent-brief">
              <span className="gd-kicker">Assignment</span>
              <h3 data-agent-job>{role.job}</h3>
              <dl>
                <dt>Inputs</dt>
                <dd data-agent-input>{role.input}</dd>
                <dt>Deliverable</dt>
                <dd data-agent-output>{role.output}</dd>
              </dl>
              <p className="gd-context" data-context-status>{detailStatus}</p>
              <button type="button" className="gd-access" data-idea-gate hidden={available} onClick={() => openAccess()}>
                Unlock full inputs
              </button>
            </div>
            <div className="gd-editor">
              <label htmlFor="guide-editor" data-guide-editor-label>{role.name} agent instructions</label>
              <textarea
                id="guide-editor"
                data-guide-editor
                ref={editor}
                spellCheck={false}
                value={promptText}
                onChange={(e) => {
                  const value = e.target.value;
                  setEdits((prev) => ({ ...prev, [promptKey]: value }));
                }}
              />
              <div className="gd-editor-actions">
                <button type="button" data-reset-prompt onClick={resetPrompt}>Restore default</button>
                <button type="button" className="gd-copy" data-copy-prompt onClick={copyPrompt}>
                  <Icon name="copy" size={16} /> Copy prompt
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="gd-section" aria-labelledby="gd-rhythm">
          <div className="gd-heading">
            <div>
              <span className="gd-kicker">After launch</span>
              <h2 id="gd-rhythm">A week you can repeat</h2>
            </div>
          </div>
          <div className="gd-rhythm">
            {rhythm.map(([day, time, desc]) => (
              <article key={day}>
                <span className="gd-kicker">{time}</span>
                <h3>{day}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </section>

        <FollowThrough />

        <section className="gd-sources">
          <h2>Method notes</h2>
          <p>Three firsthand accounts behind the approach. The sprint hours and decision gates above are proposed workshop targets.</p>
          {references.map(([who, title, desc, url]) => (
            <a key={url} href={url} target="_blank" rel="noopener noreferrer">
              <span>
                <small>{who}</small>
                <b>{title}</b>
                <span>{desc}</span>
              </span>
              <Icon name="external" size={17} />
            </a>
          ))}
        </section>
      </div>
    </div>
  );
}
GuideBody.propTypes = { items: PropTypes.array.isRequired };

export default function Guide() {
  const { catalog, setTitle } = useSolo();
  useEffect(() => {
    setTitle("Founder field guide");
  }, [setTitle]);
  const items = catalog.items || [];
  if (!items.length) {
    return (
      <section className="guide-page wrap">
        <h1>Founder field guide</h1>
        <p>The playbook catalog is unavailable. Reload the index and try again.</p>
      </section>
    );
  }
  return <GuideBody items={items} />;
}
