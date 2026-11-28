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
import { SumisuMascot } from './SumisuMascot';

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

        <div className="my-auto space-y-3.5 py-2">
          {/* Completion banner with celebrating pixel mascot "すみす" */}
          <div className="pixel-box flex items-center gap-3.5 bg-[#ECF6F1] p-4 dark:bg-[#132920]">
            <div className="shrink-0 border-2 border-[#1A1D24] bg-white p-1 dark:border-[#5EC295] dark:bg-[#12151C]">
              <SumisuMascot pose="celebrate" size={56} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="font-pixel flex items-center gap-1.5 text-[17px] font-bold text-[#144732] dark:text-[#B4E8CE]">
                <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>第{lesson.id}回を完了しました！</span>
              </div>
              <p className="mt-1 text-[13px] leading-relaxed text-[#1D5A40] dark:text-[#86CFAF]">
                この回の「AIへの頼み方の型」と要点が「たまった資産」に保存されました。
              </p>
            </div>
          </div>

          {nextLesson && nextLevel ? (
            <section
              aria-label="次の目標"
              className="pixel-box-sm bg-white p-4 sm:p-5 dark:bg-[#1A1E29]"
            >
              <div className="flex items-baseline justify-between gap-2 text-[12px] font-bold text-[#223A5E] dark:text-[#9EC1EC]">
                <span className="font-pixel">次の目標</span>
                <span className="font-mono tabular-nums">
                  {nextLevel.label} · 第{nextLesson.id}回 · 目安{nextLesson.durationMinutes}分
                </span>
              </div>
              <h1 className="font-pixel headline-balance mt-1.5 text-[17px] font-bold leading-snug text-[#1A1D24] sm:text-[19px] dark:text-[#F1F3F6]">
                {nextLesson.title}
              </h1>
              <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[#4A5264] dark:text-[#A2AEC4]">
                {nextLesson.goal}
              </p>
            </section>
          ) : (
            <section
              aria-label="全20回修了"
              className="pixel-box-sm bg-white p-5 dark:bg-[#1A1E29]"
            >
              <div className="font-pixel text-[13px] font-bold text-[#1D6B4B] dark:text-[#5EC295]">
                全20回 修了おめでとうございます
              </div>
              <h1 className="font-pixel mt-1.5 text-[18px] font-bold leading-snug text-[#1A1D24] dark:text-[#F1F3F6]">
                「作る・公開する・安全に使い続ける」土台が完成しました
              </h1>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#4A5264] dark:text-[#A2AEC4]">
                「たまった資産」に保存された依頼文の型は、自分のサイトや作品づくりでいつでもコピーして使えます。
              </p>
            </section>
          )}
        </div>

        {/* Fixed bottom buttons inside the 1-screen completion view */}
        <div className="space-y-2.5 pt-1">
          {nextLesson ? (
            <button
              type="button"
              onClick={() => onNavigateLesson(nextLesson.id)}
              className="pixel-btn inline-flex min-h-[46px] w-full items-center justify-center gap-2 bg-[#223A5E] px-4 text-[14.5px] font-bold text-white hover:bg-[#192B47] dark:bg-[#2C4E7E] dark:hover:bg-[#36609B]"
            >
              <span>次の回（第{nextLesson.id}回）をひらく</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onNavigateAssets}
              className="pixel-btn inline-flex min-h-[46px] w-full items-center justify-center gap-2 bg-[#1D6B4B] px-4 text-[14.5px] font-bold text-white hover:bg-[#16553B]"
            >
              <Bookmark className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>たまった資産をみる</span>
            </button>
          )}

          <button
            type="button"
            onClick={onNavigateHome}
            className="pixel-btn inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 bg-white px-4 text-[13.5px] font-bold text-[#1A1D24] hover:bg-[#F4F3EE] dark:bg-[#1A1E29] dark:text-[#ECEFF5]"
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

      {/* Middle: Question + 3 Option Buttons + Specific Feedback (1-line conclusion + max 2-line reason) */}
      <div className="my-auto flex min-h-0 flex-col gap-2.5 py-2">
        <div className="pixel-box-sm bg-white p-3.5 dark:bg-[#1A1E29]">
          <h1 className="text-[14.5px] font-bold leading-snug text-[#1A1D24] sm:text-[16px] dark:text-[#F1F3F6]">
            {lesson.quiz.question}
          </h1>
        </div>

        <div className="space-y-2" role="radiogroup" aria-label="クイズの選択肢">
          {lesson.quiz.options.map((opt, idx) => {
            const isPicked = selectedId === opt.id;
            const isRightOption = opt.id === lesson.quiz.correctOptionId;
            const choiceMark = ['A', 'B', 'C'][idx] ?? String(idx + 1);

            let btnStyle =
              'border-[#1A1D24]/60 bg-white text-[#1A1D24] hover:border-[#223A5E] hover:bg-[#EEF3F9]/60 dark:border-[#4B556A] dark:bg-[#1A1E29] dark:text-[#ECEFF5] dark:hover:border-[#7EA6D6]';

            if (isPicked) {
              btnStyle = isRightOption
                ? 'border-[#1D6B4B] bg-[#ECF6F1] text-[#144732] dark:border-[#5EC295] dark:bg-[#132920] dark:text-[#B4E8CE]'
                : 'border-[#B53D30] bg-[#FDF1EF] text-[#8B271D] dark:border-[#E57A6E] dark:bg-[#2C1716] dark:text-[#F5BBB4]';
            }

            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={isPicked}
                onClick={() => handleSelect(opt.id)}
                className={`flex min-h-[46px] w-full items-start gap-2.5 border-[1.5px] px-3 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#223A5E] ${btnStyle}`}
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-current/40 font-mono text-[11.5px] font-bold">
                  {choiceMark}
                </span>
                <span className="text-[13px] font-medium leading-snug sm:text-[14px]">
                  {opt.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Specific explanation area: 1-line specific conclusion + max 2 lines reason */}
        {selectedOption ? (
          <div
            role="status"
            aria-live="polite"
            className={`border-[1.5px] px-3.5 py-2.5 ${
              isCorrect
                ? 'border-[#1D6B4B] bg-[#ECF6F1] text-[#144732] dark:border-[#5EC295] dark:bg-[#132920] dark:text-[#B4E8CE]'
                : 'border-[#B53D30] bg-[#FDF1EF] text-[#8B271D] dark:border-[#E57A6E] dark:bg-[#2C1716] dark:text-[#F5BBB4]'
            }`}
          >
            {/* 1-line specific conclusion from quiz option data */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-1.5 text-[13px] font-bold">
                {isCorrect ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span className="truncate">{selectedOption.conclusion}</span>
              </div>
              {!isCorrect && (
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="inline-flex min-h-[30px] shrink-0 items-center gap-1 border border-current/45 bg-white/85 px-2 text-[11.5px] font-bold text-current hover:bg-white dark:bg-black/25"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>選び直す</span>
                </button>
              )}
            </div>
            {/* Concrete reason (max 2 lines) */}
            <p className="mt-1 line-clamp-2 text-[12.5px] leading-snug sm:text-[13px]">
              {selectedOption.explanation}
            </p>
          </div>
        ) : (
          <div className="border-[1.5px] border-dashed border-[#1A1D24]/35 bg-[#F4F3EE]/85 px-3.5 py-2.5 text-[12.5px] text-[#4A5264] dark:border-[#3F485C] dark:bg-[#161B26] dark:text-[#A2AEC4]">
            選択肢をタップすると、結論と理由が表示されます（ペナルティなし・何度でも再挑戦できます）。
          </div>
        )}
      </div>

      {/* Fixed Bottom Controls inside the 1-screen layout */}
      <div className="flex items-center gap-2.5 pt-1">
        <button
          type="button"
          onClick={onBackToLesson}
          className="pixel-btn inline-flex min-h-[46px] shrink-0 items-center justify-center gap-1.5 bg-white px-3.5 text-[13px] font-bold text-[#1A1D24] whitespace-nowrap hover:bg-[#F4F3EE] dark:bg-[#1A1E29] dark:text-[#ECEFF5]"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>教科書へ</span>
        </button>

        <button
          type="button"
          disabled={!selectedOption}
          onClick={handleProceed}
          className={`inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 px-4 text-[14px] font-bold whitespace-nowrap transition-colors ${
            selectedOption
              ? 'pixel-btn bg-[#223A5E] text-white hover:bg-[#192B47] dark:bg-[#2C4E7E] dark:hover:bg-[#36609B]'
              : 'cursor-not-allowed border-2 border-[#1A1D24]/25 bg-[#EAE9E2] text-[#7D8494] dark:border-[#30374A] dark:bg-[#1D2230] dark:text-[#667085]'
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
