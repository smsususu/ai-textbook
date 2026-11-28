import { useState } from 'react';
import { Check, CheckCircle2, RotateCcw } from 'lucide-react';
import type { MiniPractice } from '../types';

interface MiniPracticeCardProps {
  practice: MiniPractice;
  isDone: boolean;
  onComplete: () => void;
}

export function MiniPracticeCard({ practice, isDone, onComplete }: MiniPracticeCardProps) {
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [sortChoices, setSortChoices] = useState<Record<string, 'A' | 'B'>>({});
  const [checkedMap, setCheckedMap] = useState<Record<number, boolean>>({});

  if (practice.kind === 'pick') {
    const selected = practice.options.find((o) => o.id === pickedId);
    return (
      <div className="rounded-2xl border border-[#E2E0D8] bg-white p-4 dark:border-[#2A3142] dark:bg-[#181C26]">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-[15px] font-bold text-[#171923] dark:text-[#F1F3F7]">
            {practice.title}
          </h3>
          {isDone && (
            <span className="inline-flex shrink-0 items-center gap-1 text-[12px] font-bold text-[#1E6B4B] dark:text-[#66C79A]">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              実践済み
            </span>
          )}
        </div>
        <p className="mt-2 text-[14px] leading-relaxed text-[#384052] dark:text-[#C4CDDC]">
          {practice.instruction}
        </p>

        <div className="mt-3.5 space-y-2.5">
          {practice.options.map((opt) => {
            const isSelected = pickedId === opt.id;
            const style = isSelected
              ? opt.isBest
                ? 'border-[#1E6B4B] bg-[#EDF6F1] text-[#144D36] dark:border-[#4DB085] dark:bg-[#132920] dark:text-[#B4E8CE]'
                : 'border-[#B43B2E] bg-[#FDF2F0] text-[#8F281E] dark:border-[#E06D60] dark:bg-[#2C1716] dark:text-[#F5BBB4]'
              : 'border-[#DDDAD0] bg-[#FAF9F6] text-[#171923] hover:border-[#1E3A5F] dark:border-[#2F374A] dark:bg-[#131722] dark:text-[#ECEFF5] dark:hover:border-[#7FA7D9]';

            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setPickedId(opt.id);
                  if (opt.isBest) onComplete();
                }}
                className={`min-h-[48px] w-full rounded-xl border px-3.5 py-3 text-left text-[14px] font-medium leading-snug transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] ${style}`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {selected && (
          <div className="mt-3 rounded-xl border border-[#E2E0D8] bg-[#FAF9F6] p-3 text-[13.5px] leading-relaxed text-[#2D3342] dark:border-[#2A3142] dark:bg-[#121620] dark:text-[#D5DCE8]">
            <div className="font-bold text-[#171923] dark:text-[#F1F3F7]">
              {selected.isBest ? 'よい判断です' : '別の選択肢も試してみましょう'}
            </div>
            <p className="mt-1">{selected.feedback}</p>
          </div>
        )}
      </div>
    );
  }

  if (practice.kind === 'sort') {
    const allAnswered = practice.items.every((item) => sortChoices[item.id]);
    const allCorrect =
      allAnswered && practice.items.every((item) => sortChoices[item.id] === item.correct);

    const handleChoose = (itemId: string, choice: 'A' | 'B') => {
      const next = { ...sortChoices, [itemId]: choice };
      setSortChoices(next);
      const nextAllCorrect = practice.items.every((item) => next[item.id] === item.correct);
      if (nextAllCorrect) {
        onComplete();
      }
    };

    return (
      <div className="rounded-2xl border border-[#E2E0D8] bg-white p-4 dark:border-[#2A3142] dark:bg-[#181C26]">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-[15px] font-bold text-[#171923] dark:text-[#F1F3F7]">
            {practice.title}
          </h3>
          {isDone && (
            <span className="inline-flex shrink-0 items-center gap-1 text-[12px] font-bold text-[#1E6B4B] dark:text-[#66C79A]">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              実践済み
            </span>
          )}
        </div>
        <p className="mt-2 text-[14px] leading-relaxed text-[#384052] dark:text-[#C4CDDC]">
          {practice.instruction}
        </p>

        <div className="mt-3.5 space-y-3">
          {practice.items.map((item) => {
            const picked = sortChoices[item.id];
            const isRight = picked === item.correct;
            return (
              <div
                key={item.id}
                className="rounded-xl border border-[#E2E0D8] bg-[#FAF9F6] p-3 dark:border-[#2A3142] dark:bg-[#131722]"
              >
                <div className="text-[13.5px] font-bold leading-snug text-[#171923] dark:text-[#F1F3F7]">
                  {item.text}
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {(['A', 'B'] as const).map((cat) => {
                    const label = cat === 'A' ? practice.categoryA : practice.categoryB;
                    const active = picked === cat;
                    const btnStyle = active
                      ? isRight
                        ? 'border-[#1E6B4B] bg-[#1E6B4B] text-white dark:border-[#4DB085] dark:bg-[#1F6E4E]'
                        : 'border-[#B43B2E] bg-[#B43B2E] text-white dark:border-[#D96054] dark:bg-[#9E352B]'
                      : 'border-[#D5D2C7] bg-white text-[#171923] hover:border-[#1E3A5F] dark:border-[#323B50] dark:bg-[#1A202E] dark:text-[#E5EAF2]';

                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => handleChoose(item.id, cat)}
                        className={`min-h-[44px] rounded-lg border px-2.5 py-2 text-[12.5px] font-bold leading-tight transition-colors ${btnStyle}`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
                {picked && (
                  <p
                    className={`mt-2 text-[12.5px] leading-relaxed ${
                      isRight
                        ? 'text-[#144D36] dark:text-[#86CFAF]'
                        : 'text-[#8F281E] dark:text-[#F4B5AD]'
                    }`}
                  >
                    {isRight ? '正解：' : 'もう一度確認：'}
                    {item.reason}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {allAnswered && (
          <div className="mt-3 flex items-center justify-between gap-2 text-[13px]">
            <span
              className={
                allCorrect
                  ? 'font-bold text-[#1E6B4B] dark:text-[#66C79A]'
                  : 'text-[#4A5162] dark:text-[#A3AEC2]'
              }
            >
              {allCorrect
                ? 'すべて正しく仕分けできました。'
                : '赤くなった項目をタップし直して確認できます。'}
            </span>
            <button
              type="button"
              onClick={() => setSortChoices({})}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1 px-2 text-[12.5px] font-medium text-[#1E3A5F] hover:underline dark:text-[#9EC1EC]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              やり直す
            </button>
          </div>
        )}
      </div>
    );
  }

  // Checklist practice
  const checkedCount = Object.values(checkedMap).filter(Boolean).length;
  const allChecked = checkedCount === practice.checks.length;

  const toggleCheck = (index: number) => {
    const next = { ...checkedMap, [index]: !checkedMap[index] };
    setCheckedMap(next);
    const nextCount = Object.values(next).filter(Boolean).length;
    if (nextCount === practice.checks.length) {
      onComplete();
    }
  };

  return (
    <div className="rounded-2xl border border-[#E2E0D8] bg-white p-4 dark:border-[#2A3142] dark:bg-[#181C26]">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-[15px] font-bold text-[#171923] dark:text-[#F1F3F7]">
          {practice.title}
        </h3>
        <span className="shrink-0 font-mono text-[12px] font-semibold tabular-nums text-[#4A5162] dark:text-[#A3AEC2]">
          {checkedCount}/{practice.checks.length}
        </span>
      </div>
      <p className="mt-2 text-[14px] leading-relaxed text-[#384052] dark:text-[#C4CDDC]">
        {practice.instruction}
      </p>

      <div className="mt-3.5 space-y-2">
        {practice.checks.map((text, idx) => {
          const checked = Boolean(checkedMap[idx]);
          return (
            <button
              key={idx}
              type="button"
              onClick={() => toggleCheck(idx)}
              className={`flex min-h-[48px] w-full items-start gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors ${
                checked
                  ? 'border-[#1E6B4B] bg-[#EDF6F1] text-[#144D36] dark:border-[#4DB085] dark:bg-[#132920] dark:text-[#B4E8CE]'
                  : 'border-[#DDDAD0] bg-[#FAF9F6] text-[#171923] hover:border-[#1E3A5F] dark:border-[#2F374A] dark:bg-[#131722] dark:text-[#ECEFF5]'
              }`}
            >
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                  checked
                    ? 'border-[#1E6B4B] bg-[#1E6B4B] text-white dark:border-[#4DB085] dark:bg-[#4DB085] dark:text-[#0E1E17]'
                    : 'border-[#A7A397] bg-white dark:border-[#4D5870] dark:bg-[#181C26]'
                }`}
                aria-hidden="true"
              >
                {checked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
              </span>
              <span className="text-[13.5px] leading-relaxed">{text}</span>
            </button>
          );
        })}
      </div>

      {(allChecked || isDone) && (
        <div className="mt-3 rounded-xl border border-[#B9DEC9] bg-[#EDF6F1] p-3 text-[13px] font-medium text-[#144D36] dark:border-[#245440] dark:bg-[#132920] dark:text-[#A9E0C5]">
          {practice.completionNote}
        </div>
      )}
    </div>
  );
}
