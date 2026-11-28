import { ArrowRight, Bookmark, List } from 'lucide-react';
import { getLessonById, getLevelInfo, LEVELS, TOTAL_LESSONS } from '../data/lessons';
import { StepIndicator } from './StepIndicator';
import { SumisuMascot } from './SumisuMascot';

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
      {/* Step indicator: STEP 1/3 */}
      <StepIndicator
        current={1}
        label="今日のレッスンを開く"
        rightText={`${completedCount}/${TOTAL_LESSONS}回`}
      />

      {/* Main 1-screen content: vertical stack on mobile, balanced 2-column on desktop */}
      <div className="my-auto flex min-h-0 flex-col gap-3 py-2 lg:grid lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch lg:gap-6">
        {/* Topmost / Left Focal Anchor: つづきからはじめる + すみす */}
        <section
          aria-label="つづきからはじめる"
          className="pixel-box flex flex-col justify-between bg-[#223A5E] p-4 text-white sm:p-6 dark:bg-[#1B2D47]"
        >
          <div>
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-[11.5px] font-bold text-white/85">
                  <span>
                    {completedCount === 0
                      ? 'つづきからはじめる（初回）'
                      : resumeLesson
                        ? 'つづきからはじめる'
                        : '全20回を修了しました'}
                  </span>
                  {resumeLesson && resumeLevel && (
                    <span className="font-mono tabular-nums text-white/90">
                      · {resumeLevel.label} 第{resumeLesson.id}回 · 約{resumeLesson.durationMinutes}分
                    </span>
                  )}
                </div>

                {resumeLesson ? (
                  <h1 className="font-pixel headline-balance mt-1.5 text-[18px] font-bold leading-snug text-white sm:text-[22px]">
                    {resumeLesson.title}
                  </h1>
                ) : (
                  <h1 className="font-pixel headline-balance mt-1.5 text-[18px] font-bold leading-snug text-white sm:text-[22px]">
                    学んだ型を使って自分の作品を作ろう
                  </h1>
                )}
              </div>

              {/* Pixel mascot "すみす" tucked neatly in a crisp frame */}
              <div className="shrink-0 border-2 border-[#1A1D24] bg-[#FBFBF9] p-1 dark:border-[#7EA6D6] dark:bg-[#12151C]">
                <SumisuMascot pose="working" size={48} />
              </div>
            </div>

            <p className="mt-2 line-clamp-2 text-[12.5px] leading-relaxed text-white/90 sm:text-[13.5px]">
              {resumeLesson
                ? resumeLesson.goal
                : '全20回の図解と依頼文テンプレートは、いつでも見返してコピーできます。'}
            </p>
          </div>

          <div className="mt-3.5 sm:mt-5">
            {resumeLesson ? (
              <button
                type="button"
                onClick={() => onOpenLesson(resumeLesson.id)}
                className="pixel-btn inline-flex min-h-[46px] w-full items-center justify-center gap-2 bg-white px-4 py-2.5 text-[14.5px] font-bold text-[#1A1D24] hover:bg-[#F4F3EE] dark:bg-[#EBF2FB] dark:text-[#14253D]"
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
                className="pixel-btn inline-flex min-h-[46px] w-full items-center justify-center gap-2 bg-white px-4 py-2.5 text-[14.5px] font-bold text-[#1A1D24] hover:bg-[#F4F3EE]"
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
            className="pixel-box-sm bg-white p-3.5 sm:p-4 dark:bg-[#1A1E29]"
          >
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-pixel text-[14px] font-bold text-[#1A1D24] dark:text-[#F1F3F6]">
                全体の進捗
              </span>
              <span className="font-mono text-[13px] font-bold tabular-nums text-[#223A5E] dark:text-[#9EC1EC]">
                {progressSummary}
                <span className="ml-1 text-[11.5px] font-normal text-[#4A5264] dark:text-[#A2AEC4]">
                  ({completedCount}/{TOTAL_LESSONS})
                </span>
              </span>
            </div>
            <div
              className="mt-1.5 h-3 w-full border border-[#1A1D24]/45 bg-[#F2F1EC] dark:border-[#4B556A] dark:bg-[#12151C]"
              role="progressbar"
              aria-valuenow={completedCount}
              aria-valuemin={0}
              aria-valuemax={TOTAL_LESSONS}
            >
              <div
                className="h-full bg-[#223A5E] transition-all duration-300 dark:bg-[#7EA6D6]"
                style={{ width: `${overallPercent}%` }}
              />
            </div>

            <div className="pixel-divider my-2.5" aria-hidden="true" />

            {/* 3 Milestones in a single compact row */}
            <div className="grid grid-cols-3 gap-2.5">
              {LEVELS.map((lvl) => {
                const done = lvl.lessonIds.filter((id) => Boolean(completedLessons[id])).length;
                const total = lvl.lessonIds.length;
                const pct = Math.round((done / total) * 100);
                return (
                  <div key={lvl.id} className="min-w-0 space-y-1">
                    <div className="flex items-baseline justify-between gap-1">
                      <span className="truncate text-[12px] font-bold text-[#1A1D24] dark:text-[#ECEFF5]">
                        {lvl.label}
                      </span>
                      <span className="shrink-0 font-mono text-[11.5px] font-bold tabular-nums text-[#223A5E] dark:text-[#9EC1EC]">
                        {done}/{total}
                      </span>
                    </div>
                    <div className="h-2 w-full border border-[#1A1D24]/35 bg-[#F2F1EC] dark:border-[#4B556A] dark:bg-[#12151C]">
                      <div
                        className={`h-full transition-all duration-300 ${
                          done === total
                            ? 'bg-[#1D6B4B] dark:bg-[#5EC295]'
                            : 'bg-[#223A5E] dark:bg-[#7EA6D6]'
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
            className="pixel-box-sm bg-white p-3.5 sm:p-4 dark:bg-[#1A1E29]"
          >
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-pixel text-[14px] font-bold text-[#1A1D24] dark:text-[#F1F3F6]">
                今週の目標：週{weeklyGoal}回
              </span>
              <span className="shrink-0 font-mono text-[12.5px] font-bold tabular-nums text-[#1D6B4B] dark:text-[#5EC295]">
                {weeklyRemaining === 0
                  ? `達成 (${weeklyCompletedCount}/${weeklyGoal})`
                  : `あと${weeklyRemaining}回`}
              </span>
            </div>
            <div className="mt-1.5 h-2.5 w-full border border-[#1A1D24]/45 bg-[#F2F1EC] dark:border-[#4B556A] dark:bg-[#12151C]">
              <div
                className="h-full bg-[#1D6B4B] transition-all duration-300 dark:bg-[#5EC295]"
                style={{ width: `${weeklyPercent}%` }}
              />
            </div>

            <div
              className="mt-2.5 grid grid-cols-4 gap-1 border border-[#1A1D24]/35 bg-[#F4F3EE] p-1 dark:border-[#3F485C] dark:bg-[#12151C]"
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
                    className={`min-h-[34px] text-[12px] font-bold whitespace-nowrap transition-colors ${
                      active
                        ? 'border border-[#1A1D24] bg-[#223A5E] text-white dark:border-[#7EA6D6] dark:bg-[#2C4E7E] dark:text-white'
                        : 'text-[#4A5264] hover:text-[#1A1D24] dark:text-[#A2AEC4] dark:hover:text-white'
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
          className="pixel-btn inline-flex min-h-[46px] items-center justify-center gap-2 bg-white px-3 text-[13.5px] font-bold text-[#1A1D24] hover:bg-[#F4F3EE] dark:bg-[#1A1E29] dark:text-[#ECEFF5] dark:hover:bg-[#232837]"
        >
          <List className="h-4 w-4 shrink-0 text-[#223A5E] dark:text-[#7EA6D6]" aria-hidden="true" />
          <span className="truncate">全20回から選ぶ</span>
        </button>

        <button
          type="button"
          onClick={onOpenAssets}
          className="pixel-btn inline-flex min-h-[46px] items-center justify-center gap-2 bg-white px-3 text-[13.5px] font-bold text-[#1A1D24] hover:bg-[#F4F3EE] dark:bg-[#1A1E29] dark:text-[#ECEFF5] dark:hover:bg-[#232837]"
        >
          <Bookmark
            className="h-4 w-4 shrink-0 text-[#223A5E] dark:text-[#7EA6D6]"
            aria-hidden="true"
          />
          <span className="truncate">たまった資産 ({assetLessonIds.length})</span>
        </button>
      </div>
    </div>
  );
}
