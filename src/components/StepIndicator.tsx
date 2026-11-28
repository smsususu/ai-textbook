interface StepIndicatorProps {
  current: 1 | 2 | 3;
  label: string;
  rightText?: string;
}

export function StepIndicator({ current, label, rightText }: StepIndicatorProps) {
  return (
    <div aria-label={`ステップ ${current} / 3：${label}`} className="w-full">
      <div className="flex items-baseline justify-between gap-2">
        <div className="flex min-w-0 items-baseline gap-2">
          <span className="shrink-0 font-mono text-[12px] font-bold tracking-wide tabular-nums text-[#1E3A5F] dark:text-[#9EC1EC]">
            STEP {current}/3
          </span>
          <span className="truncate text-[12.5px] font-bold text-[#384052] dark:text-[#CBD3E2]">
            {label}
          </span>
        </div>
        {rightText && (
          <span className="shrink-0 font-mono text-[11.5px] tabular-nums text-[#555D70] dark:text-[#9CA8BE]">
            {rightText}
          </span>
        )}
      </div>
      <div className="mt-1.5 grid grid-cols-3 gap-1.5" aria-hidden="true">
        {[1, 2, 3].map((step) => (
          <div
            key={step}
            className={`h-1 rounded-full transition-colors ${
              step <= current
                ? 'bg-[#1E3A5F] dark:bg-[#7FA7D9]'
                : 'bg-[#E2DFD6] dark:bg-[#252C3D]'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
