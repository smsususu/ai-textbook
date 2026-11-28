import {
  ArrowDown,
  CheckCircle2,
  XCircle,
  MinusCircle,
  GitBranch,
  GitMerge,
  ShieldAlert,
} from 'lucide-react';
import type {
  BarsDiagram,
  BranchDiagram,
  CompareDiagram,
  FlowDiagram,
  LayersDiagram,
  LessonDiagram,
  MatrixDiagram,
} from '../types';

function roleBoxStyle(role: 'normal' | 'navy' | 'accent' | 'safe' | 'warn' | undefined): string {
  switch (role) {
    case 'accent':
      return 'bg-[#223A5E] text-white border-[#1A1D24] dark:bg-[#243E66] dark:text-[#F4F7FB] dark:border-[#7EA6D6]';
    case 'navy':
      return 'bg-[#EEF3F9] text-[#1A1D24] border-[#223A5E] dark:bg-[#182336] dark:text-[#E5EEF9] dark:border-[#5377A6]';
    case 'safe':
      return 'bg-[#ECF6F1] text-[#144732] border-[#1D6B4B] dark:bg-[#132920] dark:text-[#B4E8CE] dark:border-[#4AA87E]';
    case 'warn':
      return 'bg-[#FDF1EF] text-[#8B271D] border-[#B53D30] dark:bg-[#2C1716] dark:text-[#F5BBB4] dark:border-[#D46A5E]';
    default:
      return 'bg-[#F6F5F1] text-[#1A1D24] border-[#1A1D24]/45 dark:bg-[#1E2330] dark:text-[#F1F3F6] dark:border-[#4B556A]';
  }
}

function roleSubStyle(role: 'normal' | 'navy' | 'accent' | 'safe' | 'warn' | undefined): string {
  switch (role) {
    case 'accent':
      return 'text-white/90 dark:text-[#D5E3F5]';
    case 'navy':
      return 'text-[#2C4263] dark:text-[#A9C4E6]';
    case 'safe':
      return 'text-[#1D5A40] dark:text-[#86CFAF]';
    case 'warn':
      return 'text-[#992F24] dark:text-[#E89C92]';
    default:
      return 'text-[#4A5264] dark:text-[#A8B4C8]';
  }
}

function FlowFigure({ diagram }: { diagram: FlowDiagram }) {
  return (
    <div className="space-y-1.5">
      {diagram.steps.map((step, index) => (
        <div key={index} className="flex flex-col items-center">
          <div className={`w-full border-[1.5px] px-3.5 py-2.5 ${roleBoxStyle(step.role)}`}>
            <div className="text-[14px] font-bold leading-snug">{step.label}</div>
            {step.sublabel && (
              <div className={`mt-1 text-[12.5px] leading-relaxed ${roleSubStyle(step.role)}`}>
                {step.sublabel}
              </div>
            )}
          </div>
          {index < diagram.steps.length - 1 && (
            <div className="flex items-center justify-center gap-2 py-1.5">
              <ArrowDown
                className="h-4 w-4 shrink-0 text-[#223A5E] dark:text-[#7EA6D6]"
                aria-hidden="true"
              />
              {step.arrowLabel && (
                <span className="border border-[#1A1D24]/30 bg-[#F4F3EE] px-2 py-0.5 text-[11.5px] font-bold leading-snug text-[#1A1D24] dark:border-[#4B556A] dark:bg-[#141822] dark:text-[#DCE4F0]">
                  {step.arrowLabel}
                </span>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function CompareFigure({ diagram }: { diagram: CompareDiagram }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {diagram.columns.map((col, idx) => {
        const headerStyle =
          col.verdict === 'good'
            ? 'bg-[#ECF6F1] text-[#144732] border-[#1D6B4B] dark:bg-[#132920] dark:text-[#B4E8CE] dark:border-[#3A7D5E]'
            : col.verdict === 'bad'
              ? 'bg-[#FDF1EF] text-[#8B271D] border-[#B53D30] dark:bg-[#2C1716] dark:text-[#F5BBB4] dark:border-[#8C3B33]'
              : 'bg-[#EEF3F9] text-[#223A5E] border-[#223A5E] dark:bg-[#182336] dark:text-[#B8D0EE] dark:border-[#45638C]';

        const VerdictIcon =
          col.verdict === 'good'
            ? CheckCircle2
            : col.verdict === 'bad'
              ? XCircle
              : MinusCircle;

        return (
          <div
            key={idx}
            className="flex flex-col border-[1.5px] border-[#1A1D24]/60 bg-white dark:border-[#4B556A] dark:bg-[#161A24]"
          >
            <div className={`border-b-[1.5px] px-3.5 py-2.5 ${headerStyle}`}>
              <div className="text-[13.5px] font-bold leading-snug">{col.heading}</div>
              <div className="mt-1 flex items-center gap-1.5 text-[12px] font-bold">
                <VerdictIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{col.verdictLabel}</span>
              </div>
            </div>
            <div className="divide-y divide-dashed divide-[#1A1D24]/20 dark:divide-[#3F485C]">
              {col.items.map((item, i) => (
                <div key={i} className="px-3.5 py-2.5">
                  <div className="text-[12px] font-bold text-[#4A5264] dark:text-[#9CA8BE]">
                    {item.label}
                  </div>
                  <div className="mt-0.5 text-[13px] leading-relaxed text-[#1A1D24] dark:text-[#ECEFF5]">
                    {item.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function BarsFigure({ diagram }: { diagram: BarsDiagram }) {
  const barFill = (tone: 'navy' | 'safe' | 'warn' | 'muted' | undefined) => {
    switch (tone) {
      case 'safe':
        return 'bg-[#1D6B4B] dark:bg-[#5EC295]';
      case 'warn':
        return 'bg-[#B53D30] dark:bg-[#E57A6E]';
      case 'muted':
        return 'bg-[#6F788A] dark:bg-[#7D889E]';
      default:
        return 'bg-[#223A5E] dark:bg-[#7EA6D6]';
    }
  };

  return (
    <div className="space-y-4">
      {diagram.scaleCaption && (
        <div className="text-[12px] font-medium text-[#4A5264] dark:text-[#A2AEC4]">
          {diagram.scaleCaption}
        </div>
      )}
      <div className="space-y-3.5">
        {diagram.items.map((item, idx) => (
          <div key={idx} className="space-y-1.5">
            {/* Item name and numeric value strictly on the same line, full-width pixel bar underneath */}
            <div className="flex items-baseline justify-between gap-3">
              <span className="min-w-0 flex-1 text-[13.5px] font-bold leading-snug text-[#1A1D24] dark:text-[#F1F3F6]">
                {item.label}
              </span>
              <span className="shrink-0 font-mono text-[13px] font-bold tabular-nums text-[#223A5E] dark:text-[#9EC1EC]">
                {item.valueText}
              </span>
            </div>
            <div
              className="h-3.5 w-full border border-[#1A1D24]/45 bg-[#F2F1EC] dark:border-[#4B556A] dark:bg-[#12151C]"
              role="img"
              aria-label={`${item.label}: ${item.valueText}`}
            >
              <div
                className={`h-full transition-all duration-300 ${barFill(item.tone)}`}
                style={{ width: `${Math.max(4, Math.min(100, item.percent))}%` }}
              />
            </div>
            {item.note && (
              <div className="text-[12px] text-[#4A5264] dark:text-[#A2AEC4]">{item.note}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function LayersFigure({ diagram }: { diagram: LayersDiagram }) {
  const toneCard = (tone: 'navy' | 'safe' | 'warn' | 'neutral' | undefined) => {
    switch (tone) {
      case 'navy':
        return 'border-[#223A5E] bg-[#EEF3F9] dark:border-[#496A96] dark:bg-[#182336]';
      case 'safe':
        return 'border-[#1D6B4B] bg-[#ECF6F1] dark:border-[#3A7D5E] dark:bg-[#13251D]';
      case 'warn':
        return 'border-[#B53D30] bg-[#FDF1EF] dark:border-[#8C3B33] dark:bg-[#291716]';
      default:
        return 'border-[#1A1D24]/45 bg-[#F6F5F1] dark:border-[#4B556A] dark:bg-[#1E2330]';
    }
  };

  return (
    <div className="border-[1.5px] border-dashed border-[#1A1D24]/50 bg-[#FBFBF9] p-3 dark:border-[#4B556A] dark:bg-[#12151C]">
      {diagram.boundaryLabel && (
        <div className="mb-2.5 font-mono text-[12px] font-bold break-all text-[#223A5E] dark:text-[#9EC1EC]">
          {diagram.boundaryLabel}
        </div>
      )}
      <div className="space-y-2.5">
        {diagram.layers.map((layer, idx) => (
          <div key={idx} className={`border-[1.5px] p-3 ${toneCard(layer.tone)}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
              <span className="text-[13.5px] font-bold text-[#1A1D24] dark:text-[#F1F3F6]">
                {layer.name}
              </span>
              <span className="text-[12px] font-medium text-[#4A5264] dark:text-[#A2AEC4]">
                ＝ {layer.analogy}
              </span>
            </div>
            <ul className="mt-2 space-y-1">
              {layer.contents.map((line, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-[12.5px] leading-relaxed text-[#252A36] dark:text-[#D5DCE8]"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 bg-current opacity-65"
                    aria-hidden="true"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function BranchFigure({ diagram }: { diagram: BranchDiagram }) {
  return (
    <div className="space-y-3">
      {/* Main line */}
      <div className="border-[1.5px] border-[#223A5E] bg-[#EEF3F9] p-3 dark:border-[#496A96] dark:bg-[#182336]">
        <div className="flex items-center gap-2 text-[13px] font-bold text-[#223A5E] dark:text-[#9EC1EC]">
          <GitMerge className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{diagram.mainLabel}</span>
        </div>
        <div className="mt-2.5 flex flex-wrap items-center gap-2">
          {diagram.mainBefore.map((node, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="border-[1.5px] border-[#223A5E]/60 bg-white px-2.5 py-1.5 dark:border-[#496A96] dark:bg-[#1C283D]">
                <div className="text-[12.5px] font-bold text-[#1A1D24] dark:text-[#F1F3F6]">
                  {node.label}
                </div>
                {node.note && (
                  <div className="text-[11px] text-[#4A5264] dark:text-[#A2AEC4]">{node.note}</div>
                )}
              </div>
              {i < diagram.mainBefore.length - 1 && (
                <span
                  className="font-mono text-[13px] font-bold text-[#223A5E] dark:text-[#7EA6D6]"
                  aria-hidden="true"
                >
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Experimental branch */}
      <div className="ml-3 border-[1.5px] border-dashed border-[#1A1D24]/55 bg-[#FBFBF9] p-3 dark:border-[#536482] dark:bg-[#141822]">
        <div className="flex items-center gap-2 text-[13px] font-bold text-[#1A1D24] dark:text-[#F1F3F6]">
          <GitBranch
            className="h-4 w-4 shrink-0 text-[#223A5E] dark:text-[#7EA6D6]"
            aria-hidden="true"
          />
          <span>{diagram.branchLabel}</span>
        </div>
        <div className="mt-2.5 space-y-2">
          {diagram.branchSteps.map((node, i) => (
            <div
              key={i}
              className="border-[1.5px] border-[#1A1D24]/35 bg-white px-3 py-2 dark:border-[#3F485C] dark:bg-[#1A1E29]"
            >
              <div className="text-[12.5px] font-bold text-[#1A1D24] dark:text-[#F1F3F6]">
                {i + 1}. {node.label}
              </div>
              {node.note && (
                <div className="text-[11.5px] text-[#4A5264] dark:text-[#A2AEC4]">{node.note}</div>
              )}
            </div>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <div className="flex items-start gap-2 border-[1.5px] border-[#1D6B4B] bg-[#ECF6F1] p-2.5 text-[12px] font-bold text-[#144732] dark:border-[#3A7D5E] dark:bg-[#132920] dark:text-[#B4E8CE]">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{diagram.outcomeSafe}</span>
          </div>
          <div className="flex items-start gap-2 border-[1.5px] border-[#1A1D24]/40 bg-[#F2F1EC] p-2.5 text-[12px] font-bold text-[#2D3342] dark:border-[#4B556A] dark:bg-[#1E2330] dark:text-[#CBD3E2]">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{diagram.outcomeDiscard}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function MatrixFigure({ diagram }: { diagram: MatrixDiagram }) {
  const cellTone = (tone: 'navy' | 'safe' | 'warn' | 'neutral' | undefined) => {
    switch (tone) {
      case 'navy':
        return 'border-[#223A5E] bg-[#EEF3F9] dark:border-[#496A96] dark:bg-[#182336]';
      case 'safe':
        return 'border-[#1D6B4B] bg-[#ECF6F1] dark:border-[#3A7D5E] dark:bg-[#13251D]';
      case 'warn':
        return 'border-[#B53D30] bg-[#FDF1EF] dark:border-[#8C3B33] dark:bg-[#291716]';
      default:
        return 'border-[#1A1D24]/40 bg-[#F6F5F1] dark:border-[#4B556A] dark:bg-[#1C212D]';
    }
  };

  return (
    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
      {diagram.cells.map((cell, idx) => (
        <div key={idx} className={`border-[1.5px] p-3.5 ${cellTone(cell.tone)}`}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-[14px] font-bold text-[#1A1D24] dark:text-[#F1F3F6]">
              {cell.title}
            </span>
            <span className="font-mono text-[11.5px] font-bold text-[#4A5264] dark:text-[#A8B4CA]">
              {cell.tag}
            </span>
          </div>
          <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#252A36] dark:text-[#D5DCE8]">
            {cell.body}
          </p>
        </div>
      ))}
    </div>
  );
}

export function DiagramRenderer({
  diagram,
  index,
}: {
  diagram: LessonDiagram;
  index: number;
}) {
  return (
    <figure className="pixel-box-sm bg-white p-4 dark:bg-[#1A1E29]">
      <div className="mb-3 flex items-baseline gap-2">
        <span className="font-pixel shrink-0 bg-[#223A5E] px-1.5 py-0.5 text-[12px] font-bold tabular-nums text-white dark:bg-[#7EA6D6] dark:text-[#12151C]">
          図{index + 1}
        </span>
        <h3 className="font-pixel text-[15.5px] font-bold leading-snug text-[#1A1D24] dark:text-[#F1F3F6]">
          {diagram.title}
        </h3>
      </div>

      {diagram.kind === 'flow' && <FlowFigure diagram={diagram} />}
      {diagram.kind === 'compare' && <CompareFigure diagram={diagram} />}
      {diagram.kind === 'bars' && <BarsFigure diagram={diagram} />}
      {diagram.kind === 'layers' && <LayersFigure diagram={diagram} />}
      {diagram.kind === 'branch' && <BranchFigure diagram={diagram} />}
      {diagram.kind === 'matrix' && <MatrixFigure diagram={diagram} />}

      {/* 1-line key takeaway separated by crisp pixel dotted divider */}
      <div className="pixel-divider my-3.5" aria-hidden="true" />
      <figcaption className="text-[13px] font-bold leading-relaxed text-[#252A36] dark:text-[#D5DCE8]">
        要点：{diagram.takeaway}
      </figcaption>
    </figure>
  );
}
