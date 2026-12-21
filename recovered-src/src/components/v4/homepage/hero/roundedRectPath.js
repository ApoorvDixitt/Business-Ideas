// Rounded-rect outline path starting at top-centre, running clockwise.
// inset = half stroke width, to avoid clipping on straight sides.
export function roundedRectClockwisePath(width, height, radius, inset = 0) {
  const x0 = inset, y0 = inset;
  const x1 = width - inset, y1 = height - inset;
  const r = Math.max(0, Math.min(radius - inset, (x1 - x0) / 2, (y1 - y0) / 2));
  const midX = width / 2;
  return [
    `M ${midX} ${y0}`,
    `L ${x1 - r} ${y0}`,
    `A ${r} ${r} 0 0 1 ${x1} ${y0 + r}`,
    `L ${x1} ${y1 - r}`,
    `A ${r} ${r} 0 0 1 ${x1 - r} ${y1}`,
    `L ${x0 + r} ${y1}`,
    `A ${r} ${r} 0 0 1 ${x0} ${y1 - r}`,
    `L ${x0} ${y0 + r}`,
    `A ${r} ${r} 0 0 1 ${x0 + r} ${y0}`,
    `L ${midX} ${y0}`,
  ].join(" ");
}
