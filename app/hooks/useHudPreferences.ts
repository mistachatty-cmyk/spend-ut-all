'use client';

import { useEffect, useState } from 'react';
import { DEFAULT_HUD_PREFS, loadHudPreferences, subscribeHudPreferences, type HudPreferences } from '@/game/systems/hud-preferences';

export function useHudPreferences() {
  const [preferences, setPreferences] = useState<HudPreferences>(DEFAULT_HUD_PREFS);
  // The server has no saved preferences, so the first client render must match its defaults; the saved ones follow.
  useEffect(() => {
    setPreferences(loadHudPreferences());
    return subscribeHudPreferences(setPreferences);
  }, []);
  return preferences;
}
