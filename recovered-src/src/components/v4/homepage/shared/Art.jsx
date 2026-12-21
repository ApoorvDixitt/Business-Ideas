import PropTypes from "prop-types";

// Renders Figma artwork as absolutely-positioned layers.
// Each layer can be an image (optionally cropped), a video clip, a colour-fill
// with a mask, or a plain colour plate — transcribed from Figma node data in content files.

const px = (v) => (typeof v === "number" ? `${v}px` : v);

function maskStyle(mask) {
  const url = mask.src.includes("gradient(") ? mask.src : `url("${mask.src}")`;
  return {
    WebkitMaskImage: url,
    maskImage: url,
    WebkitMaskSize: mask.size ?? "100% 100%",
    maskSize: mask.size ?? "100% 100%",
    WebkitMaskPosition: mask.position ?? "0 0",
    maskPosition: mask.position ?? "0 0",
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
  };
}

function Layer({ layer: l }) {
  const style = {
    position: "absolute",
    ...(l.inset !== undefined ? { inset: l.inset } : {}),
    ...(l.left !== undefined ? { left: px(l.left) } : {}),
    ...(l.top !== undefined ? { top: px(l.top) } : {}),
    ...(l.right !== undefined ? { right: px(l.right) } : {}),
    ...(l.bottom !== undefined ? { bottom: px(l.bottom) } : {}),
    ...(l.width !== undefined ? { width: px(l.width) } : {}),
    ...(l.height !== undefined ? { height: px(l.height) } : {}),
    ...(l.transform !== undefined ? { transform: l.transform } : {}),
    ...(l.blend !== undefined ? { mixBlendMode: l.blend } : {}),
    ...(l.opacity !== undefined ? { opacity: l.opacity } : {}),
    ...(l.filter !== undefined ? { filter: l.filter } : {}),
    ...(l.radius !== undefined ? { borderRadius: l.radius } : {}),
    ...(l.clip || l.radius ? { overflow: "hidden" } : {}),
    ...(!l.mask && l.fill ? { background: l.fill } : {}),
    ...(l.border !== undefined ? { border: l.border } : {}),
    ...(l.pattern ? { backgroundImage: `url("${l.pattern.src}")`, backgroundSize: l.pattern.size, backgroundRepeat: "repeat" } : {}),
    ...(l.backdrop ? { WebkitBackdropFilter: `blur(${l.backdrop}px)`, backdropFilter: `blur(${l.backdrop}px)` } : {}),
  };

  if (l.video) {
    // The clip sits on its own backing (fill, the card colour) and blends inside it.
    const { mixBlendMode, ...box } = style;
    if (l.mask) Object.assign(box, maskStyle(l.mask));
    return (
      <div data-story={l.story} style={{ ...box, background: l.fill, isolation: "isolate" }}>
        <iframe
          data-src={l.video}
          title="Clip"
          aria-hidden="true"
          tabIndex={-1}
          referrerPolicy="origin"
          allow="autoplay; encrypted-media"
          className="pointer-events-none absolute inset-0 size-full max-w-none border-0"
          style={{ mixBlendMode }}
        />
      </div>
    );
  }

  if (l.mask && !l.src) {
    return <div data-story={l.story} style={{ ...style, ...maskStyle(l.mask), background: l.fill }} />;
  }
  if (l.mask) Object.assign(style, maskStyle(l.mask));
  if (l.text) return <p data-story={l.story} style={style} className={l.textClass}>{l.text}</p>;
  if (!l.src) return <div data-story={l.story} style={style} />;

  if (l.crop) {
    const imgStyle = { position: "absolute", left: l.crop.left, top: l.crop.top, width: l.crop.width, height: l.crop.height, maxWidth: "none" };
    return (
      <div data-story={l.story} style={style}>
        <img src={l.src} alt="" decoding="async" loading="lazy" style={imgStyle} />
      </div>
    );
  }

  const imgStyle = {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    maxWidth: "none",
    objectFit: l.fit ?? "cover",
    objectPosition: l.objectPosition,
  };
  return (
    <div data-story={l.story} style={style}>
      <img src={l.src} alt="" decoding="async" loading="lazy" style={imgStyle} />
    </div>
  );
}

export function Art({ layers, width, height, clip, className = "", style }) {
  const sized = width !== undefined || height !== undefined;
  return (
    <div
      aria-hidden="true"
      className={`${sized ? "relative shrink-0" : "absolute inset-0"} ${clip ? "overflow-hidden" : ""} ${className}`}
      style={{ width, height, ...style }}
    >
      {layers.map((layer, i) => (
        <Layer key={i} layer={layer} />
      ))}
    </div>
  );
}

Art.propTypes = {
  layers: PropTypes.arrayOf(PropTypes.object).isRequired,
  width: PropTypes.number,
  height: PropTypes.number,
  clip: PropTypes.bool,
  className: PropTypes.string,
  style: PropTypes.object,
};
