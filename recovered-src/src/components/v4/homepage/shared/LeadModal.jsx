import PropTypes from "prop-types";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  PiBriefcase,
  PiCircleDashed,
  PiCode,
  PiDotsThree,
  PiGraduationCap,
  PiHandshake,
  PiLeaf,
  PiMedal,
  PiMegaphone,
  PiPlant,
  PiRocketLaunch,
  PiShareNetwork,
  PiShuffle,
  PiSquaresFour,
  PiTelevision,
  PiTree,
  PiTreeEvergreen,
  PiTrendUp,
  PiTrophy,
  PiUserGear,
  PiUsersThree,
  PiYoutubeLogo,
} from "react-icons/pi";
import { useIsMobile } from "../../../../hooks/useIsMobile";
import { trackEvent } from "../../../../utils/analytics";
import {
  buildQuestions,
  completeAndGetRedirect,
  LEAD_FORM_ID,
  conditionalOptionIds,
  createLead,
  fetchConditionalQuestions,
  fetchQuestionFlow,
  saveAnswer,
} from "../../../../utils/leadFlow";

// Light theme (white card, dark text, lime button).
const INPUT =
  "h-12 w-full rounded-[8px] border border-black/15 bg-black/[0.03] px-4 text-[16px] leading-[120%] text-v4-ink placeholder:text-v4-ink/35 outline-none transition-[border-color,background-color,box-shadow] duration-150 hover:border-black/30 focus:border-v4-ink focus:bg-white focus:shadow-[0_0_0_1px_#08090a]";
const OPTION =
  "flex min-h-12 w-full items-center rounded-[8px] border border-black/15 bg-black/[0.03] px-4 py-3 text-left text-[16px] leading-[130%] text-v4-ink outline-none transition-[border-color,background-color,box-shadow] duration-150 hover:border-black/40 hover:bg-black/[0.05] focus-visible:border-v4-ink focus-visible:shadow-[0_0_0_1px_#08090a] disabled:cursor-not-allowed disabled:opacity-60";
// Phosphor icon for an answer, matched on its text (the options come from the form API). First match wins.
const OPTION_ICONS = [
  [/salaried|employee|job/i, PiBriefcase],
  [/self.?employed|freelanc/i, PiUserGear],
  [/founder|entrepreneur|business owner/i, PiRocketLaunch],
  [/student/i, PiGraduationCap],
  [/fresher|^0\b/i, PiPlant],
  [/^1\s*-\s*2/i, PiLeaf],
  [/^3\s*-\s*5/i, PiTree],
  [/^5\s*-\s*10/i, PiTreeEvergreen],
  [/^10\s*-\s*15/i, PiMedal],
  [/15\s*\+/i, PiTrophy],
  [/kickstart/i, PiRocketLaunch],
  [/transition/i, PiShuffle],
  [/upskill/i, PiTrendUp],
  [/ads|google|facebook/i, PiMegaphone],
  [/influencer|youtube/i, PiYoutubeLogo],
  [/hotstar|t20|tv/i, PiTelevision],
  [/referral|friend|colleague|family/i, PiUsersThree],
  [/organic|social media|linkedin/i, PiShareNetwork],
  [/partner|agency/i, PiHandshake],
  [/^others?$/i, PiDotsThree],
];
const optionIcon = (title) => (OPTION_ICONS.find(([re]) => re.test(String(title).trim())) || [null, PiCircleDashed])[1];

// "Which AI path aligns with you?": two big boxes side by side instead of a list.
const isPathQuestion = (options) =>
  options.length === 2 && options.some((o) => /^no.?code$/i.test(o.title.trim())) && options.some((o) => /^coding$/i.test(o.title.trim()));
const PATH_BOX = {
  coding: { Icon: PiCode, hint: "Python, minimum 3+ years" },
  "no-code": { Icon: PiSquaresFour, hint: "No-code tools and low-code" },
};
const pathBox = (title) => PATH_BOX[title.trim().toLowerCase().replace(/\s+/g, "-")] || PATH_BOX["no-code"];

const LABEL = "mb-2 block text-[16px] font-medium leading-[140%] text-v4-ink";
const ERROR = "text-[13px] leading-[140%] text-[#c62828]";
const DIAL_CODES = ["+91", "+1", "+44", "+971", "+65", "+61", "+49", "+966"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const IN_MOBILE_RE = /^[6-9]\d{9}$/; // Indian mobile number: 10 digits, starts 6-9
const KB_OPEN_MIN = 100; // px: below this the keyboard counts as closed
const BAR_H = 64; // px: height of the bar above the keyboard
const LABELS = { email: "Email", name: "First name", phone: "Phone" };
const ERR_TEXT = { email: "Enter a valid email address.", name: "Enter your first name." };
const DOWN_ICON = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M8 3v10M3.5 8.5L8 13l4.5-4.5" />
  </svg>
);

/**
 * Popup lead form, in steps:
 *   1. email (when `askEmail`), first name and phone: creates the lead.
 *   2. the form's questions, one per step: every answer is saved the moment it is picked.
 *   3. after the last answer the visitor is sent on to the redirect.
 * On phones a bar above the keyboard walks through the fields (see the keyboard-bar code below); the Back
 * button closes the popup.
 */
export function LeadModal({ open, onClose, askEmail = false, initialEmail = "", title, subtitle, cta, formId = LEAD_FORM_ID, programId }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState(initialEmail);
  const [dial, setDial] = useState("+91");
  const [phone, setPhone] = useState("");
  const [phase, setPhase] = useState("details"); // details | questions | finishing
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [flow, setFlow] = useState(null);
  const [answers, setAnswers] = useState({});
  const [conditional, setConditional] = useState([]);
  const [qIndex, setQIndex] = useState(0);
  const [otherOption, setOtherOption] = useState(null);
  const [otherText, setOtherText] = useState("");
  const emailRef = useRef(null);
  const nameRef = useRef(null);
  const phoneRef = useRef(null);
  const formRef = useRef(null);
  const prevKb = useRef(0);
  const sentRef = useRef(false); // guards auto-submit + a tap on Continue from both submitting
  const isMobile = useIsMobile();
  const [kb, setKb] = useState(0); // height of the on-screen keyboard (phones)
  const [focusKey, setFocusKey] = useState(null); // which field has focus: "email" | "name" | "phone"
  const [fieldErrors, setFieldErrors] = useState({});
  const flaggedRef = useRef(false); // the completing answer was already sent with IsFullySubmitted
  const lastSavedRef = useRef(null); // the last answer saved: { q, answer }

  const questions = useMemo(() => buildQuestions(flow, answers, conditional), [flow, answers, conditional]);
  const current = phase === "questions" ? questions[qIndex] : null;

  // The parent passes a new onClose on every render (the hero re-renders on a timer). Keeping it in a ref
  // stops this effect from re-running, which would pull focus back to the first field while typing.
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onCloseRef.current();
    document.addEventListener("keydown", onKey);
    (askEmail ? emailRef : nameRef).current?.focus();
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, askEmail]);

  // Phones: measure the on-screen keyboard (visualViewport). Listen to resize AND scroll: iOS pans the page on focus.
  useEffect(() => {
    if (!open || !isMobile || !window.visualViewport) return undefined;
    const vv = window.visualViewport;
    let closeTimer = 0;
    let lastH = -1;
    const update = () => {
      const h = Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop));
      if (h === lastH) return;
      lastH = h;
      if (h > KB_OPEN_MIN) {
        // open (or still resizing): follow it at once
        clearTimeout(closeTimer);
        closeTimer = 0;
        setKb(h);
      } else {
        // closed: some keyboards close and re-open when the field type changes (email -> text -> phone),
        // so wait a moment before treating it as closed. Otherwise the popup reflows and the keyboard is lost.
        clearTimeout(closeTimer);
        closeTimer = setTimeout(() => {
          closeTimer = 0;
          const again = Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop));
          setKb(again > KB_OPEN_MIN ? again : 0);
        }, 450);
      }
    };
    update();
    vv.addEventListener("resize", update);
    vv.addEventListener("scroll", update);
    window.addEventListener("resize", update);
    // some Android browsers (Back button, in-app browsers) hide the keyboard without sending any event: also check regularly
    const poll = setInterval(update, 250);
    return () => {
      clearTimeout(closeTimer);
      clearInterval(poll);
      vv.removeEventListener("resize", update);
      vv.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      setKb(0);
    };
  }, [open, isMobile]);

  // Phones: the Back button closes the popup (it is a history step), instead of leaving the page behind it.
  useEffect(() => {
    if (!open || !isMobile) return undefined;
    window.history.pushState({ ...(window.history.state || {}), v4LeadModal: true }, "");
    const onPop = () => onCloseRef.current();
    window.addEventListener("popstate", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      // closed some other way (X, backdrop, finished): take the extra history step away again
      if (window.history.state && window.history.state.v4LeadModal) window.history.back();
    };
  }, [open, isMobile]);

  // Phones: when the keyboard closes (Back / Done) while a field still has focus, let go of the field.
  // Otherwise the popup keeps its keyboard layout (bar, small header) over an empty gap.
  useEffect(() => {
    const was = prevKb.current;
    prevKb.current = kb;
    if (!open || !isMobile) return;
    if (was > KB_OPEN_MIN && kb === 0) {
      const a = document.activeElement;
      if (a && formRef.current && formRef.current.contains(a) && a.matches("input")) a.blur();
    }
  }, [open, isMobile, kb]);

  // Phones: keep the focused field at the top of the visible area, also when the keyboard finishes opening.
  useEffect(() => {
    if (!open || !isMobile || !focusKey) return undefined;
    const t = setTimeout(() => {
      const input = { email: emailRef, name: nameRef, phone: phoneRef }[focusKey]?.current;
      const sc = formRef.current;
      if (!input || !sc) return;
      const field = input.closest("[data-field]") || input;
      const top = field.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop - 12;
      sc.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }, 80);
    return () => clearTimeout(t);
  }, [open, isMobile, focusKey, kb]);

  if (!open) return null;

  const leadEmail = (askEmail ? email : initialEmail).trim();
  const isIN = dial === "+91";
  const order = askEmail ? ["email", "name", "phone"] : ["name", "phone"];
  const valid = {
    email: () => EMAIL_RE.test(leadEmail),
    name: () => name.trim().length > 0,
    phone: () => (isIN ? IN_MOBILE_RE.test(phone) : /^\d{6,15}$/.test(phone)),
  };
  const refs = { email: emailRef, name: nameRef, phone: phoneRef };
  const keyOf = (el) => order.find((k) => refs[k].current === el);

  const setErr = (key, on) => setFieldErrors((p) => ({ ...p, [key]: on }));

  // Focus a field and scroll the form's own scroll area so it sits at the top of the visible part.
  const goTo = (key) => {
    const input = refs[key].current;
    if (!input) return;
    input.focus({ preventScroll: true });
    requestAnimationFrame(() => {
      if (document.activeElement !== input) input.focus({ preventScroll: true });
      const sc = formRef.current;
      if (!sc) return;
      const field = input.closest("[data-field]") || input;
      const top = field.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop - 16;
      sc.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    });
  };

  const runSubmit = async () => {
    const bad = order.find((k) => !valid[k]());
    if (bad) {
      setErr(bad, true);
      goTo(bad);
      return;
    }
    if (sentRef.current) return;
    sentRef.current = true;
    document.activeElement?.blur?.(); // close the keyboard
    setBusy(true);
    setError("");
    try {
      // same leadUUID as any earlier lead: the backend makes a new lead and re-points the uuid to it
      await createLead({ name: name.trim(), email: leadEmail, phone: `${dial}${phone}`, formId });
      trackEvent("Lead details submitted", { device: isMobile ? "mobile" : "desktop", formId, ...(programId ? { programId } : {}) });
      const loaded = flow || (await fetchQuestionFlow(formId));
      setFlow(loaded);
      setQIndex(0);
      setPhase("questions");
    } catch (err) {
      sentRef.current = false; // let them retry
      const fieldMsg = err && err.data && err.data.errors && Object.values(err.data.errors)[0];
      setError(fieldMsg || (err && err.message) || "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };
  const submitDetails = (e) => {
    e?.preventDefault?.();
    return runSubmit();
  };

  const finish = async () => {
    setPhase("finishing");
    // if the last question was skipped, no answer carried the flag yet: send the last saved answer again with it
    if (!flaggedRef.current && lastSavedRef.current) {
      try {
        await saveAnswer(lastSavedRef.current.q, lastSavedRef.current.answer, true, formId);
        flaggedRef.current = true;
      } catch { /* completion must not be blocked by this */ }
    }
    const url = await completeAndGetRedirect(formId);
    window.location.href = url;
  };

  const choose = async (q, opt, other = "") => {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const answer = { optionId: opt.optionId, title: opt.title, otherText: other };
      const nextAnswers = { ...answers, [q.formsQuestionIdentityId]: answer };
      // some answers bring extra questions (Founder, Student, "Coding"), so ask the API again
      const nextConditional = await fetchConditionalQuestions(conditionalOptionIds(flow, nextAnswers), formId);
      // the answer that leaves no question after it completes the form, so it is saved with the flag
      const isLast = qIndex + 1 >= buildQuestions(flow, nextAnswers, nextConditional).length;
      await saveAnswer(q, answer, isLast, formId);
      lastSavedRef.current = { q, answer };
      if (isLast) flaggedRef.current = true;
      setAnswers(nextAnswers);
      setConditional(nextConditional);
      setOtherOption(null);
      setOtherText("");
      if (isLast) await finish();
      else setQIndex(qIndex + 1);
    } catch (err) {
      setError((err && err.message) || "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const skip = async () => {
    setError("");
    if (qIndex + 1 >= questions.length) await finish();
    else setQIndex(qIndex + 1);
  };

  const pick = (q, opt) => {
    if (q.allowOthersOption && opt.title.trim().toLowerCase() === "others") {
      setOtherOption(opt);
      return;
    }
    choose(q, opt);
  };

  // ---- keyboard bar (phones): sits on top of the keyboard, names the next field and moves there
  const kbOpen = isMobile && kb > KB_OPEN_MIN;
  const barVisible = kbOpen && phase === "details" && !!focusKey && !busy;
  const barSpace = barVisible ? kb + BAR_H : 0; // room the popup leaves for the keyboard and the bar
  const curIdx = order.indexOf(focusKey);
  const nextKey = order[curIdx + 1];
  const onPhone = focusKey === "phone";
  const barLabel = onPhone ? "Last step" : `${curIdx + 1} of ${order.length}`;
  const barDisabled = onPhone ? false : focusKey ? !valid[focusKey]() : true;

  const advance = () => {
    if (!focusKey) return;
    if (!valid[focusKey]()) {
      setErr(focusKey, true);
      return;
    }
    if (nextKey) goTo(nextKey);
    else runSubmit();
  };
  const onFormFocus = (e) => {
    const k = keyOf(e.target);
    if (k) setFocusKey(k);
  };
  // moving between fields fires blur before the next focus: wait a tick before deciding nothing is focused
  const onFormBlur = () => {
    setTimeout(() => {
      const a = document.activeElement;
      if (!(a && formRef.current && formRef.current.contains(a) && keyOf(a))) setFocusKey(null);
    }, 100);
  };
  // the return key does what the bar button does
  const onFormKeyDown = (e) => {
    if (!isMobile || e.key !== "Enter") return;
    const k = keyOf(e.target);
    if (!k) return;
    e.preventDefault();
    advance();
  };
  // Picking a suggestion (Android autofill or the keyboard's own chip) makes some phones close the keyboard.
  // Bring it back: re-focus the field, and ask for the keyboard if the browser supports that.
  // Done before the 450ms the layout waits to treat the keyboard as closed, so the popup never reflows.
  const reopenKeyboard = (el) => {
    if (!isMobile || !el) return;
    const keyboardOpen = () => {
      const vv = window.visualViewport;
      return !!vv && window.innerHeight - vv.height - vv.offsetTop > KB_OPEN_MIN;
    };
    [80, 300].forEach((ms) =>
      setTimeout(() => {
        if (!el.isConnected || keyboardOpen()) return;
        el.blur();
        el.focus({ preventScroll: true });
        try {
          navigator.virtualKeyboard?.show?.();
        } catch {
          /* not supported */
        }
      }, ms),
    );
  };
  // a value that arrives in one go (not typed) is a suggestion / autofill pick
  const pickedFromSuggestion = (e, prev) => {
    const t = e.nativeEvent && e.nativeEvent.inputType;
    return (!t || t === "insertReplacementText") && Math.abs(e.target.value.length - prev.length) > 1;
  };
  const onFormAnimationStart = (e) => {
    if (e.animationName !== "v4-autofill-detect") return;
    const k = keyOf(e.target);
    if (k && k !== "phone") reopenKeyboard(e.target);
  };
  const errCls = (k) => (fieldErrors[k] ? " !border-[#c62828]" : "");

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-6 font-fira-sans mobile:items-end mobile:p-0"
      style={barSpace ? { bottom: barSpace } : undefined}
    >
      {/* the browser starts this animation on a field it has just filled (autofill), which is how we notice it */}
      <style>{`@keyframes v4-autofill-detect{from{opacity:1}to{opacity:1}}#v4-lead-email:-webkit-autofill,#v4-lead-name:-webkit-autofill{animation-name:v4-autofill-detect;animation-duration:1ms}`}</style>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[6px]" aria-hidden="true" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="v4-lead-title"
        className="relative z-[100] flex max-h-full w-full max-w-[480px] flex-col overflow-hidden mobile:max-h-[calc(100%-8px)] rounded-[16px] border border-black/10 bg-white text-v4-ink shadow-[0_24px_80px_rgba(0,0,0,.35)] mobile:max-w-none mobile:rounded-b-none mobile:border-x-0 mobile:border-b-0"
      >
        <div className={`flex items-start justify-between gap-6 border-b border-black/[.08] px-8 pt-8 pb-6 mobile:px-6 ${kbOpen ? "mobile:!pt-3 mobile:!pb-2" : "mobile:pt-7"}`}>
          <div>
            <h2 id="v4-lead-title" className={`font-medium leading-[120%] tracking-[-0.01em] ${kbOpen ? "text-[24px] mobile:text-[18px]" : "text-[24px]"}`}>
              {title}
            </h2>
            <p className={`mt-2 text-[16px] leading-[140%] text-v4-ink/60 ${kbOpen ? "mobile:hidden" : ""}`}>{subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className={`-mr-2 grid shrink-0 place-items-center rounded-[8px] text-v4-ink/55 transition-colors duration-150 hover:bg-black/[.06] hover:text-v4-ink ${kbOpen ? "size-10 mobile:size-8" : "size-10 -mt-1"}`}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="m4 4 8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {phase === "details" && (
          <form
            ref={formRef}
            onSubmit={submitDetails}
            onFocus={onFormFocus}
            onBlur={onFormBlur}
            onKeyDown={onFormKeyDown}
            onAnimationStart={onFormAnimationStart}
            noValidate
            className="flex min-h-0 flex-col gap-6 overflow-y-auto overscroll-contain px-8 py-6 mobile:px-6 mobile:pb-[calc(24px+env(safe-area-inset-bottom))]"
          >
            {askEmail && (
              <div data-field>
                <label htmlFor="v4-lead-email" className={LABEL}>
                  Email address <span aria-hidden="true" className="text-[#c62828]">*</span>
                </label>
                <input
                  ref={emailRef}
                  id="v4-lead-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  autoCapitalize="off"
                  spellCheck={false}
                  enterKeyHint="next"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => {
                    if (pickedFromSuggestion(e, email)) reopenKeyboard(e.target);
                    setEmail(e.target.value);
                    setErr("email", false);
                  }}
                  className={`${INPUT}${errCls("email")}`}
                />
                {fieldErrors.email && <p role="alert" className={`mt-1.5 ${ERROR}`}>{ERR_TEXT.email}</p>}
              </div>
            )}

            <div data-field>
              <label htmlFor="v4-lead-name" className={LABEL}>
                Your first name <span aria-hidden="true" className="text-[#c62828]">*</span>
              </label>
              <input
                ref={nameRef}
                id="v4-lead-name"
                type="text"
                autoComplete="given-name"
                autoCapitalize="words"
                enterKeyHint="next"
                placeholder="Your name"
                value={name}
                onChange={(e) => {
                  if (pickedFromSuggestion(e, name)) reopenKeyboard(e.target);
                  setName(e.target.value);
                  setErr("name", false);
                }}
                className={`${INPUT}${errCls("name")}`}
              />
              {fieldErrors.name && <p role="alert" className={`mt-1.5 ${ERROR}`}>{ERR_TEXT.name}</p>}
            </div>

            <div data-field>
              <label htmlFor="v4-lead-phone" className={LABEL}>
                Phone number <span aria-hidden="true" className="text-[#c62828]">*</span>
              </label>
              <div className="flex gap-3">
                <select
                  aria-label="Country code"
                  tabIndex={-1}
                  value={dial}
                  onChange={(e) => {
                    const v = e.target.value;
                    setDial(v);
                    setPhone((p) => p.slice(0, v === "+91" ? 10 : 15));
                    setErr("phone", false);
                  }}
                  className={`${INPUT} !w-[96px] shrink-0 cursor-pointer appearance-none px-3 text-center`}
                >
                  {DIAL_CODES.map((c) => (
                    <option key={c} value={c} className="bg-white text-v4-ink">{c}</option>
                  ))}
                </select>
                <input
                  ref={phoneRef}
                  id="v4-lead-phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  enterKeyHint="go"
                  placeholder="Phone number"
                  value={phone}
                  onChange={(e) => {
                    // keep digits only; drop a pasted country code (+91 ...) and any leading 0
                    let d = e.target.value.replace(/\D/g, "");
                    const dialDigits = dial.slice(1);
                    if (d.length > 10 && d.startsWith(dialDigits)) d = d.slice(dialDigits.length);
                    d = d.replace(/^0+/, "").slice(0, isIN ? 10 : 15);
                    setPhone(d);
                    setErr("phone", false);
                    // +91: a full 10 digits that is not a valid mobile number (must start 6-9) is flagged at once
                    if (isIN && d.length === 10 && !IN_MOBILE_RE.test(d)) setErr("phone", true);
                  }}
                  className={`${INPUT} min-w-0 flex-1${errCls("phone")}`}
                />
              </div>
              {fieldErrors.phone ? (
                <p role="alert" className={`mt-2 ${ERROR}`}>
                  {isIN ? "Enter a valid 10-digit mobile number." : "Enter a valid phone number."}
                </p>
              ) : (
                <p className="mt-2 text-[12px] leading-[140%] text-v4-ink/50">We&apos;ll send your WhatsApp invite link here.</p>
              )}
            </div>

            {error && <p role="alert" className={ERROR}>{error}</p>}

            {/* while the keyboard bar is up its Continue does the job: only one Continue on screen at a time */}
            {!barVisible && (
              <>
                <button
                  type="submit"
                  disabled={busy}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-[8px] bg-v4-lime text-[16px] font-medium text-v4-ink transition-[transform,box-shadow,opacity] duration-200 enabled:hover:-translate-y-0.5 enabled:hover:shadow-[0_8px_20px_rgba(196,246,74,.35)] enabled:active:translate-y-0 enabled:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  {busy && <span className="size-4 animate-spin rounded-full border-2 border-black/20 border-t-black" aria-hidden="true" />}
                  {busy ? "Please wait…" : cta}
                </button>
                <p className="-mt-2 text-center text-[12px] leading-[140%] text-v4-ink/50">Your data is safe. No spam, ever.</p>
              </>
            )}
          </form>
        )}

        {phase === "questions" && current && (
          <div className="flex flex-col gap-4 overflow-y-auto px-8 py-6 mobile:px-6 mobile:pb-[calc(24px+env(safe-area-inset-bottom))]">
            <p className="text-[12px] leading-[140%] text-v4-ink/50">
              Question {qIndex + 1} of {questions.length}
            </p>
            <h3 className={`${LABEL} !mb-0`}>{current.title}</h3>

            {otherOption ? (
              <div className="flex flex-col gap-3">
                <input
                  autoFocus
                  type="text"
                  placeholder="Tell us more"
                  value={otherText}
                  onChange={(e) => setOtherText(e.target.value)}
                  className={INPUT}
                />
                <button
                  type="button"
                  disabled={busy || !otherText.trim()}
                  onClick={() => choose(current, otherOption, otherText)}
                  className="h-12 w-full rounded-[8px] bg-v4-lime text-[16px] font-medium text-v4-ink disabled:cursor-not-allowed disabled:opacity-45"
                >
                  {busy ? "Saving…" : "Continue"}
                </button>
              </div>
            ) : (
              isPathQuestion(current.options || []) ? (
                <div className="grid grid-cols-2 gap-3">
                  {current.options.map((opt) => {
                    const { Icon, hint } = pathBox(opt.title);
                    return (
                      <button
                        key={opt.optionId}
                        type="button"
                        disabled={busy}
                        onClick={() => pick(current, opt)}
                        className="flex min-h-[148px] cursor-pointer flex-col items-start justify-between gap-6 rounded-[12px] border border-black/15 bg-black/[0.03] p-5 text-left text-v4-ink outline-none transition-[border-color,background-color,box-shadow] duration-150 hover:border-black/40 hover:bg-black/[0.05] focus-visible:border-v4-ink focus-visible:shadow-[0_0_0_1px_#08090a] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        <Icon size={36} aria-hidden="true" className="text-v4-ink/80" />
                        <span className="flex flex-col gap-1">
                          <span className="text-[16px] leading-[130%] font-semibold">{opt.title}</span>
                          <span className="text-[13px] leading-[135%] text-v4-ink/55">{hint}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {(current.options || []).map((opt) => {
                    const Icon = optionIcon(opt.title);
                    return (
                      <button
                        key={opt.optionId}
                        type="button"
                        disabled={busy}
                        onClick={() => pick(current, opt)}
                        className={`${OPTION} gap-3`}
                      >
                        <Icon size={22} aria-hidden="true" className="shrink-0 text-v4-ink/70" />
                        <span>{opt.title}</span>
                      </button>
                    );
                  })}
                </div>
              )
            )}

            {error && <p role="alert" className={ERROR}>{error}</p>}
            {!current.isRequired && !otherOption && (
              <button type="button" disabled={busy} onClick={skip} className="self-start text-[14px] text-v4-ink/60 underline underline-offset-4 hover:text-v4-ink">
                Skip
              </button>
            )}
          </div>
        )}

        {phase === "finishing" && (
          <p className="px-8 py-10 text-center text-[16px] text-v4-ink/70 mobile:px-6" role="status">
            Taking you to your next step…
          </p>
        )}
      </div>

      {barVisible && (
        <div
          className="fixed inset-x-0 bottom-0 z-[110] flex items-center gap-2.5 border-t border-black/10 bg-white px-3 py-2.5 will-change-transform"
          style={{ height: BAR_H, transform: `translateY(${-kb}px)` }}
        >
          <div className="flex flex-none gap-[5px] pl-1.5" aria-hidden="true">
            {order.map((k, i) => (
              <span
                key={k}
                className={`h-[7px] rounded-[4px] transition-[width,background-color] duration-200 ${
                  i === curIdx ? "w-[18px] bg-v4-ink" : valid[k]() ? "w-[7px] bg-[#9bc31c]" : "w-[7px] bg-[#d6d6d6]"
                }`}
              />
            ))}
          </div>
          <div className="min-w-0 flex-1 truncate text-[13px] text-v4-ink/60" aria-live="polite">{barLabel}</div>
          {/* the button must not take focus: if the input blurs the keyboard closes and the bar drops before the tap lands */}
          <button
            type="button"
            disabled={barDisabled}
            onPointerDown={(e) => e.preventDefault()}
            onMouseDown={(e) => e.preventDefault()}
            onClick={advance}
            aria-label={onPhone ? "Continue" : `Next: ${LABELS[nextKey]}`}
            className="inline-flex h-11 flex-none items-center gap-1.5 rounded-[12px] bg-v4-lime pr-3.5 pl-4 text-[15px] font-semibold text-v4-ink [-webkit-tap-highlight-color:transparent] active:enabled:scale-[0.97] disabled:bg-[#eeeeea] disabled:text-[#a3a39c]"
          >
            {onPhone ? "Continue" : <>Next: {LABELS[nextKey]} {DOWN_ICON}</>}
          </button>
        </div>
      )}
    </div>,
    document.body,
  );
}

LeadModal.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  askEmail: PropTypes.bool,
  initialEmail: PropTypes.string,
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string.isRequired,
  cta: PropTypes.string.isRequired,
  formId: PropTypes.number,
  programId: PropTypes.number,
};
