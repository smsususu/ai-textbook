import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Home,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import type { Lesson } from '../types';
import { getLessonById, getLevelInfo, TOTAL_LESSONS } from '../data/lessons';
import { StepIndicator } from './StepIndicator';

interface QuizViewProps {
  lesson: Lesson;
  completedCount: number;
  isCompleted: boolean;
  savedAnswer?: { selectedId: string; isCorrect: boolean };
  onAnswer: (selectedId: string, isCorrect: boolean) => void;
  onCompleteLesson: () => void;
  onBackToLesson: () => void;
  onNavigateLesson: (lessonId: number) => void;
  onNavigateHome: () => void;
  onNavigateAssets: () => void;
}

export function QuizView({
  lesson,
  completedCount,
  isCompleted,
  savedAnswer,
  onAnswer,
  onCompleteLesson,
  onBackToLesson,
  onNavigateLesson,
  onNavigateHome,
  onNavigateAssets,
}: QuizViewProps) {
  const [selectedId, setSelectedId] = useState<string | null>(savedAnswer?.selectedId ?? null);
  const [showCompleteScreen, setShowCompleteScreen] = useState(false);

  const nextLesson = lesson.id < TOTAL_LESSONS ? getLessonById(lesson.id + 1) : undefined;
  const nextLevel = nextLesson ? getLevelInfo(nextLesson.level) : undefined;

  useEffect(() => {
    setSelectedId(savedAnswer?.selectedId ?? null);
    setShowCompleteScreen(false);
  }, [lesson.id, savedAnswer?.selectedId]);

  const selectedOption = lesson.quiz.options.find((opt) => opt.id === selectedId);
  const isCorrect = selectedId !== null && selectedId === lesson.quiz.correctOptionId;

  const handleSelect = (optionId: string) => {
    const correct = optionId === lesson.quiz.correctOptionId;
    setSelectedId(optionId);
    onAnswer(optionId, correct);
  };

  const handleProceed = () => {
    onCompleteLesson();
    setShowCompleteScreen(true);
  };

  if (showCompleteScreen) {
    const updatedCompleted = isCompleted ? completedCount : completedCount + 1;
    return (
      <div className="mx-auto flex h-[calc(100dvh-3rem)] max-w-2xl flex-col justify-between overflow-y-auto px-4 py-3 sm:h-[calc(100dvh-3.5rem)] sm:px-6 sm:py-5">
        <StepIndicator
          current={3}
          label={`第${lesson.id}回 完了`}
          rightText={`${Math.min(TOTAL_LESSONS, updatedCompleted)}/${TOTAL_LESSONS}回`}
        />

        <div className="my-auto space-y-4 py-2">
          <div className="rounded-2xl border border-[#B6DBC8] bg-[#EDF6F1] p-4 dark:border-[#245440] dark:bg-[#132920]">
            <div className="flex items-center gap-2 text-[17px] font-bold text-[#144D36] dark:text-[#A9E0C5]">
              <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>第{lesson.id}回を完了しました！</span>
            </div>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#1E5C42] dark:text-[#86CFAF]">
              この回の「AIへの頼み方の型」と要点が「たまった資産」に保存されました。
            </p>
          </div>

          {nextLesson && nextLevel ? (
            <section
              aria-label="次の目標"
              className="rounded-2xl border border-[#C7D2E2] bg-white p-4 sm:p-5 dark:border-[#32435D] dark:bg-[#181C26]"
            >
              <div className="flex items-baseline justify-between gap-2 text-[12px] font-bold text-[#1E3A5F] dark:text-[#9EC1EC]">
                <span>次の目標</span>
                <span className="font-mono tabular-nums">
                  {nextLevel.label} · 第{nextLesson.id}回 · 目安{nextLesson.durationMinutes}分
                </span>
              </div>
              <h1 className="headline-balance mt-1.5 text-[17px] font-bold leading-snug text-[#171923] sm:text-[19px] dark:text-[#F1F3F7]">
                {nextLesson.title}
              </h1>
              <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[#4A5162] dark:text-[#A3AEC2]">
                {nextLesson.goal}
              </p>
            </section>
          ) : (
            <section
              aria-label="全20回修了"
              className="rounded-2xl border border-[#C7D2E2] bg-white p-5 dark:border-[#32435D] dark:bg-[#181C26]"
            >
              <div className="text-[12px] font-bold text-[#1E6B4B] dark:text-[#66C79A]">
                全20回 修了おめでとうございます
              </div>
              <h1 className="mt-1.5 text-[18px] font-bold leading-snug text-[#171923] dark:text-[#F1F3F7]">
                「作る・公開する・安全に使い続ける」土台が完成しました
              </h1>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#4A5162] dark:text-[#A3AEC2]">
                「たまった資産」に保存された依頼文の型は、自分のサイトや作品づくりでいつでもコピーして使えます。
              </p>
            </section>
          )}
        </div>

        {/* Fixed bottom buttons inside the 1-screen completion view */}
        <div className="space-y-2 pt-1">
          {nextLesson ? (
            <button
              type="button"
              onClick={() => onNavigateLesson(nextLesson.id)}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#1E3A5F] px-4 text-[14.5px] font-bold text-white transition-colors hover:bg-[#152A45] active:scale-[0.99] dark:bg-[#2E5485] dark:hover:bg-[#38659F]"
            >
              <span>次の回（第{nextLesson.id}回）をひらく</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onNavigateAssets}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#1E6B4B] px-4 text-[14.5px] font-bold text-white transition-colors hover:bg-[#17553B]"
            >
              <Bookmark className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>たまった資産をみる</span>
            </button>
          )}

          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-[#D5D2C7] bg-white px-4 text-[13.5px] font-bold text-[#171923] transition-colors hover:border-[#1E3A5F] dark:border-[#2A3142] dark:bg-[#181C26] dark:text-[#ECEFF5]"
          >
            <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>ホームへ戻る（STEP 1/3）</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex h-[calc(100dvh-3rem)] max-w-2xl flex-col justify-between overflow-y-auto px-4 py-3 sm:h-[calc(100dvh-3.5rem)] sm:px-6 sm:py-5">
      {/* Top: Step indicator (STEP 3/3) */}
      <StepIndicator
        current={3}
        label="確認クイズ（1問）"
        rightText={`第${lesson.id}回 · ${lesson.shortTitle}`}
      />

      {/* Middle: Question + 3 Option Buttons + Compact Feedback (1-line conclusion + max 2-line reason) */}
      <div className="my-auto flex min-h-0 flex-col gap-2.5 py-2">
        <h1 className="text-[14.5px] font-bold leading-snug text-[#171923] sm:text-[16.5px] dark:text-[#F1F3F7]">
          {lesson.quiz.question}
        </h1>

        <div className="space-y-2" role="radiogroup" aria-label="クイズの選択肢">
          {lesson.quiz.options.map((opt, idx) => {
            const isPicked = selectedId === opt.id;
            const isRightOption = opt.id === lesson.quiz.correctOptionId;
            const choiceMark = ['A', 'B', 'C'][idx] ?? String(idx + 1);

            let btnStyle =
              'border-[#DDDAD0] bg-white text-[#171923] hover:border-[#1E3A5F] dark:border-[#2F374A] dark:bg-[#181C26] dark:text-[#ECEFF5] dark:hover:border-[#7FA7D9]';

            if (isPicked) {
              btnStyle = isRightOption
                ? 'border-[#1E6B4B] bg-[#EDF6F1] text-[#144D36] dark:border-[#4DB085] dark:bg-[#132920] dark:text-[#B4E8CE]'
                : 'border-[#B43B2E] bg-[#FDF2F0] text-[#8F281E] dark:border-[#E06D60] dark:bg-[#2C1716] dark:text-[#F5BBB4]';
            }

            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={isPicked}
                onClick={() => handleSelect(opt.id)}
                className={`flex min-h-[48px] w-full items-start gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${btnStyle}`}
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-current/25 font-mono text-[11.5px] font-bold">
                  {choiceMark}
                </span>
                <span className="text-[13px] font-medium leading-snug sm:text-[14px]">
                  {opt.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Explanation area: 1-line conclusion + up to 2 lines reason */}
        {selectedOption ? (
          <div
            role="status"
            aria-live="polite"
            className={`rounded-xl border px-3.5 py-2.5 ${
              isCorrect
                ? 'border-[#B6DBC8] bg-[#EDF6F1] text-[#144D36] dark:border-[#245440] dark:bg-[#132920] dark:text-[#B4E8CE]'
                : 'border-[#F0C1BA] bg-[#FDF2F0] text-[#8F281E] dark:border-[#6A2B26] dark:bg-[#2C1716] dark:text-[#F4B5AD]'
            }`}
          >
            {/* 1-line conclusion */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-1.5 text-[13.5px] font-bold">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">正解です！要点をしっかり掴めました</span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">惜しい！何度でも選び直せます</span>
                  </>
                )}
              </div>
              {!isCorrect && (
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="inline-flex min-h-[32px] shrink-0 items-center gap-1 rounded-md border border-current/30 bg-white/75 px-2 text-[11.5px] font-bold text-current hover:bg-white dark:bg-black/20"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>選び直す</span>
                </button>
              )}
            </div>
            {/* Reason (max 2 lines) */}
            <p className="mt-1 line-clamp-2 text-[12.5px] leading-snug sm:text-[13.5px]">
              {selectedOption.explanation}
            </p>
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-[#D6D3C8] bg-[#F4F2EC]/70 px-3.5 py-2.5 text-[12.5px] text-[#555D70] dark:border-[#2C3346] dark:bg-[#161B26] dark:text-[#9CA8BE]">
            選択肢をタップすると、結論と理由が表示されます（ペナルティなし・何度でも再挑戦できます）。
          </div>
        )}
      </div>

      {/* Fixed Bottom Controls inside the 1-screen layout */}
      <div className="flex items-center gap-2.5 pt-1">
        <button
          type="button"
          onClick={onBackToLesson}
          className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[#D5D2C7] bg-white px-3.5 text-[13px] font-bold text-[#171923] whitespace-nowrap transition-colors hover:border-[#1E3A5F] dark:border-[#2A3142] dark:bg-[#181C26] dark:text-[#ECEFF5]"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>教科書へ</span>
        </button>

        <button
          type="button"
          disabled={!selectedOption}
          onClick={handleProceed}
          className={`inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl px-4 text-[14px] font-bold whitespace-nowrap transition-colors ${
            selectedOption
              ? 'bg-[#1E3A5F] text-white hover:bg-[#152A45] active:scale-[0.99] dark:bg-[#2E5485] dark:hover:bg-[#38659F]'
              : 'cursor-not-allowed bg-[#E2E0D8] text-[#7D8494] dark:bg-[#232938] dark:text-[#667085]'
          }`}
        >
          <span>
            {!selectedOption
              ? '答えを選んで次へ'
              : isCorrect
                ? '次へ（この回を完了）'
                : 'このまま次へ進む'}
          </span>
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
