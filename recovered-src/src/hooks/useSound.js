import { useEffect } from "react";
import { installUnlockListeners, sound } from "../lib/v4/sound";

export function useSound() {
  useEffect(() => installUnlockListeners(), []);
  return sound;
}
