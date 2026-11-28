import { useState } from 'react';
import { ArrowLeft, ArrowRight, BookmarkX, Check, Copy } from 'lucide-react';
import type { LevelId } from '../types';
import { getLessonById, getLevelInfo } from '../data/lessons';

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
        className="inline-flex min-h-[40px] items-center gap-1.5 text-[13px] font-bold text-[#1E3A5F] hover:underline dark:text-[#9EC1EC]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>ホームへ戻る</span>
      </button>

      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h1 className="text-[22px] font-bold text-[#171923] dark:text-[#F1F3F7]">
            たまった資産（AI活用ノート）
          </h1>
          <p className="mt-1 text-[13.5px] leading-relaxed text-[#4A5162] dark:text-[#A3AEC2]">
            完了した回と、手動で保存した回の「AIへの頼み方の型」と要点がここにたまります。必要なときにすぐコピーして使えます。
          </p>
        </div>
        <span className="font-mono text-[13.5px] font-bold tabular-nums text-[#1E3A5F] dark:text-[#9EC1EC]">
          {assetLessonIds.length} / 20 件
        </span>
      </div>

      {/* Level filter tabs */}
      <div
        className="mt-4 grid grid-cols-4 gap-1 rounded-xl bg-[#EFECE4] p-1 dark:bg-[#181C26]"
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

      {assetLessons.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-[#E2E0D8] bg-white p-6 text-center dark:border-[#2A3142] dark:bg-[#181C26]">
          <p className="text-[15px] font-bold text-[#171923] dark:text-[#F1F3F7]">
            {assetLessonIds.length === 0
              ? 'まだ保存された資産はありません'
              : 'このレベルで保存された資産はまだありません'}
          </p>
          <p className="mt-2 text-[13.5px] leading-relaxed text-[#4A5162] dark:text-[#A3AEC2]">
            レッスンを完了すると自動でここへ追加されます。途中でも各レッスンの「資産に保存する」ボタンから追加できます。
          </p>
          <button
            type="button"
            onClick={() => onOpenLesson(1)}
            className="mt-4 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#1E3A5F] px-5 py-2.5 text-[14px] font-bold text-white hover:bg-[#152A45] dark:bg-[#2E5485]"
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
                className="rounded-2xl border border-[#E2E0D8] bg-white p-4 dark:border-[#2A3142] dark:bg-[#181C26]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#555D70] dark:text-[#9CA8BE]">
                  <div className="flex flex-wrap items-center gap-x-2">
                    <span className="font-bold text-[#1E3A5F] dark:text-[#9EC1EC]">{lvl.label}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">第{lesson.id}回</span>
                    <span aria-hidden="true">·</span>
                    <span>{isCompleted ? '完了で保存' : '手動で保存'}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenLesson(lesson.id)}
                    className="min-h-[36px] text-[12.5px] font-bold text-[#1E3A5F] hover:underline dark:text-[#9EC1EC]"
                  >
                    この回を見返す
                  </button>
                </div>

                <h2 className="mt-1 text-[16px] font-bold text-[#171923] dark:text-[#F1F3F7]">
                  {lesson.promptTemplate.title}
                </h2>
                <p className="mt-1 text-[13.5px] font-medium leading-relaxed text-[#2D3342] dark:text-[#D5DCE8]">
                  要点：{lesson.promptTemplate.keyTakeaway}
                </p>

                <pre className="mt-3 overflow-x-auto rounded-xl border border-[#E2E0D8] bg-[#FAF9F6] p-3.5 font-sans text-[13px] leading-relaxed whitespace-pre-wrap break-words text-[#171923] dark:border-[#2A3142] dark:bg-[#11151F] dark:text-[#ECEFF5]">
                  {lesson.promptTemplate.body}
                </pre>

                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(lesson.id, lesson.promptTemplate.body)}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#1E3A5F] px-4 py-2 text-[13.5px] font-bold text-white transition-colors hover:bg-[#152A45] dark:bg-[#2E5485]"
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
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#D5D2C7] bg-[#FAF9F6] px-3.5 py-2 text-[13px] font-bold text-[#4A5162] hover:border-[#B43B2E] hover:text-[#B43B2E] dark:border-[#323B50] dark:bg-[#131722] dark:text-[#A3AEC2]"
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
