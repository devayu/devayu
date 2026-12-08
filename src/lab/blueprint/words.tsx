"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

// Small words or building words. The Slow Turn is explained the way Thing Explainer explains
// things, in the most common words people use; but the real word is always one press away, so it
// never has to be baby talk. The choice is remembered on this device.

interface Words {
  big: boolean;
  setBig: (big: boolean) => void;
  /** pick the small-words or the building-words version of a label */
  w: (small: string, big: string) => string;
}

const WordsContext = createContext<Words>({ big: false, setBig: () => {}, w: (s) => s });

const KEY = "slow-turn-words";

export function WordsProvider({ children }: { children: React.ReactNode }) {
  const [big, setBigState] = useState(false);
  useEffect(() => {
    try {
      if (localStorage.getItem(KEY) === "big") {
        const id = requestAnimationFrame(() => setBigState(true));
        return () => cancelAnimationFrame(id);
      }
    } catch {
      /* storage may be blocked: small words it is */
    }
  }, []);
  const setBig = useCallback((b: boolean) => {
    setBigState(b);
    try {
      localStorage.setItem(KEY, b ? "big" : "small");
    } catch {
      /* fine: the choice just won't be remembered */
    }
  }, []);
  const w = useCallback((s: string, b: string) => (big ? b : s), [big]);
  return <WordsContext.Provider value={{ big, setBig, w }}>{children}</WordsContext.Provider>;
}

export const useWords = () => useContext(WordsContext);

export function WordsSwitch() {
  const { big, setBig } = useWords();
  return (
    <div className="st-words" role="group" aria-label="Words">
      <button type="button" aria-pressed={!big} onClick={() => setBig(false)} aria-label="small words">
        small<span className="st-words-long"> words</span>
      </button>
      <button type="button" aria-pressed={big} onClick={() => setBig(true)} aria-label="building words">
        building<span className="st-words-long"> words</span>
      </button>
    </div>
  );
}
