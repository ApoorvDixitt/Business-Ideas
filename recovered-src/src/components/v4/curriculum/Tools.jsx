import PropTypes from "prop-types";

/** Tool tiles: full-colour logo in a bordered square, name below. Tools with no logo are left out. */
export function Tools({ content, tools, swap = false, ghost = false }) {
  const list = tools.filter((t) => content.logos[t]);
  if (!list.length) return null;
  return (
    <ul
      className="cu-tools"
      aria-label={ghost ? undefined : content.labels.tools}
      {...(swap ? { "data-swap": "" } : {})}
    >
      {list.map((name) => {
        const L = content.logos[name];
        return (
          <li key={name}>
            <span
              className={`cu-tile${L.inset === "s" ? " pad-s" : L.inset === "m" ? " pad" : ""}`}
              style={L.src ? undefined : { borderStyle: "dashed", background: "transparent" }}
            >
              {!ghost && L.src && <img src={L.src} alt="" decoding="async" />}
            </span>
            <span className="cu-tname">
              {name.split(" ").map((word, i, arr) => (
                <span key={i} style={{ whiteSpace: "nowrap" }}>{word}{i < arr.length - 1 && <br />}</span>
              ))}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

Tools.propTypes = {
  content: PropTypes.shape({
    logos: PropTypes.object.isRequired,
    labels: PropTypes.object,
  }).isRequired,
  tools: PropTypes.arrayOf(PropTypes.string).isRequired,
  swap: PropTypes.bool,
  ghost: PropTypes.bool,
};
