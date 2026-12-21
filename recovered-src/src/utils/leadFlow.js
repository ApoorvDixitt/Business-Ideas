/**
 * Homepage lead flow, same API calls as the application form (application_service):
 *   1. email, name and phone submitted -> POST /leads
 *   2. every answer                    -> POST /leads/form/responses
 *   3. last answer                     -> PATCH /leads/application/completed, then redirect
 * Nothing here is secret: /leads needs no service token, the answers use the token POST /leads returns.
 */

export const LEAD_FORM_ID = 16721;
// Set VITE_FORM_API_URL and VITE_LEAD_ROUTING_URL in .env and in the build workflows (no defaults here).
const API = String(import.meta.env.VITE_FORM_API_URL || "").replace(/\/+$/, "");
const ROUTING_API = String(import.meta.env.VITE_LEAD_ROUTING_URL || "").replace(/\/+$/, "");
const LEARNERS_URL = "https://learners.outskill.com/dashboard/learn";

const UUID_KEY = "outskill.lead.uuid";
const TOKEN_KEY = "outskill.lead.token";
const TRACKING_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "utm_adset", "campaign_id", "gclid", "fbclickid"];
const BUMP_OFFER = "[[BUMP_OFFER]]";

const read = (k) => { try { return sessionStorage.getItem(k) || ""; } catch { return ""; } };
const write = (k, v) => { try { sessionStorage.setItem(k, v); } catch { /* storage can be blocked */ } };

/** One id per visit: kept in sessionStorage so a refresh keeps the same lead session. */
export function getLeadUUID() {
  let id = read(UUID_KEY);
  if (!id) {
    id = crypto.randomUUID();
    write(UUID_KEY, id);
  }
  return id;
}
const getToken = () => read(TOKEN_KEY);

function trackingParams() {
  const out = {};
  try {
    const p = new URLSearchParams(window.location.search);
    TRACKING_KEYS.forEach((k) => {
      const v = p.get(k);
      if (!v) return;
      out[k] = k === "campaign_id" ? Number(v) || undefined : v.slice(0, 500);
    });
    // Meta puts its click id in the address as `fbclid`; the backend reads it as `fbclickid`.
    if (!out.fbclickid) {
      const fb = p.get("fbclid");
      if (fb) out.fbclickid = fb.slice(0, 500);
    }
  } catch { /* ignore */ }
  return out;
}

async function request(path, options) {
  if (!API) throw new Error("VITE_FORM_API_URL is not set.");
  const res = await fetch(`${API}${path}`, options);
  let data = null;
  try { data = await res.json(); } catch { /* not json */ }
  if (!res.ok) {
    const err = new Error((data && (data.message || data.error)) || `Request failed (${res.status})`);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

let pendingCreate = null; // the in-flight POST /leads, so a later one never races ahead of it

/** Creates (or, for the same leadUUID, re-points) the lead. phone must include the country code, e.g. +919876543210. */
export function createLead({ name, email, phone, formId = LEAD_FORM_ID, utmAdset }) {
  const run = async () => {
    const data = await request(`/leads?formId=${formId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: String(name).slice(0, 50), email: email.trim(), phone, leadUUID: getLeadUUID(), ...trackingParams(), ...(utmAdset ? { utm_adset: utmAdset } : {}) }),
    });
    if (data && data.token) write(TOKEN_KEY, data.token);
    return data;
  };
  pendingCreate = (pendingCreate || Promise.resolve()).catch(() => {}).then(run);
  return pendingCreate;
}

/** Waits for any lead creation still running (used before saving answers). */
export const leadReady = () => (pendingCreate || Promise.resolve()).catch(() => {});

export const fetchQuestionFlow = (formId = LEAD_FORM_ID) => request(`/forms/${formId}/questionflow`);

export async function fetchConditionalQuestions(optionIds, formId = LEAD_FORM_ID) {
  if (!optionIds.length) return [];
  const qs = optionIds.map((i) => `optionId[]=${i}`).join("&");
  const data = await request(`/forms/${formId}/conditionalquestionflow?${qs}`);
  return Array.isArray(data) ? data : [];
}

/** The questions to show: role question, then its follow-ups, then the extra (conditional) ones, then the rest. */
export function buildQuestions(flow, answers, conditional) {
  if (!flow || !flow.defaultStandardQuestion) return [];
  const pro = flow.defaultStandardQuestion;
  const list = [pro];
  const chosen = answers[pro.formsQuestionIdentityId];
  const f = chosen && (flow.standardQuestionsFlow || []).find((x) => x.optionId === chosen.optionId);
  const bySeq = (a, b) => a.seqNumber - b.seqNumber;
  if (f) list.push(...[...(f.followUpQuestions || [])].sort(bySeq));
  list.push(...(conditional || []));
  list.push(...[...(flow.unconditionalQuestions || [])].sort(bySeq).filter((q) => q.title !== BUMP_OFFER));
  return list;
}

/** Option ids of answered questions that can bring extra questions (Founder, Student, "Coding", ...). */
export function conditionalOptionIds(flow, answers) {
  if (!flow || !flow.defaultStandardQuestion) return [];
  return buildQuestions(flow, answers, [])
    .filter((q) => q.allowConditionality && answers[q.formsQuestionIdentityId] && answers[q.formsQuestionIdentityId].optionId != null)
    .map((q) => answers[q.formsQuestionIdentityId].optionId);
}

const isCustom = (q) => q.questionType === "CUSTOM_CONDITIONAL" || q.questionType === "CUSTOM_UNCONDITIONAL";

/**
 * Saves one answer right away. answer = { optionId, title, otherText }.
 * The answer that completes the form is sent with isFullySubmitted = true (once): the backend then marks the
 * lead fully submitted and fires the completion events (Meta, Google, WebEngage).
 */
export async function saveAnswer(q, answer, isFullySubmitted = false, formId = LEAD_FORM_ID) {
  await leadReady();
  const others = q.allowOthersOption && String(answer.title).trim().toLowerCase() === "others";
  const text = others ? `OthersValue:${(answer.otherText || "").trim()}` : answer.title;
  // like the application form: standard questions keep their option id, custom ones are stored by text only
  const body = {
    questionId: q.id,
    formsQuestionIdentityId: q.formsQuestionIdentityId,
    questionType: q.questionType,
    questionCategory: q.questionCategory,
    responses: [text],
    optionIds: isCustom(q) ? [] : [Number(answer.optionId)],
    IsFullySubmitted: Boolean(isFullySubmitted),
  };
  return request(`/leads/form/responses?formId=${formId}&leadUUID=${getLeadUUID()}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "gs-forms-user-auth-token": getToken() },
    body: JSON.stringify(body),
  });
}

/** Forgets the lead session, so the next sign-up in this tab starts with a new leadUUID. */
function clearLead() {
  try {
    sessionStorage.removeItem(UUID_KEY);
    sessionStorage.removeItem(TOKEN_KEY);
  } catch { /* storage can be blocked */ }
}

/** Marks the form finished and returns where to send the visitor. */
export async function completeAndGetRedirect(formId = LEAD_FORM_ID) {
  const uuid = getLeadUUID();
  try {
    await request(`/leads/application/completed?leadUUID=${encodeURIComponent(uuid)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", "gs-forms-user-auth-token": getToken() },
    });
  } catch { /* completion tracking must not block the redirect */ }
  // the form has no redirect of its own, so (like the application form) the routing service decides
  let url = `${LEARNERS_URL}?form_id=${formId}&data_id=${uuid}`;
  try {
    const r = ROUTING_API ? await fetch(`${ROUTING_API}/route-redirect?formId=${formId}&leadUUID=${encodeURIComponent(uuid)}`) : null;
    if (r && r.ok) {
      const d = await r.json();
      if (d && typeof d.redirectUrl === "string" && /^https?:\/\//i.test(d.redirectUrl)) url = d.redirectUrl;
    }
  } catch { /* fall through to the default */ }
  // the sign-up is finished: the next one starts with a new leadUUID
  clearLead();
  return url;
}
