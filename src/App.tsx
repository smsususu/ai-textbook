import { useCallback, useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { getLessonById } from './data/lessons';
import { useProgress } from './hooks/useProgress';
import { DashboardView } from './components/DashboardView';
import { CurriculumView } from './components/CurriculumView';
import { LessonView } from './components/LessonView';
import { QuizView } from './components/QuizView';
import { AssetsView } from './components/AssetsView';

type Route =
  | { view: 'home' }
  | { view: 'curriculum' }
  | { view: 'assets' }
  | { view: 'lesson'; lessonId: number }
  | { view: 'quiz'; lessonId: number };

function parseHashRoute(): Route {
  const hash = window.location.hash.replace(/^#/, '');
  if (hash === '/lessons') {
    return { view: 'curriculum' };
  }
  if (hash === '/assets') {
    return { view: 'assets' };
  }
  const quizMatch = hash.match(/^\/lesson\/(\d+)\/quiz$/);
  if (quizMatch) {
    const id = Number(quizMatch[1]);
    if (getLessonById(id)) {
      return { view: 'quiz', lessonId: id };
    }
  }
  const lessonMatch = hash.match(/^\/lesson\/(\d+)$/);
  if (lessonMatch) {
    const id = Number(lessonMatch[1]);
    if (getLessonById(id)) {
      return { view: 'lesson', lessonId: id };
    }
  }
  return { view: 'home' };
}

export default function App() {
  const [route, setRoute] = useState<Route>(parseHashRoute);
  const {
    state,
    effectiveTheme,
    toggleTheme,
    markVisited,
    recordQuizAnswer,
    markMiniPracticeDone,
    completeLesson,
    toggleManualSaveAsset,
    setWeeklyGoal,
    completedCount,
    assetLessonIds,
    weeklyCompletedCount,
    resumeLessonId,
  } = useProgress();

  // Hash navigation works safely under any GitHub Pages subpath (e.g., /repo-name/)
  const navigateTo = useCallback((nextHash: string) => {
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute(parseHashRoute());
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (route.view === 'lesson' || route.view === 'quiz') {
      markVisited(route.lessonId);
    }
  }, [route, markVisited]);

  const activeLesson =
    route.view === 'lesson' || route.view === 'quiz'
      ? getLessonById(route.lessonId)
      : undefined;

  return (
    <div className="min-h-[100dvh] bg-transparent text-[#1A1D24] transition-colors dark:text-[#F1F3F6]">
      {/* Top Bar: Crisp pixel-border single-row header (48px mobile / 56px desktop) */}
      <header className="sticky top-0 z-30 border-b-2 border-[#1A1D24] bg-[#FBFBF9] dark:border-[#4B556A] dark:bg-[#12151C]">
        <div className="mx-auto flex h-12 max-w-6xl items-center justify-between gap-2 px-3.5 sm:h-14 sm:gap-4 sm:px-6">
          <button
            type="button"
            onClick={() => navigateTo('#/')}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-[#1A1D24] hover:opacity-80 dark:text-[#F1F3F6]"
          >
            {/* Minimal pixel-square emblem (no emojis) */}
            <svg
              width="16"
              height="16"
              viewBox="0 0 8 8"
              fill="none"
              shapeRendering="crispEdges"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect x="0" y="0" width="8" height="8" fill="#1A1D24" className="dark:fill-[#7EA6D6]" />
              <rect x="1" y="1" width="6" height="6" fill="#223A5E" className="dark:fill-[#1A1E29]" />
              <rect x="2" y="2" width="2" height="2" fill="#FBFBF9" />
              <rect x="4" y="4" width="2" height="2" fill="#5EC295" />
            </svg>
            <span className="font-pixel text-[16px] font-bold tracking-wider sm:text-[18px]">
              AI活用教科書
            </span>
          </button>

          <nav aria-label="主要メニュー" className="flex items-center gap-3 sm:gap-6">
            <button
              type="button"
              onClick={() => navigateTo('#/')}
              className={`min-h-[44px] text-[13px] font-bold whitespace-nowrap shrink-0 transition-colors sm:text-[13.5px] ${
                route.view === 'home'
                  ? 'text-[#223A5E] underline decoration-2 underline-offset-4 dark:text-[#9EC1EC]'
                  : 'text-[#4A5264] hover:text-[#1A1D24] dark:text-[#A2AEC4] dark:hover:text-white'
              }`}
            >
              ホーム
            </button>
            <button
              type="button"
              onClick={() => navigateTo('#/lessons')}
              className={`min-h-[44px] text-[13px] font-bold whitespace-nowrap shrink-0 transition-colors sm:text-[13.5px] ${
                route.view === 'curriculum'
                  ? 'text-[#223A5E] underline decoration-2 underline-offset-4 dark:text-[#9EC1EC]'
                  : 'text-[#4A5264] hover:text-[#1A1D24] dark:text-[#A2AEC4] dark:hover:text-white'
              }`}
            >
              全20回
            </button>
            <button
              type="button"
              onClick={() => navigateTo('#/assets')}
              className={`min-h-[44px] text-[13px] font-bold whitespace-nowrap shrink-0 transition-colors sm:text-[13.5px] ${
                route.view === 'assets'
                  ? 'text-[#223A5E] underline decoration-2 underline-offset-4 dark:text-[#9EC1EC]'
                  : 'text-[#4A5264] hover:text-[#1A1D24] dark:text-[#A2AEC4] dark:hover:text-white'
              }`}
            >
              資産
              <span className="ml-0.5 font-mono text-[11.5px] tabular-nums opacity-85">
                ({assetLessonIds.length})
              </span>
            </button>
          </nav>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={effectiveTheme === 'dark' ? 'ライトモードへ切替' : 'ダークモードへ切替'}
            className="pixel-btn inline-flex h-9 w-9 shrink-0 items-center justify-center bg-white text-[#1A1D24] hover:bg-[#F4F3EE] dark:bg-[#1A1E29] dark:text-[#F1F3F6]"
          >
            {effectiveTheme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      <main>
        {route.view === 'home' && (
          <DashboardView
            completedLessons={state.completedLessons}
            completedCount={completedCount}
            weeklyCompletedCount={weeklyCompletedCount}
            weeklyGoal={state.weeklyGoal}
            resumeLessonId={resumeLessonId}
            assetLessonIds={assetLessonIds}
            onSetWeeklyGoal={setWeeklyGoal}
            onOpenLesson={(id) => navigateTo(`#/lesson/${id}`)}
            onOpenCurriculum={() => navigateTo('#/lessons')}
            onOpenAssets={() => navigateTo('#/assets')}
          />
        )}

        {route.view === 'curriculum' && (
          <CurriculumView
            completedLessons={state.completedLessons}
            resumeLessonId={resumeLessonId}
            onOpenLesson={(id) => navigateTo(`#/lesson/${id}`)}
            onNavigateHome={() => navigateTo('#/')}
          />
        )}

        {route.view === 'lesson' && activeLesson && (
          <LessonView
            lesson={activeLesson}
            isCompleted={Boolean(state.completedLessons[activeLesson.id])}
            isManuallySaved={state.savedAssetIds.includes(activeLesson.id)}
            isMiniPracticeDone={Boolean(state.miniPracticeDone[activeLesson.id])}
            onMarkMiniPracticeDone={() => markMiniPracticeDone(activeLesson.id)}
            onToggleSaveAsset={() => toggleManualSaveAsset(activeLesson.id)}
            onNavigateHome={() => navigateTo('#/')}
            onGoToQuiz={() => navigateTo(`#/lesson/${activeLesson.id}/quiz`)}
          />
        )}

        {route.view === 'quiz' && activeLesson && (
          <QuizView
            lesson={activeLesson}
            completedCount={completedCount}
            isCompleted={Boolean(state.completedLessons[activeLesson.id])}
            savedAnswer={state.quizAnswers[activeLesson.id]}
            onAnswer={(selectedId, isCorrect) =>
              recordQuizAnswer(activeLesson.id, selectedId, isCorrect)
            }
            onCompleteLesson={() => completeLesson(activeLesson.id)}
            onBackToLesson={() => navigateTo(`#/lesson/${activeLesson.id}`)}
            onNavigateLesson={(id) => navigateTo(`#/lesson/${id}`)}
            onNavigateHome={() => navigateTo('#/')}
            onNavigateAssets={() => navigateTo('#/assets')}
          />
        )}

        {route.view === 'assets' && (
          <AssetsView
            assetLessonIds={assetLessonIds}
            completedLessons={state.completedLessons}
            savedAssetIds={state.savedAssetIds}
            onToggleManualSave={toggleManualSaveAsset}
            onOpenLesson={(id) => navigateTo(`#/lesson/${id}`)}
            onNavigateHome={() => navigateTo('#/')}
          />
        )}
      </main>
    </div>
  );
}
