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

function SectionHeading({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-2">
      <span
        className="inline-block h-2.5 w-2.5 shrink-0 bg-[#223A5E] dark:bg-[#7EA6D6]"
        aria-hidden="true"
      />
      <h2 className="font-pixel text-[18px] font-bold text-[#1A1D24] dark:text-[#F1F3F6]">
        {title}
      </h2>
    </div>
  );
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
      <div className="sticky top-12 z-20 h-1.5 w-full border-b border-[#1A1D24]/25 bg-[#F2F1EC] sm:top-14 dark:border-[#3F485C] dark:bg-[#1A1E29]">
        <div
          className="h-full bg-[#223A5E] transition-[width] duration-150 dark:bg-[#7EA6D6]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="mx-auto max-w-5xl px-4 pt-4 sm:px-6 lg:grid lg:grid-cols-[224px_minmax(0,700px)] lg:justify-between lg:gap-10 lg:pt-7">
        {/* Desktop Left TOC */}
        <aside className="hidden lg:sticky lg:top-20 lg:block lg:self-start">
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-[13px] font-bold text-[#223A5E] hover:underline dark:text-[#9EC1EC]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>ホームへ戻る</span>
          </button>

          <nav
            aria-label="この回の目次"
            className="pixel-box-sm mt-3 space-y-1 bg-white p-2.5 dark:bg-[#1A1E29]"
          >
            {prevLesson && (
              <button
                type="button"
                onClick={() => scrollToSection('section-review')}
                className="block w-full px-2.5 py-2 text-left text-[12.5px] font-bold text-[#4A5264] hover:bg-[#EEF3F9] hover:text-[#1A1D24] dark:text-[#A2AEC4] dark:hover:bg-[#232B3D] dark:hover:text-white"
              >
                前回のミニ復習
              </button>
            )}
            {[
              { id: 'section-goal', label: '1. ゴールと使いどころ' },
              { id: 'section-diagrams', label: '2. 図解でつかむ' },
              { id: 'section-glossary', label: '3. 言葉の言い換え' },
              { id: 'section-pitfall', label: '4. よくある失敗・注意点' },
              { id: 'section-practice', label: '5. 小さな実践' },
              { id: 'section-prompt', label: '6. AIへの頼み方の型' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="block w-full px-2.5 py-2 text-left text-[12.5px] font-bold text-[#4A5264] hover:bg-[#EEF3F9] hover:text-[#1A1D24] dark:text-[#A2AEC4] dark:hover:bg-[#232B3D] dark:hover:text-white"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Scrollable Textbook Article */}
        <article className="min-w-0 space-y-7">
          {/* Step indicator: STEP 2/3 */}
          <StepIndicator
            current={2}
            label="教科書を見る（図解・実践・型）"
            rightText={`第${lesson.id}回 / 全${TOTAL_LESSONS}回`}
          />

          <header className="pixel-box bg-white p-4 sm:p-5 dark:bg-[#1A1E29]">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-[#4A5264] dark:text-[#A2AEC4]">
              <span className="font-bold text-[#223A5E] dark:text-[#9EC1EC]">{levelInfo.label}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono font-semibold tabular-nums">第{lesson.id}回</span>
              <span aria-hidden="true">·</span>
              <span>目安 {lesson.durationMinutes}分</span>
              {isCompleted && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-bold text-[#1D6B4B] dark:text-[#5EC295]">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    完了済み
                  </span>
                </>
              )}
            </div>

            <h1 className="font-pixel headline-balance mt-2 text-[22px] font-bold leading-snug text-[#1A1D24] sm:text-[26px] dark:text-[#F1F3F6]">
              {lesson.title}
            </h1>

            {lesson.specialNotice && (
              <div
                className={`mt-3 flex items-start gap-2 border-[1.5px] px-3.5 py-2.5 text-[13px] font-bold ${
                  lesson.id === 13
                    ? 'border-[#B53D30] bg-[#FDF1EF] text-[#8B271D] dark:border-[#D46A5E] dark:bg-[#2C1716] dark:text-[#F5BBB4]'
                    : 'border-[#223A5E] bg-[#EEF3F9] text-[#223A5E] dark:border-[#5377A6] dark:bg-[#182336] dark:text-[#B8D0EE]'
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
              className="pixel-box-sm scroll-mt-20 bg-[#F4F3EE] p-4 dark:bg-[#161B26]"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2
                  id="heading-review"
                  className="font-pixel text-[14.5px] font-bold text-[#223A5E] dark:text-[#9EC1EC]"
                >
                  前回のミニ復習（第{prevLesson.id}回：{prevLesson.shortTitle}）
                </h2>
                <span className="text-[12px] font-medium text-[#4A5264] dark:text-[#A2AEC4]">
                  1問だけ思い出す
                </span>
              </div>

              <p className="mt-2 text-[14.5px] font-bold leading-snug text-[#1A1D24] dark:text-[#F1F3F6]">
                {prevLesson.reviewQuestion.question}
              </p>

              <div className="mt-3 grid grid-cols-1 gap-2">
                {prevLesson.reviewQuestion.options.map((opt) => {
                  const picked = reviewChoice === opt.id;
                  const isRight = opt.id === prevLesson.reviewQuestion.correctOptionId;
                  const style = picked
                    ? isRight
                      ? 'border-[#1D6B4B] bg-[#ECF6F1] text-[#144732] dark:border-[#5EC295] dark:bg-[#132920] dark:text-[#B4E8CE]'
                      : 'border-[#B53D30] bg-[#FDF1EF] text-[#8B271D] dark:border-[#E57A6E] dark:bg-[#2C1716] dark:text-[#F5BBB4]'
                    : 'border-[#1A1D24]/45 bg-white text-[#1A1D24] hover:border-[#223A5E] dark:border-[#4B556A] dark:bg-[#1A1E29] dark:text-[#ECEFF5]';

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setReviewChoice(opt.id)}
                      className={`min-h-[46px] border-[1.5px] px-3.5 py-2.5 text-left text-[13.5px] font-medium leading-snug transition-colors ${style}`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {reviewChoice !== null && (
                <div className="mt-3 flex items-start gap-2 border-[1.5px] border-dashed border-[#1A1D24]/40 bg-white p-3 text-[13px] leading-relaxed text-[#252A36] dark:border-[#4B556A] dark:bg-[#12151C] dark:text-[#D5DCE8]">
                  {reviewCorrect ? (
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1D6B4B] dark:text-[#5EC295]"
                      aria-hidden="true"
                    />
                  ) : (
                    <XCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#B53D30] dark:text-[#E57A6E]"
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
                      className="shrink-0 p-1 text-[#4A5264] hover:text-[#1A1D24] dark:text-[#A2AEC4]"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </button>
                  )}
                </div>
              )}
            </section>
          )}

          {/* 1. Goal & Why Useful (1-paragraph-1-message) */}
          <section id="section-goal" className="scroll-mt-20 space-y-3">
            <div className="pixel-box-sm bg-[#EEF3F9] p-4 dark:bg-[#162031]">
              <div className="font-pixel text-[13px] font-bold text-[#223A5E] dark:text-[#9EC1EC]">
                今日のゴール
              </div>
              <p className="mt-1 text-[15px] font-bold leading-relaxed text-[#1A1D24] dark:text-[#F1F3F6]">
                {lesson.goal}
              </p>
            </div>

            <div className="pixel-box-sm bg-white p-4 dark:bg-[#1A1E29]">
              <div className="font-pixel text-[13px] font-bold text-[#4A5264] dark:text-[#A2AEC4]">
                なぜ便利か
              </div>
              <div className="mt-1.5 space-y-2 text-[14.5px] leading-relaxed text-[#252A36] dark:text-[#D5DCE8]">
                {lesson.whyUseful.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
          </section>

          <div className="pixel-divider" aria-hidden="true" />

          {/* 2. Diagrams (2+ self-explanatory figures, 1-line takeaway each) */}
          <section id="section-diagrams" className="scroll-mt-20 space-y-4">
            <SectionHeading title="図解でつかむ" />
            {lesson.diagrams.map((diagram, idx) => (
              <DiagramRenderer key={idx} diagram={diagram} index={idx} />
            ))}
          </section>

          <div className="pixel-divider" aria-hidden="true" />

          {/* 3. Word Paraphrases (Term -> Concrete Everyday Analogy -> 1-line plain wording) */}
          <section id="section-glossary" className="scroll-mt-20 space-y-3">
            <SectionHeading title="言葉の言い換え" />
            <div className="pixel-box-sm divide-y divide-dashed divide-[#1A1D24]/25 bg-white dark:divide-[#3F485C] dark:bg-[#1A1E29]">
              {lesson.glossary.map((item, idx) => (
                <div key={idx} className="p-4">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <span className="font-pixel text-[15.5px] font-bold text-[#223A5E] dark:text-[#9EC1EC]">
                      {item.term}
                    </span>
                    <span className="text-[13.5px] font-bold text-[#1A1D24] dark:text-[#F1F3F6]">
                      ＝「{item.analogy}」
                    </span>
                  </div>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-[#2E3444] dark:text-[#C8D1E0]">
                    {item.oneLiner}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="pixel-divider" aria-hidden="true" />

          {/* 4. Common Pitfall & Caution (every lesson) */}
          <section id="section-pitfall" className="scroll-mt-20 space-y-3">
            <SectionHeading title="よくある失敗・注意点" />
            <div className="border-2 border-[#B53D30] bg-[#FDF1EF] p-4 shadow-[3px_3px_0_0_#B53D30] dark:border-[#D46A5E] dark:bg-[#2A1716] dark:shadow-[3px_3px_0_0_#07090D]">
              <div className="flex items-start gap-2.5">
                <AlertTriangle
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#B53D30] dark:text-[#F08C80]"
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="text-[14.5px] font-bold leading-snug text-[#8B271D] dark:text-[#F5BBB4]">
                    {lesson.commonPitfall.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#2E2020] dark:text-[#F2D5D1]">
                    {lesson.commonPitfall.body}
                  </p>
                </div>
              </div>
            </div>
          </section>

          <div className="pixel-divider" aria-hidden="true" />

          {/* 5. Small Hands-on Practice */}
          <section id="section-practice" className="scroll-mt-20 space-y-3">
            <SectionHeading title="小さな実践" />
            <MiniPracticeCard
              key={lesson.id}
              practice={lesson.miniPractice}
              isDone={isMiniPracticeDone}
              onComplete={onMarkMiniPracticeDone}
            />
          </section>

          <div className="pixel-divider" aria-hidden="true" />

          {/* 6. Copyable Prompt Template + Fill Example */}
          <section id="section-prompt" className="scroll-mt-20 space-y-3">
            <SectionHeading title="AIへの頼み方の型" />
            <PromptCard
              template={lesson.promptTemplate}
              isCompleted={isCompleted}
              isManuallySaved={isManuallySaved}
              onToggleSave={onToggleSaveAsset}
            />
          </section>

          {/* Bottom gentle prompt leading into fixed Quiz CTA */}
          <div className="border-[1.5px] border-dashed border-[#223A5E]/55 bg-[#EEF3F9]/80 p-4 text-center dark:border-[#5377A6] dark:bg-[#162031]">
            <p className="font-pixel text-[14px] font-bold text-[#1A1D24] dark:text-[#F1F3F6]">
              読み終わったら、1問だけの確認クイズへ進みましょう
            </p>
            <p className="mt-1 text-[12.5px] text-[#4A5264] dark:text-[#A2AEC4]">
              ペナルティなしで何度でも挑戦でき、完了するとこの回の型が資産に保存されます。
            </p>
          </div>
        </article>
      </div>

      {/* Fixed Bottom Action Bar (Always accessible on both mobile and desktop) */}
      <div className="fixed right-0 bottom-0 left-0 z-30 border-t-2 border-[#1A1D24] bg-[#FBFBF9] px-4 py-2 dark:border-[#4B556A] dark:bg-[#12151C]">
        <div className="mx-auto flex max-w-3xl items-center gap-2.5">
          <button
            type="button"
            onClick={onNavigateHome}
            className="pixel-btn inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1 bg-white px-3.5 text-[13px] font-bold text-[#1A1D24] whitespace-nowrap hover:bg-[#F4F3EE] dark:bg-[#1A1E29] dark:text-[#ECEFF5]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>ホーム</span>
          </button>

          <button
            type="button"
            onClick={onGoToQuiz}
            className="pixel-btn inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 bg-[#223A5E] px-4 text-[14px] font-bold text-white whitespace-nowrap hover:bg-[#192B47] dark:bg-[#2C4E7E] dark:hover:bg-[#36609B]"
          >
            <span>クイズに挑戦する（STEP 3/3）</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
