import PropTypes from "prop-types";

// Inlined SVG so stroke colour can be set per-learner at runtime.
ArrowCircleIcon.propTypes = {
  color: PropTypes.string.isRequired,
  className: PropTypes.string,
};

export function ArrowCircleIcon({ color, className = "" }) {
  return (
    <svg width={32} height={32} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16.3556 29.8667C23.8175 29.8667 29.8667 23.8175 29.8667 16.3556C29.8667 8.89357 23.8175 2.84444 16.3556 2.84444C8.89357 2.84444 2.84444 8.89357 2.84444 16.3556C2.84444 23.8175 8.89357 29.8667 16.3556 29.8667Z"
        fill="white"
        stroke={color}
        strokeOpacity={0.55}
        strokeWidth={1.5}
        strokeMiterlimit={10}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.32 20.7078L19.0134 16.0011L14.32 11.2944"
        fill="white"
        stroke={color}
        strokeOpacity={0.7}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
