import { createContext, useCallback, useContext, useMemo, useState } from "react";

// Page-wide track: Non-coding (gen) or Coding (eng).
// Set by the Program section's track panels; Curriculum and Tools follow it.

const TrackContext = createContext({ track: "gen", chosen: false, choose: () => {} });

export function TrackProvider({ children }) {
  const [track, setTrack] = useState("gen");
  const [chosen, setChosen] = useState(false);
  const choose = useCallback((next) => {
    setTrack(next);
    setChosen(true);
  }, []);
  const value = useMemo(() => ({ track, chosen, choose }), [track, chosen, choose]);
  return <TrackContext.Provider value={value}>{children}</TrackContext.Provider>;
}

export function useTrack() {
  return useContext(TrackContext);
}
