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
    <div className="pixel-box-sm bg-white p-4 dark:bg-[#1A1E29]">
      <h3 className="font-pixel text-[15.5px] font-bold text-[#1A1D24] dark:text-[#F1F3F6]">
        {template.title}
      </h3>
      <p className="mt-1 text-[13px] text-[#4A5264] dark:text-[#A2AEC4]">
        使う場面：{template.scene}
      </p>

      <pre className="mt-3 overflow-x-auto border-[1.5px] border-[#1A1D24]/45 bg-[#FBFBF9] p-3.5 font-sans text-[13.5px] leading-relaxed whitespace-pre-wrap break-words text-[#1A1D24] dark:border-[#4B556A] dark:bg-[#12151C] dark:text-[#ECEFF5]">
        {template.body}
      </pre>

      {/* Concrete fill-in example so blanks are immediately usable */}
      <div className="mt-2.5 border-[1.5px] border-dashed border-[#223A5E]/55 bg-[#EEF3F9]/75 px-3.5 py-2.5 text-[12.5px] leading-relaxed text-[#252A36] dark:border-[#5377A6] dark:bg-[#162031] dark:text-[#D5E1F2]">
        <div className="font-bold text-[#223A5E] dark:text-[#9EC1EC]">
          空欄の記入例（そのまま書き換えて使えます）
        </div>
        <p className="mt-0.5">{template.fillExample}</p>
      </div>

      <div className="mt-3.5 flex flex-col gap-2.5 sm:flex-row">
        <button
          type="button"
          onClick={handleCopy}
          className="pixel-btn inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 bg-[#223A5E] px-4 py-2.5 text-[14px] font-bold text-white hover:bg-[#192B47] dark:bg-[#2C4E7E] dark:hover:bg-[#36609B]"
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
          className={`pixel-btn inline-flex min-h-[48px] items-center justify-center gap-2 px-4 py-2.5 text-[13.5px] font-bold ${
            isInAssets
              ? 'bg-[#ECF6F1] text-[#144732] dark:bg-[#132920] dark:text-[#B4E8CE]'
              : 'bg-white text-[#1A1D24] hover:bg-[#F4F3EE] dark:bg-[#141822] dark:text-[#ECEFF5]'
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
