import { useCallback, useEffect, useMemo, useState } from 'react';
import type { UserState } from '../types';
import { ALL_LESSONS } from '../data/lessons';

const STORAGE_KEY = 'ai_textbook_state_v1';

const DEFAULT_STATE: UserState = {
  version: 1,
  completedLessons: {},
  quizAnswers: {},
  miniPracticeDone: {},
  savedAssetIds: [],
  weeklyGoal: 3,
  lastVisitedLessonId: null,
  theme: null,
};

function readInitialState(): UserState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<UserState>;
    const goal =
      typeof parsed.weeklyGoal === 'number' && parsed.weeklyGoal >= 2 && parsed.weeklyGoal <= 5
        ? parsed.weeklyGoal
        : 3;
    return {
      version: 1,
      completedLessons:
        parsed.completedLessons && typeof parsed.completedLessons === 'object'
          ? parsed.completedLessons
          : {},
      quizAnswers:
        parsed.quizAnswers && typeof parsed.quizAnswers === 'object' ? parsed.quizAnswers : {},
      miniPracticeDone:
        parsed.miniPracticeDone && typeof parsed.miniPracticeDone === 'object'
          ? parsed.miniPracticeDone
          : {},
      savedAssetIds: Array.isArray(parsed.savedAssetIds)
        ? parsed.savedAssetIds.filter((id): id is number => typeof id === 'number')
        : [],
      weeklyGoal: goal,
      lastVisitedLessonId:
        typeof parsed.lastVisitedLessonId === 'number' ? parsed.lastVisitedLessonId : null,
      theme: parsed.theme === 'dark' || parsed.theme === 'light' ? parsed.theme : null,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

/** Monday 00:00:00 local time of the current week */
function getStartOfCurrentWeek(): Date {
  const now = new Date();
  const day = now.getDay(); // 0=Sun, 1=Mon, ...
  const diffToMonday = day === 0 ? -6 : 1 - day;
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() + diffToMonday);
  monday.setHours(0, 0, 0, 0);
  return monday;
}

export function useProgress() {
  const [state, setState] = useState<UserState>(readInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [state]);

  // Sync dark mode class on <html>
  const effectiveTheme: 'light' | 'dark' = useMemo(() => {
    if (state.theme) return state.theme;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  }, [state.theme]);

  useEffect(() => {
    const root = document.documentElement;
    if (effectiveTheme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [effectiveTheme]);

  const toggleTheme = useCallback(() => {
    setState((prev) => {
      const current =
        prev.theme ??
        (window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      return { ...prev, theme: current === 'dark' ? 'light' : 'dark' };
    });
  }, []);

  const markVisited = useCallback((lessonId: number) => {
    setState((prev) =>
      prev.lastVisitedLessonId === lessonId ? prev : { ...prev, lastVisitedLessonId: lessonId },
    );
  }, []);

  const recordQuizAnswer = useCallback(
    (lessonId: number, selectedId: string, isCorrect: boolean) => {
      setState((prev) => ({
        ...prev,
        quizAnswers: {
          ...prev.quizAnswers,
          [lessonId]: { selectedId, isCorrect },
        },
      }));
    },
    [],
  );

  const markMiniPracticeDone = useCallback((lessonId: number) => {
    setState((prev) =>
      prev.miniPracticeDone[lessonId]
        ? prev
        : {
            ...prev,
            miniPracticeDone: { ...prev.miniPracticeDone, [lessonId]: true },
          },
    );
  }, []);

  const completeLesson = useCallback((lessonId: number) => {
    setState((prev) => {
      const alreadyCompleted = Boolean(prev.completedLessons[lessonId]);
      const completedLessons = alreadyCompleted
        ? prev.completedLessons
        : { ...prev.completedLessons, [lessonId]: new Date().toISOString() };
      // Also ensure it is included in assets automatically
      return {
        ...prev,
        completedLessons,
      };
    });
  }, []);

  const toggleManualSaveAsset = useCallback((lessonId: number) => {
    setState((prev) => {
      const exists = prev.savedAssetIds.includes(lessonId);
      const nextSaved = exists
        ? prev.savedAssetIds.filter((id) => id !== lessonId)
        : [...prev.savedAssetIds, lessonId];
      return { ...prev, savedAssetIds: nextSaved };
    });
  }, []);

  const setWeeklyGoal = useCallback((goal: number) => {
    const clamped = Math.min(5, Math.max(2, Math.round(goal)));
    setState((prev) => ({ ...prev, weeklyGoal: clamped }));
  }, []);

  const completedIds = useMemo(
    () =>
      Object.keys(state.completedLessons)
        .map(Number)
        .filter((n) => !Number.isNaN(n))
        .sort((a, b) => a - b),
    [state.completedLessons],
  );

  const completedCount = completedIds.length;

  // Assets = completed lessons (auto-saved) UNION manually bookmarked lessons
  const assetLessonIds = useMemo(() => {
    const set = new Set<number>([...completedIds, ...state.savedAssetIds]);
    return Array.from(set).sort((a, b) => a - b);
  }, [completedIds, state.savedAssetIds]);

  const weeklyCompletedCount = useMemo(() => {
    const startOfWeek = getStartOfCurrentWeek().getTime();
    return Object.values(state.completedLessons).filter((iso) => {
      const t = Date.parse(iso);
      return !Number.isNaN(t) && t >= startOfWeek;
    }).length;
  }, [state.completedLessons]);

  // Determine "Resume" lesson:
  // If user last visited an uncompleted lesson, resume that one; otherwise first uncompleted lesson; if all done, null.
  const resumeLessonId = useMemo(() => {
    if (
      state.lastVisitedLessonId !== null &&
      !state.completedLessons[state.lastVisitedLessonId]
    ) {
      return state.lastVisitedLessonId;
    }
    const firstUnfinished = ALL_LESSONS.find((l) => !state.completedLessons[l.id]);
    return firstUnfinished ? firstUnfinished.id : null;
  }, [state.lastVisitedLessonId, state.completedLessons]);

  return {
    state,
    effectiveTheme,
    toggleTheme,
    markVisited,
    recordQuizAnswer,
    markMiniPracticeDone,
    completeLesson,
    toggleManualSaveAsset,
    setWeeklyGoal,
    completedIds,
    completedCount,
    assetLessonIds,
    weeklyCompletedCount,
    resumeLessonId,
  };
}
