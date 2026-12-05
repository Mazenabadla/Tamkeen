import { useState, useEffect } from "react";

const STORAGE_KEY = "tamkeen_settings";

const DEFAULT_SETTINGS = {
  soundEnabled: false,
  showAyahReference: true,
  dailyGoal: 10,
  fontSize: "medium",
};

function loadSettings() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved
      ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) }
      : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export default function useSettings() {
  const [settings, setSettings] = useState(loadSettings);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(settings)); } catch {}
  }, [settings]);

  const updateSettings = (newSettings) => {
    setSettings((previous) => ({
      ...previous,
      ...newSettings,
    }));
  };

  const resetSettings = () => {
    setSettings(DEFAULT_SETTINGS);
  };

  return {
    settings,
    updateSettings,
    resetSettings,
  };
}