import PropTypes from "prop-types";
import { transparencyDoc as doc } from "../content/transparencyDoc";

const p = "text-gray-800 leading-relaxed text-sm md:text-base";
const h2 = "text-2xl font-medium";
const h3 = "text-xl font-medium";
const link = "text-blue-600 hover:underline";
/** Neutral disclaimer-style panel (no red/green) */
const disclaimer = "rounded-xl bg-[#F3F4F6] p-5 text-sm text-gray-800 md:text-base leading-relaxed";

/** Turns email addresses and policy names in a text into links. */
const LINKS = /(hi@outskill\.com|refunds@outskill\.com|grievance@growthschool\.io|Outskill Refund Policy|Privacy Policy)/g;
function Text({ text }) {
  return text.split(LINKS).map((part, i) => {
    if (i % 2 === 0) return part;
    if (part.includes("@")) return <a key={i} href={`mailto:${part}`} className={link}>{part}</a>;
    return <a key={i} href={part === "Privacy Policy" ? "/privacy-policy" : "/refund-policy"} className={link}>{part}</a>;
  });
}

function Block({ b }) {
  if (b.t === "h3") return <h3 id={b.id} className={`${h3} scroll-mt-24`}><Text text={b.text} /></h3>;
  if (b.t === "ul")
    return (
      <ul className="list-disc space-y-2 pl-6 text-sm text-gray-800 md:text-base">
        {b.items.map((it) => (
          <li key={it} className="pl-1"><Text text={it} /></li>
        ))}
      </ul>
    );
  if (b.t === "note") return <div className={disclaimer}><Text text={b.text} /></div>;
  if (b.t === "table")
    return (
      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              {b.head.map((h) => (
                <th key={h} className="p-3 font-semibold text-gray-600">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {b.rows.map(([topic, body]) => (
              <tr key={topic} className="align-top">
                <td className="w-1/4 p-3 font-semibold text-gray-900">{topic}</td>
                <td className="p-3 text-gray-700"><Text text={body} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  return (
    <p className={p}>
      {b.lead && <strong>{b.lead} </strong>}
      {b.strong ? <strong><Text text={b.text} /></strong> : <Text text={b.text} />}
    </p>
  );
}

Text.propTypes = { text: PropTypes.string.isRequired };
Block.propTypes = {
  b: PropTypes.shape({
    t: PropTypes.string.isRequired,
    id: PropTypes.string,
    text: PropTypes.string,
    lead: PropTypes.string,
    strong: PropTypes.bool,
    items: PropTypes.arrayOf(PropTypes.string),
    head: PropTypes.arrayOf(PropTypes.string),
    rows: PropTypes.arrayOf(PropTypes.arrayOf(PropTypes.string)),
  }).isRequired,
};

const Transparency = () => (
  <article className="mx-auto max-w-4xl px-4 py-14">
    <div className="space-y-10">
      <header className="space-y-4">
        <nav className="text-sm text-gray-600">
          <a href="/" className="hover:text-gray-900">Home</a>
          <span className="mx-2">›</span>
          <span>Transparency Document</span>
        </nav>
        <h1 className="text-2xl font-medium md:mt-4 md:text-3xl">{doc.title}</h1>
        <p className={p}>{doc.subtitle}</p>
      </header>

      {doc.sections.map((s) => (
        <section key={s.id} id={s.id} className="space-y-6 border-t border-gray-200 pt-10 scroll-mt-24">
          <h2 className={h2}>{s.title}</h2>
          {s.blocks.map((b, i) => (
            <Block key={i} b={b} />
          ))}
        </section>
      ))}

      <p className="border-t border-gray-200 pt-10 text-sm text-gray-500"><Text text={doc.footer} /></p>
    </div>
  </article>
);

export default Transparency;
