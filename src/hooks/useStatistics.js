import { useState, useEffect } from "react";

const STORAGE_KEY = "tamkeen_statistics";

const INITIAL_STATS = {
  totalQuestions: 0,
  correct: 0,
  assisted: 0,
  incorrect: 0,
  sessions: 0,
  breakdown: {},
  recentSessions: [],
};

function loadStatistics() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved
      ? { ...INITIAL_STATS, ...JSON.parse(saved) }
      : INITIAL_STATS;
  } catch {
    return INITIAL_STATS;
  }
}

export default function useStatistics() {
  const [stats, setStats] = useState(loadStatistics);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(stats)); } catch {}
  }, [stats]);

  const recordAnswer = ({ result, mode }) => {
    setStats((previous) => {
      const next = { ...previous };

      next.totalQuestions += 1;

      if (result === "correct") next.correct += 1;
      else if (result === "assisted") next.assisted += 1;
      else if (result === "incorrect") next.incorrect += 1;

      const modeStats = next.breakdown[mode] || {
        total: 0,
        correct: 0,
      };

      next.breakdown = {
        ...next.breakdown,
        [mode]: {
          total: modeStats.total + 1,
          correct:
            modeStats.correct + (result === "correct" ? 1 : 0),
        },
      };

      return next;
    });
  };

  const recordSession = (session) => {
    setStats((previous) => ({
      ...previous,
      sessions: previous.sessions + 1,
      recentSessions: [
        {
          id: `${Date.now()}`,
          title: session.title || "جلسة تدريبية",
          date: new Date().toLocaleDateString("ar"),
          total: session.total || 0,
        },
        ...previous.recentSessions,
      ].slice(0, 10),
    }));
  };

  return {
    stats,
    recordAnswer,
    recordSession,
  };
}