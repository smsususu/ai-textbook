import { ArrowRight, Bookmark, List } from 'lucide-react';
import { getLessonById, getLevelInfo, LEVELS, TOTAL_LESSONS } from '../data/lessons';
import { StepIndicator } from './StepIndicator';

interface DashboardViewProps {
  completedLessons: Record<number, string>;
  completedCount: number;
  weeklyCompletedCount: number;
  weeklyGoal: number;
  resumeLessonId: number | null;
  assetLessonIds: number[];
  onSetWeeklyGoal: (goal: number) => void;
  onOpenLesson: (lessonId: number) => void;
  onOpenCurriculum: () => void;
  onOpenAssets: () => void;
}

export function DashboardView({
  completedLessons,
  completedCount,
  weeklyCompletedCount,
  weeklyGoal,
  resumeLessonId,
  assetLessonIds,
  onSetWeeklyGoal,
  onOpenLesson,
  onOpenCurriculum,
  onOpenAssets,
}: DashboardViewProps) {
  const resumeLesson = resumeLessonId ? getLessonById(resumeLessonId) : undefined;
  const resumeLevel = resumeLesson ? getLevelInfo(resumeLesson.level) : undefined;

  const overallPercent = Math.round((completedCount / TOTAL_LESSONS) * 100);
  // First half emphasizes completed count; second half emphasizes remaining lessons
  const progressSummary =
    completedCount === TOTAL_LESSONS
      ? '全20回 修了'
      : completedCount >= 11
        ? `修了まで残り${TOTAL_LESSONS - completedCount}回`
        : `${completedCount}回完了`;

  const weeklyRemaining = Math.max(0, weeklyGoal - weeklyCompletedCount);
  const weeklyPercent = Math.min(100, Math.round((weeklyCompletedCount / weeklyGoal) * 100));

  return (
    <div className="mx-auto flex h-[calc(100dvh-3rem)] max-w-5xl flex-col justify-between overflow-y-auto px-4 py-3 sm:h-[calc(100dvh-3.5rem)] sm:px-6 sm:py-5">
      {/* Step indicator */}
      <StepIndicator
        current={1}
        label="今日のレッスンを開く"
        rightText={`${completedCount}/${TOTAL_LESSONS}回`}
      />

      {/* Main 1-screen content: vertical stack on mobile, balanced 2-column on desktop */}
      <div className="my-auto flex min-h-0 flex-col gap-3 py-2 lg:grid lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch lg:gap-6">
        {/* Topmost / Left Focal Anchor: つづきからはじめる */}
        <section
          aria-label="つづきからはじめる"
          className="flex flex-col justify-between rounded-2xl border border-[#1E3A5F]/20 bg-[#1E3A5F] p-4 text-white sm:p-6 dark:border-[#39557D] dark:bg-[#1B2D47]"
        >
          <div>
            <div className="flex items-baseline justify-between gap-2 text-[12px] font-medium text-white/80">
              <span>
                {completedCount === 0
                  ? 'つづきからはじめる（初回）'
                  : resumeLesson
                    ? 'つづきからはじめる'
                    : '全20回を修了しました'}
              </span>
              {resumeLesson && resumeLevel && (
                <span className="font-mono tabular-nums text-white/85">
                  {resumeLevel.label} · 第{resumeLesson.id}回 · 約{resumeLesson.durationMinutes}分
                </span>
              )}
            </div>

            {resumeLesson ? (
              <>
                <h1 className="headline-balance mt-1.5 text-[18px] font-bold leading-snug text-white sm:text-[22px]">
                  {resumeLesson.title}
                </h1>
                <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-white/85 sm:text-[14px]">
                  {resumeLesson.goal}
                </p>
              </>
            ) : (
              <>
                <h1 className="headline-balance mt-1.5 text-[18px] font-bold leading-snug text-white sm:text-[22px]">
                  学んだ型を使って自分の作品を作ろう
                </h1>
                <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-white/85 sm:text-[14px]">
                  全20回の図解と依頼文テンプレートは、いつでも見返してコピーできます。
                </p>
              </>
            )}
          </div>

          <div className="mt-3.5 sm:mt-5">
            {resumeLesson ? (
              <button
                type="button"
                onClick={() => onOpenLesson(resumeLesson.id)}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-[14.5px] font-bold text-[#1E3A5F] transition-colors hover:bg-[#F2F4F8] active:scale-[0.99] dark:bg-[#EBF2FB] dark:text-[#14253D]"
              >
                <span>
                  {completedCount === 0
                    ? '第1回の教科書をひらく'
                    : `第${resumeLesson.id}回の教科書をひらく`}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenAssets}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-[14.5px] font-bold text-[#1E3A5F] transition-colors hover:bg-[#F2F4F8]"
              >
                <span>たまった資産をひらく</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            )}
          </div>
        </section>

        {/* Right / Lower Stack: Concise Progress + Weekly Rhythm */}
        <div className="flex flex-col justify-between gap-3">
          {/* Concise Progress Card: count + bar + remaining + 3 compact milestones */}
          <section
            aria-label="全体の進捗"
            className="rounded-2xl border border-[#E2E0D8] bg-white p-3.5 sm:p-4 dark:border-[#2A3142] dark:bg-[#181C26]"
          >
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[13.5px] font-bold text-[#171923] dark:text-[#F1F3F7]">
                全体の進捗
              </span>
              <span className="font-mono text-[13px] font-bold tabular-nums text-[#1E3A5F] dark:text-[#9EC1EC]">
                {progressSummary}
                <span className="ml-1 text-[11.5px] font-normal text-[#555D70] dark:text-[#9CA8BE]">
                  ({completedCount}/{TOTAL_LESSONS})
                </span>
              </span>
            </div>
            <div
              className="mt-1.5 h-2.5 w-full overflow-hidden rounded-md bg-[#EAE8E0] dark:bg-[#252C3D]"
              role="progressbar"
              aria-valuenow={completedCount}
              aria-valuemin={0}
              aria-valuemax={TOTAL_LESSONS}
            >
              <div
                className="h-full rounded-md bg-[#1E3A5F] transition-all duration-300 dark:bg-[#7FA7D9]"
                style={{ width: `${overallPercent}%` }}
              />
            </div>

            {/* 3 Milestones in a single compact row (label+number same line, full-width bar underneath) */}
            <div className="mt-3 grid grid-cols-3 gap-2.5 border-t border-[#EEECE5] pt-2.5 dark:border-[#242B3B]">
              {LEVELS.map((lvl) => {
                const done = lvl.lessonIds.filter((id) => Boolean(completedLessons[id])).length;
                const total = lvl.lessonIds.length;
                const pct = Math.round((done / total) * 100);
                return (
                  <div key={lvl.id} className="min-w-0 space-y-1">
                    <div className="flex items-baseline justify-between gap-1">
                      <span className="truncate text-[12px] font-bold text-[#171923] dark:text-[#ECEFF5]">
                        {lvl.label}
                      </span>
                      <span className="shrink-0 font-mono text-[11.5px] font-semibold tabular-nums text-[#1E3A5F] dark:text-[#9EC1EC]">
                        {done}/{total}
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded bg-[#EAE8E0] dark:bg-[#252C3D]">
                      <div
                        className={`h-full rounded transition-all duration-300 ${
                          done === total
                            ? 'bg-[#1E6B4B] dark:bg-[#4DB085]'
                            : 'bg-[#1E3A5F]/80 dark:bg-[#7FA7D9]'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Compact Weekly Rhythm Card */}
          <section
            aria-label="今週の目標"
            className="rounded-2xl border border-[#E2E0D8] bg-white p-3.5 sm:p-4 dark:border-[#2A3142] dark:bg-[#181C26]"
          >
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[13.5px] font-bold text-[#171923] dark:text-[#F1F3F7]">
                今週の目標：週{weeklyGoal}回
              </span>
              <span className="shrink-0 font-mono text-[12.5px] font-bold tabular-nums text-[#1E6B4B] dark:text-[#66C79A]">
                {weeklyRemaining === 0
                  ? `達成 (${weeklyCompletedCount}/${weeklyGoal})`
                  : `あと${weeklyRemaining}回`}
              </span>
            </div>
            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-md bg-[#EAE8E0] dark:bg-[#252C3D]">
              <div
                className="h-full rounded-md bg-[#1E6B4B] transition-all duration-300 dark:bg-[#4DB085]"
                style={{ width: `${weeklyPercent}%` }}
              />
            </div>

            <div
              className="mt-2.5 grid grid-cols-4 gap-1 rounded-lg bg-[#F2F1EC] p-0.5 dark:bg-[#121620]"
              role="group"
              aria-label="週の目標回数を選ぶ"
            >
              {[2, 3, 4, 5].map((goal) => {
                const active = weeklyGoal === goal;
                return (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => onSetWeeklyGoal(goal)}
                    className={`min-h-[36px] rounded-md text-[12px] font-bold whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-white text-[#1E3A5F] shadow-xs dark:bg-[#232B3D] dark:text-[#EBF2FB]'
                        : 'text-[#555D70] hover:text-[#171923] dark:text-[#9CA8BE] dark:hover:text-white'
                    }`}
                  >
                    週{goal}回
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </div>

      {/* Bottom 2-button navigation row inside the 1-screen viewport (thumb zone) */}
      <div className="grid grid-cols-2 gap-2.5 pt-1">
        <button
          type="button"
          onClick={onOpenCurriculum}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#D5D2C7] bg-white px-3 text-[13.5px] font-bold text-[#171923] transition-colors hover:border-[#1E3A5F] dark:border-[#2A3142] dark:bg-[#181C26] dark:text-[#ECEFF5] dark:hover:border-[#7FA7D9]"
        >
          <List className="h-4 w-4 shrink-0 text-[#1E3A5F] dark:text-[#7FA7D9]" aria-hidden="true" />
          <span className="truncate">全20回から選ぶ</span>
        </button>

        <button
          type="button"
          onClick={onOpenAssets}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#D5D2C7] bg-white px-3 text-[13.5px] font-bold text-[#171923] transition-colors hover:border-[#1E3A5F] dark:border-[#2A3142] dark:bg-[#181C26] dark:text-[#ECEFF5] dark:hover:border-[#7FA7D9]"
        >
          <Bookmark
            className="h-4 w-4 shrink-0 text-[#1E3A5F] dark:text-[#7FA7D9]"
            aria-hidden="true"
          />
          <span className="truncate">たまった資産 ({assetLessonIds.length})</span>
        </button>
      </div>
    </div>
  );
}
