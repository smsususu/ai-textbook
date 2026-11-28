import { useState } from 'react';
import { Bookmark, BookmarkCheck, Check, Copy } from 'lucide-react';
import type { PromptTemplate } from '../types';

interface PromptCardProps {
  template: PromptTemplate;
  isCompleted: boolean;
  isManuallySaved: boolean;
  onToggleSave: () => void;
}

export function PromptCard({
  template,
  isCompleted,
  isManuallySaved,
  onToggleSave,
}: PromptCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(template.body);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = template.body;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const isInAssets = isCompleted || isManuallySaved;

  return (
    <div className="rounded-2xl border border-[#C7D2E2] bg-white p-4 dark:border-[#32435D] dark:bg-[#181C26]">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-[15px] font-bold text-[#171923] dark:text-[#F1F3F7]">
          {template.title}
        </h3>
      </div>
      <p className="mt-1 text-[13px] text-[#4A5162] dark:text-[#A3AEC2]">
        使う場面：{template.scene}
      </p>

      <pre className="mt-3 overflow-x-auto rounded-xl border border-[#E2E0D8] bg-[#FAF9F6] p-3.5 font-sans text-[13.5px] leading-relaxed whitespace-pre-wrap break-words text-[#171923] dark:border-[#2A3142] dark:bg-[#11151F] dark:text-[#ECEFF5]">
        {template.body}
      </pre>

      <div className="mt-3.5 flex flex-col gap-2 sm:flex-row">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#1E3A5F] px-4 py-2.5 text-[14px] font-bold text-white transition-colors hover:bg-[#152A45] active:scale-[0.99] dark:bg-[#2E5485] dark:hover:bg-[#38659F]"
        >
          {copied ? (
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

        <button
          type="button"
          onClick={onToggleSave}
          disabled={isCompleted && !isManuallySaved}
          className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-[13.5px] font-bold transition-colors ${
            isInAssets
              ? 'border-[#1E6B4B] bg-[#EDF6F1] text-[#144D36] dark:border-[#4DB085] dark:bg-[#132920] dark:text-[#A9E0C5]'
              : 'border-[#D2CFC4] bg-[#FAF9F6] text-[#171923] hover:border-[#1E3A5F] dark:border-[#323B50] dark:bg-[#131722] dark:text-[#ECEFF5]'
          }`}
          title={
            isCompleted && !isManuallySaved
              ? '完了済みレッスンのため自動で資産に保存されています'
              : undefined
          }
        >
          {isInAssets ? (
            <>
              <BookmarkCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">
                {isCompleted ? '資産に保存済み' : '資産に保存済み（解除）'}
              </span>
            </>
          ) : (
            <>
              <Bookmark className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">資産に保存する</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
