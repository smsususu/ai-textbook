import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import type { Lesson } from '../types';
import { getLessonById, getLevelInfo, TOTAL_LESSONS } from '../data/lessons';
import { DiagramRenderer } from './DiagramRenderer';
import { MiniPracticeCard } from './MiniPracticeCard';
import { PromptCard } from './PromptCard';
import { StepIndicator } from './StepIndicator';

interface LessonViewProps {
  lesson: Lesson;
  isCompleted: boolean;
  isManuallySaved: boolean;
  isMiniPracticeDone: boolean;
  onMarkMiniPracticeDone: () => void;
  onToggleSaveAsset: () => void;
  onNavigateHome: () => void;
  onGoToQuiz: () => void;
}

export function LessonView({
  lesson,
  isCompleted,
  isManuallySaved,
  isMiniPracticeDone,
  onMarkMiniPracticeDone,
  onToggleSaveAsset,
  onNavigateHome,
  onGoToQuiz,
}: LessonViewProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [reviewChoice, setReviewChoice] = useState<string | null>(null);

  const levelInfo = getLevelInfo(lesson.level);
  const prevLesson = lesson.id > 1 ? getLessonById(lesson.id - 1) : undefined;

  useEffect(() => {
    setReviewChoice(null);
    setScrollProgress(0);
  }, [lesson.id]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setScrollProgress(100);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, Math.round((window.scrollY / maxScroll) * 100))));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [lesson.id]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const reviewCorrect =
    prevLesson && reviewChoice !== null && reviewChoice === prevLesson.reviewQuestion.correctOptionId;

  return (
    <div className="relative pb-24">
      {/* Ultra-thin scroll progress bar right below top bar */}
      <div className="sticky top-12 z-20 h-1 w-full bg-[#EAE8E0] sm:top-14 dark:bg-[#232938]">
        <div
          className="h-full bg-[#1E3A5F] transition-[width] duration-150 dark:bg-[#7FA7D9]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="mx-auto max-w-5xl px-4 pt-4 sm:px-6 lg:grid lg:grid-cols-[220px_minmax(0,700px)] lg:justify-between lg:gap-10 lg:pt-7">
        {/* Desktop Left TOC */}
        <aside className="hidden lg:sticky lg:top-20 lg:block">
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-[13px] font-bold text-[#1E3A5F] hover:underline dark:text-[#9EC1EC]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>ホームへ戻る</span>
          </button>

          <nav
            aria-label="この回の目次"
            className="mt-4 space-y-1 border-t border-[#E2E0D8] pt-4 dark:border-[#2A3142]"
          >
            {prevLesson && (
              <button
                type="button"
                onClick={() => scrollToSection('section-review')}
                className="block w-full rounded-lg px-2.5 py-2 text-left text-[13px] font-medium text-[#4A5162] hover:bg-[#F2F1EC] hover:text-[#171923] dark:text-[#A3AEC2] dark:hover:bg-[#1E2432] dark:hover:text-white"
              >
                前回のミニ復習
              </button>
            )}
            {[
              { id: 'section-goal', label: '1. ゴールと使いどころ' },
              { id: 'section-diagrams', label: '2. 図解でつかむ' },
              { id: 'section-glossary', label: '3. 言葉の言い換え' },
              { id: 'section-practice', label: '4. 小さな実践' },
              { id: 'section-prompt', label: '5. AIへの頼み方の型' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="block w-full rounded-lg px-2.5 py-2 text-left text-[13px] font-medium text-[#4A5162] hover:bg-[#F2F1EC] hover:text-[#171923] dark:text-[#A3AEC2] dark:hover:bg-[#1E2432] dark:hover:text-white"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Scrollable Textbook Article (explicitly scrollable for diagrams & clear reading) */}
        <article className="min-w-0 space-y-7">
          {/* Step indicator: STEP 2/3 */}
          <StepIndicator
            current={2}
            label="教科書を見る（図解・実践・型）"
            rightText={`第${lesson.id}回 / 全${TOTAL_LESSONS}回`}
          />

          <header>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] text-[#555D70] dark:text-[#9CA8BE]">
              <span className="font-bold text-[#1E3A5F] dark:text-[#9EC1EC]">{levelInfo.label}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">第{lesson.id}回</span>
              <span aria-hidden="true">·</span>
              <span>目安 {lesson.durationMinutes}分</span>
              {isCompleted && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-bold text-[#1E6B4B] dark:text-[#66C79A]">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    完了済み
                  </span>
                </>
              )}
            </div>

            <h1 className="headline-balance mt-1.5 text-[22px] font-bold leading-snug text-[#171923] sm:text-[26px] dark:text-[#F1F3F7]">
              {lesson.title}
            </h1>

            {lesson.specialNotice && (
              <div
                className={`mt-3 flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-[13px] font-bold ${
                  lesson.id === 13
                    ? 'border-[#F0C1BA] bg-[#FDF2F0] text-[#8F281E] dark:border-[#6A2B26] dark:bg-[#2C1716] dark:text-[#F4B5AD]'
                    : 'border-[#C4D2E4] bg-[#F2F6FB] text-[#1E3A5F] dark:border-[#324A6B] dark:bg-[#172133] dark:text-[#B8D0EE]'
                }`}
              >
                {lesson.id === 13 ? (
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <Compass className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>
                  {lesson.id === 13
                    ? '【公開前は必須】AI連携アプリやサイトを公開する前に必ず押さえておく回です。'
                    : '【発展・選択】日常のAI利用には必須ではありません。興味がある方だけ気軽にどうぞ。'}
                </span>
              </div>
            )}
          </header>

          {/* 0. Previous Lesson 1-Question Mini Review (Lessons 2..20) */}
          {prevLesson && (
            <section
              id="section-review"
              aria-labelledby="heading-review"
              className="scroll-mt-20 rounded-2xl border border-[#D4D1C6] bg-[#F4F2EC] p-4 dark:border-[#2D3548] dark:bg-[#161B26]"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2
                  id="heading-review"
                  className="text-[13.5px] font-bold text-[#1E3A5F] dark:text-[#9EC1EC]"
                >
                  前回のミニ復習（第{prevLesson.id}回：{prevLesson.shortTitle}）
                </h2>
                <span className="text-[12px] text-[#555D70] dark:text-[#9CA8BE]">1問だけ思い出す</span>
              </div>

              <p className="mt-2 text-[14.5px] font-bold leading-snug text-[#171923] dark:text-[#F1F3F7]">
                {prevLesson.reviewQuestion.question}
              </p>

              <div className="mt-3 grid grid-cols-1 gap-2">
                {prevLesson.reviewQuestion.options.map((opt) => {
                  const picked = reviewChoice === opt.id;
                  const isRight = opt.id === prevLesson.reviewQuestion.correctOptionId;
                  const style = picked
                    ? isRight
                      ? 'border-[#1E6B4B] bg-[#EDF6F1] text-[#144D36] dark:border-[#4DB085] dark:bg-[#132920] dark:text-[#B4E8CE]'
                      : 'border-[#B43B2E] bg-[#FDF2F0] text-[#8F281E] dark:border-[#E06D60] dark:bg-[#2C1716] dark:text-[#F5BBB4]'
                    : 'border-[#DBD8CE] bg-white text-[#171923] hover:border-[#1E3A5F] dark:border-[#2E3649] dark:bg-[#1B202D] dark:text-[#ECEFF5]';

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setReviewChoice(opt.id)}
                      className={`min-h-[46px] rounded-xl border px-3.5 py-2.5 text-left text-[13.5px] font-medium leading-snug transition-colors ${style}`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {reviewChoice !== null && (
                <div className="mt-3 flex items-start gap-2 rounded-xl border border-[#E2E0D8] bg-white p-3 text-[13px] leading-relaxed text-[#2D3342] dark:border-[#2A3142] dark:bg-[#131722] dark:text-[#D5DCE8]">
                  {reviewCorrect ? (
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1E6B4B] dark:text-[#66C79A]"
                      aria-hidden="true"
                    />
                  ) : (
                    <XCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#B43B2E] dark:text-[#F08C80]"
                      aria-hidden="true"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <span className="font-bold">
                      {reviewCorrect ? 'よく覚えています！ ' : '思い出しておきましょう：'}
                    </span>
                    <span>{prevLesson.reviewQuestion.explanation}</span>
                  </div>
                  {!reviewCorrect && (
                    <button
                      type="button"
                      onClick={() => setReviewChoice(null)}
                      aria-label="もう一度選ぶ"
                      className="shrink-0 p-1 text-[#555D70] hover:text-[#171923] dark:text-[#9CA8BE]"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </button>
                  )}
                </div>
              )}
            </section>
          )}

          {/* 1. Goal (1 line) & Why Useful (2-3 lines) */}
          <section id="section-goal" className="scroll-mt-20 space-y-3">
            <div className="rounded-2xl border border-[#C7D2E2] bg-[#F3F6FA] p-4 dark:border-[#2F4563] dark:bg-[#162031]">
              <div className="text-[12px] font-bold text-[#1E3A5F] dark:text-[#9EC1EC]">
                今日のゴール
              </div>
              <p className="mt-1 text-[15px] font-bold leading-relaxed text-[#171923] dark:text-[#F1F3F7]">
                {lesson.goal}
              </p>
            </div>

            <div className="rounded-2xl border border-[#E2E0D8] bg-white p-4 dark:border-[#2A3142] dark:bg-[#181C26]">
              <div className="text-[12px] font-bold text-[#4A5162] dark:text-[#9CA8BE]">
                なぜ便利か
              </div>
              <p className="mt-1 text-[14.5px] leading-relaxed text-[#2D3342] dark:text-[#D5DCE8]">
                {lesson.whyUseful}
              </p>
            </div>
          </section>

          {/* 2. Diagrams (2+ self-explanatory figures, 1-line takeaway each) */}
          <section id="section-diagrams" className="scroll-mt-20 space-y-4">
            <h2 className="text-[17px] font-bold text-[#171923] dark:text-[#F1F3F7]">
              図解でつかむ
            </h2>
            {lesson.diagrams.map((diagram, idx) => (
              <DiagramRenderer key={idx} diagram={diagram} index={idx} />
            ))}
          </section>

          {/* 3. Word Paraphrases (Term -> Analogy -> 1-line plain wording) */}
          <section id="section-glossary" className="scroll-mt-20 space-y-3">
            <h2 className="text-[17px] font-bold text-[#171923] dark:text-[#F1F3F7]">
              言葉の言い換え
            </h2>
            <div className="divide-y divide-[#EEECE5] overflow-hidden rounded-2xl border border-[#E2E0D8] bg-white dark:divide-[#242B3B] dark:border-[#2A3142] dark:bg-[#181C26]">
              {lesson.glossary.map((item, idx) => (
                <div key={idx} className="p-4">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <span className="text-[15px] font-bold text-[#1E3A5F] dark:text-[#9EC1EC]">
                      {item.term}
                    </span>
                    <span className="text-[13.5px] font-bold text-[#171923] dark:text-[#F1F3F7]">
                      ＝「{item.analogy}」
                    </span>
                  </div>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-[#384052] dark:text-[#C4CDDC]">
                    {item.oneLiner}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Small Hands-on Practice */}
          <section id="section-practice" className="scroll-mt-20 space-y-3">
            <h2 className="text-[17px] font-bold text-[#171923] dark:text-[#F1F3F7]">
              小さな実践
            </h2>
            <MiniPracticeCard
              key={lesson.id}
              practice={lesson.miniPractice}
              isDone={isMiniPracticeDone}
              onComplete={onMarkMiniPracticeDone}
            />
          </section>

          {/* 5. Copyable Prompt Template */}
          <section id="section-prompt" className="scroll-mt-20 space-y-3">
            <h2 className="text-[17px] font-bold text-[#171923] dark:text-[#F1F3F7]">
              AIへの頼み方の型
            </h2>
            <PromptCard
              template={lesson.promptTemplate}
              isCompleted={isCompleted}
              isManuallySaved={isManuallySaved}
              onToggleSave={onToggleSaveAsset}
            />
          </section>

          {/* Bottom gentle prompt leading into fixed Quiz CTA */}
          <div className="rounded-2xl border border-[#D8DFEA] bg-[#F3F6FA] p-4 text-center dark:border-[#2C3E59] dark:bg-[#152031]">
            <p className="text-[13.5px] font-bold text-[#171923] dark:text-[#F1F3F7]">
              読み終わったら、1問だけの確認クイズへ進みましょう
            </p>
            <p className="mt-0.5 text-[12.5px] text-[#4A5162] dark:text-[#A3AEC2]">
              ペナルティなしで何度でも挑戦でき、完了するとこの回の型が資産に保存されます。
            </p>
          </div>
        </article>
      </div>

      {/* Fixed Bottom Action Bar (Always accessible on both mobile and desktop, compact 56px height) */}
      <div className="fixed right-0 bottom-0 left-0 z-30 border-t border-[#E2E0D8] bg-[#FAF9F6]/95 px-4 py-2 backdrop-blur-sm dark:border-[#2A3142] dark:bg-[#11141B]/95">
        <div className="mx-auto flex max-w-3xl items-center gap-2.5">
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1 rounded-xl border border-[#D2CFC4] bg-white px-3.5 text-[13px] font-bold text-[#171923] whitespace-nowrap transition-colors hover:border-[#1E3A5F] dark:border-[#323B50] dark:bg-[#181C26] dark:text-[#ECEFF5]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>ホーム</span>
          </button>

          <button
            type="button"
            onClick={onGoToQuiz}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#1E3A5F] px-4 text-[14px] font-bold text-white whitespace-nowrap transition-colors hover:bg-[#152A45] active:scale-[0.99] dark:bg-[#2E5485] dark:hover:bg-[#38659F]"
          >
            <span>クイズに挑戦する（STEP 3/3）</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
