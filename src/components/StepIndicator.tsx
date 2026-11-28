interface StepIndicatorProps {
  current: 1 | 2 | 3;
  label: string;
  rightText?: string;
}

export function StepIndicator({ current, label, rightText }: StepIndicatorProps) {
  return (
    <div aria-label={`ステップ ${current} / 3：${label}`} className="w-full">
      <div className="flex items-baseline justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span
            className="inline-block h-2 w-2 shrink-0 bg-[#223A5E] dark:bg-[#7EA6D6]"
            aria-hidden="true"
          />
          <span className="font-pixel shrink-0 text-[13px] font-bold tracking-wider tabular-nums text-[#223A5E] dark:text-[#7EA6D6]">
            STEP {current}/3
          </span>
          <span className="truncate text-[12.5px] font-bold text-[#1A1D24] dark:text-[#E8EDF5]">
            {label}
          </span>
        </div>
        {rightText && (
          <span className="shrink-0 font-mono text-[11.5px] font-semibold tabular-nums text-[#4A5264] dark:text-[#A2AEC4]">
            {rightText}
          </span>
        )}
      </div>
      <div className="mt-1.5 grid grid-cols-3 gap-1.5" aria-hidden="true">
        {[1, 2, 3].map((step) => (
          <div
            key={step}
            className={`h-1.5 border transition-colors ${
              step <= current
                ? 'border-[#1A1D24] bg-[#223A5E] dark:border-[#7EA6D6] dark:bg-[#7EA6D6]'
                : 'border-[#1A1D24]/30 bg-white dark:border-[#3F485C] dark:bg-[#1A1E29]'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
