import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { Helmet } from "react-helmet-async";
import { API } from "../components/soloindex/api";
import { asset } from "../components/soloindex/common.jsx";
import appCss from "../components/soloindex/css/app.css?inline";
import deskCss from "../components/soloindex/css/desk.css?inline";

// Publisher desk at /soloindex/desk: issue and revoke passes, set the checkout link, connect Apify.
// Every call carries the desk token (SOLO_DESK_TOKEN on the CMS) as a Bearer header.

const TOKEN_KEY = "solo.desk";
const readToken = () => {
  try {
    return sessionStorage.getItem(TOKEN_KEY) || "";
  } catch {
    return "";
  }
};
const writeToken = (value) => {
  try {
    if (value) sessionStorage.setItem(TOKEN_KEY, value);
    else sessionStorage.removeItem(TOKEN_KEY);
  } catch {
    /* ignore */
  }
};

class DeskError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

async function deskRequest(token, path, args) {
  const response = await fetch(`${API}/desk/${path}`, {
    ...(args === undefined ? {} : { method: "POST", body: JSON.stringify(args) }),
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new DeskError(data.error || "Request failed.", response.status);
  return data;
}

function useDeskStyles() {
  useLayoutEffect(() => {
    const el = document.createElement("style");
    el.setAttribute("data-solo-index", "");
    el.textContent = [appCss, deskCss].join("\n");
    document.head.appendChild(el);
    return () => el.remove();
  }, []);
}

function Header() {
  return (
    <header className="desk-head">
      <div className="desk-head-inner">
        <a className="sh-brand" href="/soloindex" aria-label="Solo Index by Outskill, home">
          <img className="sh-wordmark" src={asset("outskill-logo.svg")} width="116" height="24" alt="Outskill" />
          <span className="sh-product-name">Solo Index</span>
        </a>
        <span className="desk-context">Publisher desk</span>
      </div>
    </header>
  );
}

function TokenForm({ message, onToken }) {
  const [value, setValue] = useState("");
  return (
    <main>
      <p className="kicker">OUTSKILL / WORKSHOP EDITION</p>
      <h1>Workshop access.</h1>
      <section className="full">
        <h2>Publisher sign-in</h2>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (value.trim()) onToken(value.trim());
          }}
        >
          <label htmlFor="desk-token">Publisher desk token</label>
          <input id="desk-token" type="password" autoComplete="off" value={value} onChange={(e) => setValue(e.target.value)} />
          <button>Open the desk</button>
        </form>
        {message && <p id="feedback" role="status" aria-live="polite">{message}</p>}
      </section>
    </main>
  );
}

TokenForm.propTypes = { message: PropTypes.string, onToken: PropTypes.func.isRequired };

export default function SoloDesk() {
  useDeskStyles();
  const [token, setToken] = useState(readToken);
  const [status, setStatus] = useState(null);
  const [signInMessage, setSignInMessage] = useState("");
  const [feedback, setFeedback] = useState("");
  const [issued, setIssued] = useState([]);
  const [refs, setRefs] = useState("");
  const [payUrl, setPayUrl] = useState("");
  const [issuing, setIssuing] = useState(false);
  const [bulkName, setBulkName] = useState("");
  const [bulkCount, setBulkCount] = useState("100");
  const [bulkBusy, setBulkBusy] = useState(false);
  const [saving, setSaving] = useState(false);
  const [limit, setLimit] = useState("100");
  const [apifyToken, setApifyToken] = useState("");
  const [providerBusy, setProviderBusy] = useState(false);
  const [providerNote, setProviderNote] = useState("");
  const [providerLoadFailed, setProviderLoadFailed] = useState(false);
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true; // StrictMode runs effects twice in dev, so set it back to true on every mount
    return () => { alive.current = false; };
  }, []);

  const api = useCallback(
    async (path, args) => {
      try {
        return await deskRequest(token, path, args);
      } catch (error) {
        if (error.status === 403) {
          writeToken("");
          setToken("");
          setStatus(null);
          setSignInMessage("That desk token was not accepted. Check it and try again.");
        }
        throw error;
      }
    },
    [token],
  );

  const load = useCallback(async () => {
    const data = await api("status");
    if (!alive.current) return data;
    setStatus(data);
    setPayUrl(data.checkoutUrl || "");
    if (Number.isInteger(data.importDailyLimit)) setLimit(String(data.importDailyLimit));
    setProviderLoadFailed(false);
    return data;
  }, [api]);

  useEffect(() => {
    if (!token) return;
    load().catch((error) => {
      if (error.status !== 403) {
        setProviderLoadFailed(true);
        setFeedback(error.message);
      }
    });
  }, [token, load]);

  if (!token) {
    return (
      <>
        <Helmet>
          <title>Publisher desk · Solo Index by Outskill</title>
          <meta name="robots" content="noindex,nofollow" />
        </Helmet>
        <Header />
        <TokenForm
          message={signInMessage}
          onToken={(value) => {
            writeToken(value);
            setSignInMessage("");
            setToken(value);
          }}
        />
      </>
    );
  }

  const mode = status?.profileImportMode;
  const source = status?.apifySource;
  const providerKnown = Boolean(status) && ["public", "apify"].includes(mode) && ["none", "desk", "environment"].includes(source) && Number.isInteger(status.importDailyLimit);
  const providerState = !status
    ? providerLoadFailed ? "Import settings unavailable." : "Checking import settings…"
    : !providerKnown
      ? "Import settings unavailable."
      : mode === "apify"
        ? source === "environment" ? "Apify enabled · server-configured token" : "Apify enabled · publisher-configured token"
        : "Public import enabled · no Apify requests";

  const issue = async (event) => {
    event.preventDefault();
    setIssuing(true);
    try {
      const list = refs.split(/\r?\n/).map((x) => x.trim()).filter(Boolean);
      const data = await api("issue", { references: list });
      setIssued(data.issued);
      await load();
      setFeedback("Passes ready. Send each buyer their own code and the public site link.");
    } catch (error) {
      setFeedback(error.message);
    } finally {
      setIssuing(false);
    }
  };

  // One-use passes in bulk: each pass works for one learner on one device.
  const downloadBatch = async (name) => {
    try {
      const data = await api("batch?name=" + encodeURIComponent(name));
      const link = location.origin + "/soloindex";
      const rows = [["reference", "pass", "link", "used", "revoked"], ...data.passes.map((p) => [p.reference, p.pass, link, p.used ? "yes" : "no", p.revoked ? "yes" : "no"])];
      const csv = rows.map((r) => r.map((c) => '"' + String(c).replace(/"/g, '""') + '"').join(",")).join("\n");
      const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
      const a = document.createElement("a");
      a.href = url;
      a.download = "solo-index-passes-" + name + ".csv";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (error) {
      setFeedback(error.message);
    }
  };

  const createBatch = async (event) => {
    event.preventDefault();
    setBulkBusy(true);
    try {
      const name = bulkName.trim();
      await api("bulk", { batch: name, count: Number(bulkCount) });
      await load();
      await downloadBatch(name);
      setBulkName("");
      setFeedback("Batch created and the CSV downloaded. Each pass works once, on one device.");
    } catch (error) {
      setFeedback(error.message);
    } finally {
      setBulkBusy(false);
    }
  };

  const copyIssued = async () => {
    const lines = issued.filter((x) => x.code).map((t) => [t.reference, location.origin + "/soloindex", t.code].join("\t")).join("\n");
    try {
      await navigator.clipboard.writeText(lines);
      setFeedback("Copied. Send each buyer only their own pass.");
    } catch {
      setFeedback("Select and copy the passes above.");
    }
  };

  const revoke = async (reference) => {
    if (!confirm("Revoke the workshop pass for " + reference + "? This immediately closes paid access for this order.")) return;
    try {
      await api("revoke", { reference });
      setIssued([]);
      await load();
      setFeedback("Pass revoked.");
    } catch (error) {
      setFeedback(error.message);
    }
  };

  const saveCheckout = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      await api("checkout", { url: payUrl });
      setFeedback("Checkout link updated.");
    } catch (error) {
      setFeedback(error.message);
    } finally {
      setSaving(false);
    }
  };

  const updateProvider = async (body, disconnecting) => {
    if (providerBusy) return;
    setProviderBusy(true);
    setApifyToken("");
    setProviderNote(disconnecting ? "Disconnecting…" : "Saving settings…");
    let confirmed = false;
    try {
      await api("profile-provider", body);
      confirmed = true;
      await load();
      setProviderBusy(false);
      setProviderNote("Import settings updated.");
    } catch {
      setProviderBusy(false);
      setProviderNote(
        confirmed
          ? "The update was accepted. Refresh the desk to verify the current status."
          : "Could not update import settings. Check the token and daily limit, then try again.",
      );
    }
  };

  const saveProvider = async (event) => {
    event.preventDefault();
    if (providerBusy || !providerKnown) return;
    const value = Number(limit);
    if (!Number.isSafeInteger(value) || value < 1 || value > 5000) {
      setProviderNote("Enter a whole number from 1 to 5,000 for the daily limit.");
      return;
    }
    const body = { dailyLimit: value };
    if (apifyToken.trim() && source !== "environment") body.token = apifyToken.trim();
    await updateProvider(body, false);
  };

  const disconnect = async () => {
    if (providerBusy || source !== "desk") return;
    if (!confirm("Disconnect the publisher-configured Apify token? Buyers can still use public import, pasted experience and the quiz.")) return;
    await updateProvider({ disconnect: true }, true);
  };

  return (
    <>
      <Helmet>
        <title>Publisher desk · Solo Index by Outskill</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      <Header />
      <main>
        <p className="kicker">OUTSKILL / WORKSHOP EDITION</p>
        <h1>Workshop access.</h1>
        <p className="intro">Issue a pass after a confirmed $100 purchase. Each buyer can use their pass on their phone or computer.</p>
        <div className="columns">
          <section>
            <h2>Issue buyer passes</h2>
            <p>Paste the payment provider’s order reference, one per line. Reusing a reference retrieves its existing pass. Use up to 50 references per batch.</p>
            <form id="issue" onSubmit={issue}>
              <label htmlFor="refs">Paid order references</label>
              <textarea rows={4} id="refs" required placeholder="One paid order reference per line" value={refs} onChange={(e) => setRefs(e.target.value)} />
              <button disabled={issuing}>Generate passes</button>
            </form>
            <div id="issued" aria-live="polite">
              {issued.map((t) => (
                <div className="issued" key={t.reference}>
                  <strong>{t.reference}</strong>
                  <br />
                  <code>{t.code || "Pass revoked"}</code>
                </div>
              ))}
              {issued.some((t) => t.code) && (
                <button className="secondary" style={{ marginTop: "12px" }} onClick={copyIssued}>
                  Copy references, link and passes
                </button>
              )}
            </div>
          </section>
          <section>
            <h2>Workshop checkout</h2>
            <p>Add your own $100 payment link to show a buy button on the public site. Without a link, visitors can redeem a pass from your workshop.</p>
            <form id="pay" onSubmit={saveCheckout}>
              <label htmlFor="payurl">Payment link</label>
              <input id="payurl" type="url" placeholder="https://" autoComplete="off" value={payUrl} onChange={(e) => setPayUrl(e.target.value)} />
              <button disabled={saving}>Save checkout link</button>
            </form>
            <p className="fine">After the payment clears, issue a pass here and send it with the receipt. Refunds can be handled by revoking the corresponding pass.</p>
          </section>
        </div>

        <section className="full" aria-labelledby="bulk-title">
          <h2 id="bulk-title">One-use passes in bulk</h2>
          <p>Create a batch of passes. Each pass can be redeemed once, and then only works on that learner’s device. The CSV downloads right after the batch is created.</p>
          <form id="bulk" className="bulk-form" onSubmit={createBatch}>
            <div className="bulk-field">
              <label htmlFor="bulk-name">Batch name</label>
              <input id="bulk-name" required minLength={2} maxLength={40} pattern="[A-Za-z0-9][A-Za-z0-9_\-]*" placeholder="e.g. launch-dec" autoComplete="off" value={bulkName} onChange={(e) => setBulkName(e.target.value)} />
            </div>
            <div className="bulk-field bulk-count">
              <label htmlFor="bulk-count">How many (1 to 1000)</label>
              <input id="bulk-count" type="number" required min={1} max={1000} value={bulkCount} onChange={(e) => setBulkCount(e.target.value)} />
            </div>
            <button disabled={bulkBusy}>{bulkBusy ? "Creating…" : "Create batch and download CSV"}</button>
          </form>
          {status?.batches?.length > 0 && (
            <div className="batches">
              {status.batches.map((b) => (
                <div className="entry" key={b.batch}>
                  <div>
                    <b>{b.batch}</b>
                    <br />
                    <small>
                      {b.redeemed} of {b.total} used{b.revoked ? " · " + b.revoked + " revoked" : ""}
                    </small>
                  </div>
                  <button type="button" onClick={() => downloadBatch(b.batch)}>Download CSV</button>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="full provider" aria-labelledby="provider-title">
          <div className="provider-info">
            <p className="kicker">FOUNDER MATCH</p>
            <h2 id="provider-title">LinkedIn profile import</h2>
            <p>Use an Apify API token to import a buyer’s public professional profile. Buyers can also paste their experience or complete the matching quiz.</p>
            <p id="provider-state" className="provider-state" role="status">{providerState}</p>
            <a href="https://console.apify.com/settings/integrations" target="_blank" rel="noopener noreferrer">Find your token in Apify Console</a>
          </div>
          <form id="provider-form" onSubmit={saveProvider}>
            <fieldset id="provider-fields" disabled={!providerKnown || providerBusy}>
              <div id="provider-token-row" hidden={source === "environment"}>
                <label htmlFor="provider-token">Apify API token</label>
                <input
                  type="password"
                  id="provider-token"
                  placeholder="Enter a token to connect or replace it"
                  autoComplete="off"
                  spellCheck="false"
                  autoCapitalize="none"
                  aria-describedby="provider-help"
                  value={apifyToken}
                  onChange={(e) => setApifyToken(e.target.value)}
                />
                <small id="provider-help">Leave blank to keep the current setting. The server verifies the token before saving it in encrypted form.</small>
              </div>
              <label htmlFor="provider-limit">Daily Apify import limit</label>
              <input
                type="number"
                inputMode="numeric"
                id="provider-limit"
                min="1"
                max="5000"
                step="1"
                required
                aria-describedby="provider-limit-tip"
                value={limit}
                onChange={(e) => setLimit(e.target.value)}
              />
              <small id="provider-limit-tip">Set a site-wide limit from 1 to 5,000 imports. Each visitor may use four per day. Usage charges follow your Apify plan.</small>
              <div className="provider-actions">
                <button type="submit">Save import settings</button>
                <button type="button" className="secondary" id="provider-disconnect" hidden={source !== "desk"} onClick={disconnect}>
                  Disconnect Apify
                </button>
              </div>
            </fieldset>
            <p id="provider-feedback" className="provider-feedback" aria-live="polite" role="status">{providerNote}</p>
          </form>
        </section>

        <section className="full">
          <div className="row">
            <h2>Recent passes</h2>
            <span id="summary">{status ? status.total - status.revoked + " active · " + status.revoked + " revoked" : ""}</span>
          </div>
          <p>Use the original order reference above to retrieve a previously issued pass.</p>
          <div id="ledger">
            {status && !status.recent.length && <p className="fine">Your first buyer pass will appear here.</p>}
            {status?.recent.map((r) => (
              <div className="entry" key={r.reference}>
                <b>{r.reference}</b>
                <small>{r.created_at.slice(0, 10)}</small>
                {r.revoked_at ? <small>Revoked</small> : <button onClick={() => revoke(r.reference)}>Revoke</button>}
              </div>
            ))}
          </div>
        </section>
        <p id="feedback" role="status" aria-live="polite">{feedback}</p>
      </main>
    </>
  );
}
