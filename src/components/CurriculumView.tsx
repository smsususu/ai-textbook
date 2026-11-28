import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Circle,
  Compass,
} from 'lucide-react';
import type { LevelId } from '../types';
import { ALL_LESSONS, LEVELS } from '../data/lessons';

interface CurriculumViewProps {
  completedLessons: Record<number, string>;
  resumeLessonId: number | null;
  onOpenLesson: (lessonId: number) => void;
  onNavigateHome: () => void;
}

export function CurriculumView({
  completedLessons,
  resumeLessonId,
  onOpenLesson,
  onNavigateHome,
}: CurriculumViewProps) {
  const [filterLevel, setFilterLevel] = useState<'all' | LevelId>('all');

  const visibleLevels =
    filterLevel === 'all' ? LEVELS : LEVELS.filter((level) => level.id === filterLevel);

  return (
    <div className="mx-auto max-w-4xl px-4 pt-5 pb-16 sm:px-6 lg:pt-8">
      <button
        type="button"
        onClick={onNavigateHome}
        className="inline-flex min-h-[40px] items-center gap-1.5 text-[13px] font-bold text-[#1E3A5F] hover:underline dark:text-[#9EC1EC]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>ホームへ戻る</span>
      </button>

      <div className="mt-2">
        <h1 className="text-[20px] font-bold text-[#171923] sm:text-[22px] dark:text-[#F1F3F7]">
          全20回カリキュラム一覧
        </h1>
        <p className="mt-1 text-[13px] text-[#4A5162] dark:text-[#A3AEC2]">
          どの回からでも自由に開けます。迷ったら初級の第1回から順にどうぞ。
        </p>
      </div>

      {/* Interactive level filter tabs */}
      <div
        className="mt-4 grid grid-cols-4 gap-1 rounded-xl bg-[#EFECE4] p-1 dark:bg-[#181C26]"
        role="tablist"
        aria-label="レベルで絞り込む"
      >
        {(
          [
            { id: 'all', label: 'すべて' },
            { id: 'beginner', label: '初級' },
            { id: 'intermediate', label: '中級' },
            { id: 'advanced', label: '上級' },
          ] as const
        ).map((tab) => {
          const active = filterLevel === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilterLevel(tab.id)}
              className={`min-h-[44px] rounded-lg px-2 text-[13.5px] font-bold whitespace-nowrap transition-colors ${
                active
                  ? 'bg-white text-[#1E3A5F] shadow-xs dark:bg-[#263147] dark:text-white'
                  : 'text-[#4A5162] hover:text-[#171923] dark:text-[#9CA8BE] dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Grouped Lesson Lists */}
      <div className="mt-5 space-y-6">
        {visibleLevels.map((lvl) => {
          const lessonsInLevel = ALL_LESSONS.filter((l) => l.level === lvl.id);
          const doneCount = lessonsInLevel.filter((l) => Boolean(completedLessons[l.id])).length;

          return (
            <section key={lvl.id} aria-labelledby={`level-heading-${lvl.id}`}>
              <div className="mb-2.5 flex items-baseline justify-between gap-2 px-1">
                <div>
                  <h2
                    id={`level-heading-${lvl.id}`}
                    className="text-[15.5px] font-bold text-[#171923] dark:text-[#F1F3F7]"
                  >
                    {lvl.label}（全{lessonsInLevel.length}回）
                  </h2>
                  <p className="text-[12.5px] text-[#4A5162] dark:text-[#A3AEC2]">
                    {lvl.subtitle}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-[12.5px] font-semibold tabular-nums text-[#4A5162] dark:text-[#9CA8BE]">
                  {doneCount}/{lessonsInLevel.length} 完了
                </span>
              </div>

              <div className="divide-y divide-[#EEECE5] overflow-hidden rounded-2xl border border-[#E2E0D8] bg-white dark:divide-[#242B3B] dark:border-[#2A3142] dark:bg-[#181C26]">
                {lessonsInLevel.map((lesson) => {
                  const isDone = Boolean(completedLessons[lesson.id]);
                  const isNext = resumeLessonId === lesson.id;

                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => onOpenLesson(lesson.id)}
                      className={`flex min-h-[68px] w-full items-center gap-3.5 px-4 py-3.5 text-left transition-colors hover:bg-[#F7F6F1] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1E3A5F] dark:hover:bg-[#1F2534] ${
                        isNext ? 'bg-[#F3F6FA] dark:bg-[#192233]' : ''
                      }`}
                    >
                      <div className="shrink-0" aria-hidden="true">
                        {isDone ? (
                          <CheckCircle2 className="h-5 w-5 text-[#1E6B4B] dark:text-[#5DC293]" />
                        ) : (
                          <Circle
                            className={`h-5 w-5 ${
                              isNext
                                ? 'text-[#1E3A5F] dark:text-[#7FA7D9]'
                                : 'text-[#C2BEB3] dark:text-[#455068]'
                            }`}
                          />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px] text-[#555D70] dark:text-[#9CA8BE]">
                          <span className="font-mono font-semibold tabular-nums">
                            第{lesson.id}回
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>約{lesson.durationMinutes}分</span>
                          {isDone && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-bold text-[#1E6B4B] dark:text-[#66C79A]">
                                完了
                              </span>
                            </>
                          )}
                          {lesson.specialNotice && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span
                                className={`inline-flex items-center gap-1 font-bold ${
                                  lesson.id === 13
                                    ? 'text-[#B43B2E] dark:text-[#F08C80]'
                                    : 'text-[#1E3A5F] dark:text-[#9EC1EC]'
                                }`}
                              >
                                {lesson.id === 13 ? (
                                  <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                                ) : (
                                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                                )}
                                {lesson.specialNotice}
                              </span>
                            </>
                          )}
                        </div>
                        <div className="mt-0.5 text-[14.5px] font-bold leading-snug text-[#171923] dark:text-[#F1F3F7]">
                          {lesson.title}
                        </div>
                      </div>

                      <ChevronRight
                        className="h-4 w-4 shrink-0 text-[#868D9E] dark:text-[#7A879E]"
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      <p className="mt-8 text-center text-[12px] text-[#555D70] dark:text-[#8E9AB0]">
        学習履歴と保存した依頼文はこのブラウザ内（localStorage）にのみ保存されます
      </p>
    </div>
  );
}
