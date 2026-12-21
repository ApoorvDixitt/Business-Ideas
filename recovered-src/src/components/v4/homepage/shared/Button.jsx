import PropTypes from "prop-types";

// CTA link. 8px radius, presses to 0.97. Hover only on fine pointers (hover-fine: variant).
const VARIANTS = {
  primary:
    "bg-v4-lime text-v4-lime-ink border border-black/[.13] hover-fine:hover:-translate-y-0.5 hover-fine:hover:shadow-[0_8px_20px_rgba(196,246,74,.35)]",
  outline:
    "border border-white/50 text-white hover-fine:hover:border-white hover-fine:hover:bg-white/10",
  ghost: "text-white hover-fine:hover:bg-white/10",
  glass:
    "h-[47px] px-6 border border-white/40 text-white backdrop-blur-[12px] hover-fine:hover:border-white/70",
};

Button.propTypes = {
  variant: PropTypes.oneOf(["primary", "outline", "ghost", "glass"]),
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};

export function Button({ variant = "primary", className = "", children, ...rest }) {
  return (
    <a
      {...rest}
      className={`inline-flex items-center justify-center rounded-[8px] font-medium whitespace-nowrap transition-[transform,background-color,border-color,box-shadow] duration-200 ease-out active:translate-y-0 active:scale-[0.97] ${VARIANTS[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
