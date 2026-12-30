"use client";

import { useEffect, useState } from "react";
import { emptyJourney, homeStep, journeyHash, normalizeJourney, previousJourney, restoreJourney, type HomeJourney } from "@/lib/home-journey";
import type { Audience, Goal } from "@/lib/scenario-rules";

export function useHomeJourney(_english = false) {
  // Language does not change the URL-based navigation behavior.
  const [state, setState] = useState<HomeJourney>(emptyJourney);
  const [scrollOnChange, setScrollOnChange] = useState(false);
  useEffect(() => {
    // Retire only the old guide-progress keys; leave unrelated site preferences alone.
    try {
      localStorage.removeItem("logout-guide-state");
      localStorage.removeItem("logout-guide-state-en");
      const retiredKeys = Object.keys(localStorage).filter(key => key.startsWith("digital-legacy-progress-v1-"));
      retiredKeys.forEach(key => localStorage.removeItem(key));
    } catch { /* Browser storage may be unavailable. */ }
    function restore(event?: Event) {
      const next = restoreJourney(window.location.hash);
      setScrollOnChange(Boolean(event));
      setState(next);
      if (!event && !window.location.hash) window.scrollTo({ top: 0, behavior: "instant" });
    }
    restore();
    window.addEventListener("popstate", restore);
    window.addEventListener("hashchange", restore);
    return () => { window.removeEventListener("popstate", restore); window.removeEventListener("hashchange", restore); };
  }, []);

  function navigate(next: HomeJourney, replace = false, scroll = true) {
    const normalized = normalizeJourney(next);
    window.history[replace ? "replaceState" : "pushState"]({ ...window.history.state, logoutGuide: normalized, logoutGuideBack: state }, "", journeyHash(normalized) || `${window.location.pathname}${window.location.search}`);
    setScrollOnChange(scroll);
    setState(normalized);
  }

  return {
    audience: state.audience, goal: state.goal, showSafeGuide: state.safe, step: homeStep(state), scrollOnChange,
    chooseAudience: (audience: Audience) => navigate({ audience, goal: null, safe: false, viaSafe: false }),
    chooseGoal: (goal: Goal) => navigate({ ...state, goal, safe: false, viaSafe: state.safe || state.viaSafe }),
    openSafeGuide: () => navigate({ audience: "unsure", goal: null, safe: true, viaSafe: true }),
    goBack: () => {
      const previous = previousJourney(state);
      const saved = window.history.state?.logoutGuideBack;
      if (saved && journeyHash(normalizeJourney(saved)) === journeyHash(previous)) window.history.back();
      else navigate(previous);
    },
    resetJourney: () => {
      navigate(emptyJourney, true, false);
      window.scrollTo({ top: 0, behavior: "instant" });
    },
  };
}
