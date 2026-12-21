import { useEffect, useState } from "react";
import { getVariant, resolveVariant } from "../utils/variant";

// "A" (old site) or "B" (new site); null only while a first-time visitor is being assigned.
export const useVariant = () => {
  const [variant, setVariantState] = useState(() => getVariant());
  useEffect(() => {
    if (variant) return undefined;
    let alive = true;
    resolveVariant().then((resolved) => {
      if (alive) setVariantState(resolved);
    });
    return () => {
      alive = false;
    };
  }, [variant]);
  return variant;
};
