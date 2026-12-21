import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { Icon, asset, pad } from "./common.jsx";
import { createLead } from "../../utils/leadFlow";

// Lead form used when the Solo Index lead code is entered.
const SOLO_LEAD_FORM_ID = 25699;

const selectedNav = (path) =>
  path === "/match" ? "match" : path === "/guide" ? "guide" : path === "/saved" ? "saved" : path === "/index" || path.startsWith("/idea/") ? "index" : "";

const current = (key, selected) => (key === selected ? "page" : undefined);

export function SkipLink({ onSkip }) {
  return (
    <a
      className="sh-skip"
      href="#main-content"
      onClick={(event) => {
        event.preventDefault();
        onSkip();
      }}
    >
      Skip to content
    </a>
  );
}
SkipLink.propTypes = { onSkip: PropTypes.func.isRequired };

function SavedCount({ count }) {
  return (
    <span className="sh-count" hidden={count === 0}>
      {count}
    </span>
  );
}
SavedCount.propTypes = { count: PropTypes.number.isRequired };

export function Header({ path, unlocked, savedCount, menuOpen, setMenuOpen, openAccess }) {
  const selected = selectedNav(path);
  const headerRef = useRef(null);

  // Close the mobile menu on Escape, on a click outside the header, and when the screen gets wide.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        document.getElementById("sh-menu")?.focus();
      }
    };
    const onClick = (event) => {
      if (!event.composedPath().includes(headerRef.current)) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [menuOpen, setMenuOpen]);

  useEffect(() => {
    const wide = window.matchMedia("(min-width:841px)");
    const onChange = (event) => {
      if (event.matches) setMenuOpen(false);
    };
    wide.addEventListener?.("change", onChange);
    return () => wide.removeEventListener?.("change", onChange);
  }, [setMenuOpen]);

  return (
    <header className="sh-head" id="site-header" ref={headerRef}>
      <div className="wrap sh-head-inner">
        <a className="sh-brand" href="#/" aria-label="Solo Index by Outskill, home">
          <img className="sh-wordmark" src={asset("outskill-logo.svg")} alt="Outskill" width="116" height="24" />
          <span className="sh-product-name">Solo Index</span>
        </a>
        <nav className="sh-nav" aria-label="Main navigation">
          <a href="#/index" aria-current={current("index", selected)}>The index</a>
          <a href="#/guide" aria-current={current("guide", selected)}>Field guide</a>
          <a href="#/saved" aria-current={current("saved", selected)}>
            <span>Shortlist</span>
            <SavedCount count={savedCount} />
          </a>
        </nav>
        <div className="sh-actions">
          <a className="button lime sh-match" href="#/match" aria-current={current("match", selected)}>Find my 10</a>
          <button type="button" className="button ghost sh-access" hidden={unlocked} onClick={() => openAccess()}>
            Get access
          </button>
          <a className="button ghost sh-member" href="#/index" hidden={!unlocked}>Full access</a>
          <button
            type="button"
            className="sh-menu icon-button"
            id="sh-menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Icon name={menuOpen ? "x" : "menu"} size={22} />
          </button>
        </div>
      </div>
      <nav aria-label="Mobile navigation" id="mobile-nav" hidden={!menuOpen} onClick={(event) => event.target.closest("a") && setMenuOpen(false)}>
        <div className="wrap sh-mobile-inner">
          <a href="#/">Home</a>
          <a href="#/index" aria-current={current("index", selected)}>The index</a>
          <a href="#/guide" aria-current={current("guide", selected)}>Field guide</a>
          <a href="#/saved" aria-current={current("saved", selected)}>
            Shortlist <SavedCount count={savedCount} />
          </a>
          <button className="sh-mobile-access" type="button" hidden={unlocked} onClick={() => openAccess()}>
            Get workshop access
          </button>
        </div>
      </nav>
    </header>
  );
}
Header.propTypes = {
  path: PropTypes.string.isRequired,
  unlocked: PropTypes.bool.isRequired,
  savedCount: PropTypes.number.isRequired,
  menuOpen: PropTypes.bool.isRequired,
  setMenuOpen: PropTypes.func.isRequired,
  openAccess: PropTypes.func.isRequired,
};

export function Footer({ unlocked, openAccess }) {
  return (
    <footer className="sh-footer">
      <div className="wrap sh-footer-inner">
        <a className="sh-footer-brand" href="#/" aria-label="Solo Index by Outskill, home">
          <img className="sh-wordmark" src={asset("outskill-logo.svg")} alt="Outskill" width="116" height="24" />
          <span className="sh-product-name">Solo Index</span>
        </a>
        <nav aria-label="Footer navigation">
          <a href="#/match">Find my 10</a>
          <a href="#/index">The index</a>
          <a href="#/guide">Field guide</a>
          <a href="#/saved">Shortlist</a>
          <button type="button" hidden={unlocked} onClick={() => openAccess()}>Workshop access</button>
        </nav>
      </div>
    </footer>
  );
}
Footer.propTypes = { unlocked: PropTypes.bool.isRequired, openAccess: PropTypes.func.isRequired };

export function Toast({ message }) {
  return (
    <div className={"sh-toast" + (message ? " sh-show" : "")} id="site-toast" role="status" aria-live="polite" aria-atomic="true">
      {message}
    </div>
  );
}
Toast.propTypes = { message: PropTypes.string.isRequired };

const STANDARD_INTRO =
  "The $100 workshop resource includes all 500 playbooks. Enter the access pass from your workshop purchase to unlock them on this device.";
const ALREADY_INTRO =
  "This device already has full access. Enter a different workshop pass to use it on this device, or close this window to keep your current access.";

/**
 * The "Get access" dialog (native <dialog>). The parent decides when it is open and what a code does:
 * onRedeem(code) resolves { ok, message, invalid }.
 */
export function AccessDialog({ open, catalog, directEntryUnlocked, autoCode = "", onClose, onRedeem, onSample }) {
  const dialogRef = useRef(null);
  const codeRef = useRef(null);
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const [invalid, setInvalid] = useState(false);
  const [pending, setPending] = useState(false);
  // Lead step: the backend said this code needs name, email and phone first.
  const [leadCode, setLeadCode] = useState("");
  const [lead, setLead] = useState({ name: "", email: "", dial: "+91", phone: "" });

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setMessage("");
      setInvalid(false);
      setLeadCode("");
      dialog.showModal();
      codeRef.current?.focus({ preventScroll: true });
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // A code in the page link is checked every time the dialog opens: a lead code goes straight to the lead form.
  const [checking, setChecking] = useState(false);
  const onRedeemRef = useRef(onRedeem);
  onRedeemRef.current = onRedeem;
  useEffect(() => {
    if (!open || !autoCode) return undefined;
    let cancelled = false;
    setChecking(true);
    onRedeemRef.current(autoCode)
      .then((answer) => {
        if (cancelled) return;
        if (answer.leadRequired) setLeadCode(autoCode);
        else if (!answer.ok) {
          setMessage(answer.message || "");
          setInvalid(Boolean(answer.invalid));
        }
      })
      .catch(() => !cancelled && setMessage("Something went wrong. Please try again."))
      .finally(() => !cancelled && setChecking(false));
    return () => {
      cancelled = true;
    };
  }, [open, autoCode]);

  let checkoutUrl = "";
  try {
    const url = new URL(catalog?.checkoutUrl);
    if (url.protocol === "https:") checkoutUrl = url.href;
  } catch {
    /* no checkout link set */
  }
  const samples = (catalog?.items || []).filter((item) => item.sample).slice(0, 3);

  const submit = async (event) => {
    event.preventDefault();
    if (pending) return;
    const typed = code.trim();
    if (!typed) {
      setMessage("Enter the access pass from your workshop purchase.");
      setInvalid(true);
      codeRef.current?.focus();
      return;
    }
    setPending(true);
    setMessage("");
    setInvalid(false);
    try {
      const answer = await onRedeem(typed);
      if (answer.leadRequired) {
        setLeadCode(typed);
        return;
      }
      if (answer.ok) {
        setCode("");
        if (answer.message) setMessage(answer.message);
      } else {
        setMessage(answer.message);
        setInvalid(Boolean(answer.invalid));
        if (answer.invalid) codeRef.current?.focus({ preventScroll: true });
      }
    } finally {
      setPending(false);
    }
  };

  const submitLead = async (event) => {
    event.preventDefault();
    if (pending) return;
    const name = lead.name.trim();
    const email = lead.email.trim();
    const phone = lead.phone.replace(/\D/g, "");
    if (!name) return setMessage("Enter your first name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return setMessage("Enter a valid email address.");
    if (lead.dial === "+91" ? !/^[6-9]\d{9}$/.test(phone) : !/^\d{6,15}$/.test(phone)) return setMessage("Enter a valid phone number.");
    setPending(true);
    setMessage("");
    try {
      await createLead({ name, email, phone: `${lead.dial}${phone}`, formId: SOLO_LEAD_FORM_ID, utmAdset: "fig-out" });
    } catch {
      setMessage("Something went wrong. Please try again.");
      setPending(false);
      return;
    }
    try {
      const answer = await onRedeem(leadCode, { leadDone: true });
      if (answer.ok) {
        setLeadCode("");
        setCode("");
        if (answer.message) setMessage(answer.message);
      } else {
        setMessage("Something went wrong. Please try again.");
      }
    } finally {
      setPending(false);
    }
  };
  const setLeadField = (key) => (event) => {
    setLead((prev) => ({ ...prev, [key]: event.target.value }));
    if (!pending) setMessage("");
  };

  return (
    <dialog
      className="sh-dialog"
      id="access-dialog"
      aria-labelledby="access-title"
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target !== dialogRef.current) return;
        const rect = dialogRef.current.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
          dialogRef.current.close();
        }
      }}
    >
      <div className="sh-dialog-inner">
        <div className="sh-dialog-top">
          <img className="sh-dialog-logo" src={asset("outskill-logo.svg")} alt="Outskill" width="110" height="23" />
          <button className="icon-button" id="access-close" type="button" aria-label="Close workshop access" onClick={() => dialogRef.current?.close()}>
            <Icon name="x" size={20} />
          </button>
        </div>
        <p className="eyebrow sh-dialog-label">Solo Index · Workshop access</p>
        <h2 id="access-title">Open the full index.</h2>
        <p className="sh-dialog-intro">
          {leadCode ? "Tell us where to reach you and the full index opens right away." : directEntryUnlocked ? ALREADY_INTRO : STANDARD_INTRO}
        </p>
        {leadCode ? (
          <form id="lead-form" className="sh-lead-form" onSubmit={submitLead} noValidate>
            <div className="sh-field">
              <label htmlFor="lead-name">First name</label>
              <input id="lead-name" type="text" autoComplete="given-name" maxLength={50} value={lead.name} onChange={setLeadField("name")} />
            </div>
            <div className="sh-field">
              <label htmlFor="lead-email">Email</label>
              <input id="lead-email" type="email" autoComplete="email" value={lead.email} onChange={setLeadField("email")} />
            </div>
            <div className="sh-field">
              <label htmlFor="lead-phone">Phone</label>
              <div className="sh-phone-line">
                <select aria-label="Country code" value={lead.dial} onChange={setLeadField("dial")}>
                  {["+91", "+1", "+44", "+971", "+65", "+61", "+49", "+966"].map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
                <input id="lead-phone" type="tel" inputMode="tel" autoComplete="tel-national" maxLength={15} value={lead.phone} onChange={setLeadField("phone")} />
              </div>
            </div>
            <p className="sh-form-status" role="status" aria-live="polite" hidden={!message}>
              {message}
            </p>
            <button className="button primary sh-lead-submit" type="submit" disabled={pending}>
              {pending ? "Opening…" : "Unlock full access"}
            </button>
          </form>
        ) : null}
        <form id="access-form" onSubmit={submit} hidden={Boolean(leadCode) || checking}>
          <label htmlFor="access-code">Your access pass</label>
          <div className="sh-code-line">
            <input
              id="access-code"
              name="code"
              type="text"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck="false"
              placeholder="Paste your access pass"
              required
              maxLength={256}
              ref={codeRef}
              value={code}
              aria-invalid={invalid}
              aria-describedby={message ? "access-status" : undefined}
              onChange={(event) => {
                setCode(event.target.value);
                if (!pending) {
                  setMessage("");
                  setInvalid(false);
                }
              }}
            />
            <button className="button primary" id="access-submit" type="submit" disabled={pending}>
              {pending ? "Checking…" : "Unlock"}
            </button>
          </div>
          <p className="sh-form-status" id="access-status" role="status" aria-live="polite" hidden={!message}>
            {message}
          </p>
        </form>
        <a
          className="button lime sh-checkout"
          id="access-checkout"
          hidden={!checkoutUrl}
          href={checkoutUrl || undefined}
          target="_blank"
          rel="noopener noreferrer"
        >
          Buy workshop access · $100
        </a>
        <div className="sh-samples" hidden={!samples.length}>
          <h3>Read a free sample</h3>
          <div id="sample-links">
            {samples.map((item) => (
              <a
                key={item.id}
                href={"#/idea/" + Number(item.id)}
                onClick={(event) => {
                  event.preventDefault();
                  onSample(Number(item.id));
                }}
              >
                <span>{pad(Number(item.id))}</span>
                {item.title}
              </a>
            ))}
          </div>
        </div>
      </div>
    </dialog>
  );
}
AccessDialog.propTypes = {
  open: PropTypes.bool.isRequired,
  catalog: PropTypes.object,
  directEntryUnlocked: PropTypes.bool.isRequired,
  autoCode: PropTypes.string,
  onClose: PropTypes.func.isRequired,
  onRedeem: PropTypes.func.isRequired,
  onSample: PropTypes.func.isRequired,
};
