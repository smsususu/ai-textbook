import { useState } from 'react';
import { ArrowLeft, ArrowRight, BookmarkX, Check, Copy } from 'lucide-react';
import type { LevelId } from '../types';
import { getLessonById, getLevelInfo } from '../data/lessons';
import { SumisuMascot } from './SumisuMascot';

interface AssetsViewProps {
  assetLessonIds: number[];
  completedLessons: Record<number, string>;
  savedAssetIds: number[];
  onToggleManualSave: (lessonId: number) => void;
  onOpenLesson: (lessonId: number) => void;
  onNavigateHome: () => void;
}

export function AssetsView({
  assetLessonIds,
  completedLessons,
  savedAssetIds,
  onToggleManualSave,
  onOpenLesson,
  onNavigateHome,
}: AssetsViewProps) {
  const [filterLevel, setFilterLevel] = useState<'all' | LevelId>('all');
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const assetLessons = assetLessonIds
    .map((id) => getLessonById(id))
    .filter((lesson): lesson is NonNullable<typeof lesson> => Boolean(lesson))
    .filter((lesson) => filterLevel === 'all' || lesson.level === filterLevel);

  const handleCopy = async (lessonId: number, text: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedId(lessonId);
      window.setTimeout(() => setCopiedId((prev) => (prev === lessonId ? null : prev)), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 pt-5 pb-16 sm:px-6 lg:pt-8">
      <button
        type="button"
        onClick={onNavigateHome}
        className="inline-flex min-h-[40px] items-center gap-1.5 text-[13px] font-bold text-[#223A5E] hover:underline dark:text-[#9EC1EC]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>ホームへ戻る</span>
      </button>

      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h1 className="font-pixel text-[21px] font-bold text-[#1A1D24] sm:text-[24px] dark:text-[#F1F3F6]">
            たまった資産（AI活用ノート）
          </h1>
          <p className="mt-1 text-[13.5px] leading-relaxed text-[#4A5264] dark:text-[#A2AEC4]">
            完了した回と、手動で保存した回の「AIへの頼み方の型」と要点がここにたまります。必要なときにすぐコピーして使えます。
          </p>
        </div>
        <span className="font-mono text-[13.5px] font-bold tabular-nums text-[#223A5E] dark:text-[#9EC1EC]">
          {assetLessonIds.length} / 20 件
        </span>
      </div>

      {/* Level filter tabs */}
      <div
        className="pixel-box-sm mt-4 grid grid-cols-4 gap-1 bg-[#F4F3EE] p-1 dark:bg-[#141822]"
        role="tablist"
        aria-label="保存資産をレベルで絞り込む"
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
              className={`min-h-[42px] px-2 text-[13.5px] font-bold whitespace-nowrap transition-colors ${
                active
                  ? 'border border-[#1A1D24] bg-[#223A5E] text-white dark:border-[#7EA6D6] dark:bg-[#2C4E7E] dark:text-white'
                  : 'text-[#4A5264] hover:text-[#1A1D24] dark:text-[#A2AEC4] dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {assetLessons.length === 0 ? (
        <div className="pixel-box mt-6 flex flex-col items-center bg-white p-6 text-center dark:bg-[#1A1E29]">
          <div className="border-2 border-[#1A1D24] bg-[#FBFBF9] p-2 dark:border-[#4B556A] dark:bg-[#12151C]">
            <SumisuMascot pose="reading" size={64} />
          </div>
          <p className="font-pixel mt-4 text-[16px] font-bold text-[#1A1D24] dark:text-[#F1F3F6]">
            {assetLessonIds.length === 0
              ? 'まだ保存された資産はありません'
              : 'このレベルで保存された資産はまだありません'}
          </p>
          <p className="mt-2 max-w-md text-[13.5px] leading-relaxed text-[#4A5264] dark:text-[#A2AEC4]">
            レッスンを完了すると自動でここへ追加されます。途中でも各レッスンの「資産に保存する」ボタンから追加できます。
          </p>
          <button
            type="button"
            onClick={() => onOpenLesson(1)}
            className="pixel-btn mt-4 inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#223A5E] px-5 py-2.5 text-[14px] font-bold text-white hover:bg-[#192B47] dark:bg-[#2C4E7E]"
          >
            <span>第1回をひらく</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <div className="mt-5 space-y-4">
          {assetLessons.map((lesson) => {
            const lvl = getLevelInfo(lesson.level);
            const isCompleted = Boolean(completedLessons[lesson.id]);
            const isManualOnly = !isCompleted && savedAssetIds.includes(lesson.id);
            const isCopied = copiedId === lesson.id;

            return (
              <section
                key={lesson.id}
                className="pixel-box-sm bg-white p-4 dark:bg-[#1A1E29]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#4A5264] dark:text-[#A2AEC4]">
                  <div className="flex flex-wrap items-center gap-x-2">
                    <span className="font-bold text-[#223A5E] dark:text-[#9EC1EC]">{lvl.label}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono font-semibold tabular-nums">第{lesson.id}回</span>
                    <span aria-hidden="true">·</span>
                    <span>{isCompleted ? '完了で保存' : '手動で保存'}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenLesson(lesson.id)}
                    className="min-h-[36px] text-[12.5px] font-bold text-[#223A5E] hover:underline dark:text-[#9EC1EC]"
                  >
                    この回を見返す
                  </button>
                </div>

                <h2 className="font-pixel mt-1 text-[16px] font-bold text-[#1A1D24] dark:text-[#F1F3F6]">
                  {lesson.promptTemplate.title}
                </h2>
                <p className="mt-1 text-[13.5px] font-medium leading-relaxed text-[#252A36] dark:text-[#D5DCE8]">
                  要点：{lesson.promptTemplate.keyTakeaway}
                </p>

                <pre className="mt-3 overflow-x-auto border-[1.5px] border-[#1A1D24]/45 bg-[#FBFBF9] p-3.5 font-sans text-[13px] leading-relaxed whitespace-pre-wrap break-words text-[#1A1D24] dark:border-[#4B556A] dark:bg-[#12151C] dark:text-[#ECEFF5]">
                  {lesson.promptTemplate.body}
                </pre>

                <div className="mt-2 border-[1.5px] border-dashed border-[#223A5E]/50 bg-[#EEF3F9]/70 px-3 py-2 text-[12px] leading-relaxed text-[#252A36] dark:border-[#5377A6] dark:bg-[#162031] dark:text-[#D5E1F2]">
                  <span className="font-bold text-[#223A5E] dark:text-[#9EC1EC]">記入例：</span>
                  {lesson.promptTemplate.fillExample}
                </div>

                <div className="mt-3 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleCopy(lesson.id, lesson.promptTemplate.body)}
                    className="pixel-btn inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 bg-[#223A5E] px-4 py-2 text-[13.5px] font-bold text-white hover:bg-[#192B47] dark:bg-[#2C4E7E]"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>コピーしました</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>依頼文をコピー</span>
                      </>
                    )}
                  </button>

                  {isManualOnly && (
                    <button
                      type="button"
                      onClick={() => onToggleManualSave(lesson.id)}
                      className="pixel-btn inline-flex min-h-[44px] items-center justify-center gap-1.5 bg-white px-3.5 py-2 text-[13px] font-bold text-[#4A5264] hover:text-[#B53D30] dark:bg-[#141822] dark:text-[#A2AEC4]"
                    >
                      <BookmarkX className="h-4 w-4" aria-hidden="true" />
                      <span>保存解除</span>
                    </button>
                  )}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
