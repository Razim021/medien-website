"use client";

import { createContext, useContext, useEffect, useState } from "react";

type IntroPhase = "pending" | "playing" | "done";

interface HeroIntroContextValue {
  phase: IntroPhase;
  markDone: () => void;
}

const STORAGE_KEY = "medien-intro-played";

const HeroIntroContext = createContext<HeroIntroContextValue>({
  phase: "pending",
  markDone: () => {},
});

export function HeroIntroProvider({ children }: { children: React.ReactNode }) {
  const [phase, setPhase] = useState<IntroPhase>("pending");

  useEffect(() => {
    const alreadyPlayed = sessionStorage.getItem(STORAGE_KEY);
    setPhase(alreadyPlayed ? "done" : "playing");
  }, []);

  const markDone = () => {
    sessionStorage.setItem(STORAGE_KEY, "1");
    setPhase("done");
  };

  return (
    <HeroIntroContext.Provider value={{ phase, markDone }}>
      {children}
    </HeroIntroContext.Provider>
  );
}

export function useHeroIntro() {
  return useContext(HeroIntroContext);
}
