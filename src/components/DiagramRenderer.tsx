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
      return 'bg-[#1E3A5F] text-white border-[#1E3A5F] dark:bg-[#233E66] dark:text-[#F4F7FB] dark:border-[#496F9E]';
    case 'navy':
      return 'bg-[#F2F6FB] text-[#172842] border-[#B8C7DC] dark:bg-[#172236] dark:text-[#DCE8F8] dark:border-[#344E73]';
    case 'safe':
      return 'bg-[#EDF6F1] text-[#144D36] border-[#B6DBC8] dark:bg-[#132920] dark:text-[#A9E0C5] dark:border-[#245440]';
    case 'warn':
      return 'bg-[#FDF2F0] text-[#8F281E] border-[#F0C1BA] dark:bg-[#2C1716] dark:text-[#F4B5AD] dark:border-[#6A2B26]';
    default:
      return 'bg-[#F6F5F0] text-[#171923] border-[#DDDAD0] dark:bg-[#1E2432] dark:text-[#F1F3F7] dark:border-[#323B50]';
  }
}

function roleSubStyle(role: 'normal' | 'navy' | 'accent' | 'safe' | 'warn' | undefined): string {
  switch (role) {
    case 'accent':
      return 'text-white/85 dark:text-[#D5E3F5]';
    case 'navy':
      return 'text-[#314A6E] dark:text-[#A7C2E4]';
    case 'safe':
      return 'text-[#1E5C42] dark:text-[#86CFAF]';
    case 'warn':
      return 'text-[#9F3126] dark:text-[#E89C92]';
    default:
      return 'text-[#4A5162] dark:text-[#A8B2C5]';
  }
}

function FlowFigure({ diagram }: { diagram: FlowDiagram }) {
  return (
    <div className="space-y-2">
      {diagram.steps.map((step, index) => (
        <div key={index} className="flex flex-col items-center">
          <div
            className={`w-full rounded-xl border px-3.5 py-3 transition-colors ${roleBoxStyle(step.role)}`}
          >
            <div className="text-[14px] font-bold leading-snug">{step.label}</div>
            {step.sublabel && (
              <div className={`mt-1 text-[12.5px] leading-relaxed ${roleSubStyle(step.role)}`}>
                {step.sublabel}
              </div>
            )}
          </div>
          {index < diagram.steps.length - 1 && (
            <div className="py-1 text-[#6C7486] dark:text-[#8D99AE]" aria-hidden="true">
              <ArrowDown className="h-4 w-4" />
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
            ? 'bg-[#EDF6F1] text-[#144D36] border-[#C1E0D0] dark:bg-[#132920] dark:text-[#A9E0C5] dark:border-[#245440]'
            : col.verdict === 'bad'
              ? 'bg-[#FDF2F0] text-[#8F281E] border-[#F0C1BA] dark:bg-[#2C1716] dark:text-[#F4B5AD] dark:border-[#6A2B26]'
              : 'bg-[#F2F1EC] text-[#1E3A5F] border-[#DBD8CE] dark:bg-[#1E2432] dark:text-[#B8D0EE] dark:border-[#323B50]';

        const VerdictIcon =
          col.verdict === 'good'
            ? CheckCircle2
            : col.verdict === 'bad'
              ? XCircle
              : MinusCircle;

        return (
          <div
            key={idx}
            className="flex flex-col overflow-hidden rounded-xl border border-[#E2E0D8] bg-white dark:border-[#2A3142] dark:bg-[#151922]"
          >
            <div className={`border-b px-3.5 py-2.5 ${headerStyle}`}>
              <div className="text-[13.5px] font-bold leading-snug">{col.heading}</div>
              <div className="mt-1 flex items-center gap-1.5 text-[12px] font-medium">
                <VerdictIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{col.verdictLabel}</span>
              </div>
            </div>
            <div className="divide-y divide-[#EEECE5] dark:divide-[#242B3B]">
              {col.items.map((item, i) => (
                <div key={i} className="px-3.5 py-2.5">
                  <div className="text-[12px] font-bold text-[#4A5162] dark:text-[#9AA6BD]">
                    {item.label}
                  </div>
                  <div className="mt-0.5 text-[13px] leading-relaxed text-[#171923] dark:text-[#ECEFF5]">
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
        return 'bg-[#1E6B4B] dark:bg-[#4DB085]';
      case 'warn':
        return 'bg-[#B43B2E] dark:bg-[#E06D60]';
      case 'muted':
        return 'bg-[#7A8396] dark:bg-[#7A879E]';
      default:
        return 'bg-[#1E3A5F] dark:bg-[#7FA7D9]';
    }
  };

  return (
    <div className="space-y-4">
      {diagram.scaleCaption && (
        <div className="text-[12px] text-[#555D70] dark:text-[#A3AEC2]">{diagram.scaleCaption}</div>
      )}
      <div className="space-y-3.5">
        {diagram.items.map((item, idx) => (
          <div key={idx} className="space-y-1.5">
            {/* Spec: Item name and numeric value on the same line, full-width bar underneath */}
            <div className="flex items-baseline justify-between gap-3">
              <span className="min-w-0 flex-1 text-[13.5px] font-bold leading-snug text-[#171923] dark:text-[#F1F3F7]">
                {item.label}
              </span>
              <span className="shrink-0 font-mono text-[13px] font-semibold tabular-nums text-[#1E3A5F] dark:text-[#9EC1EC]">
                {item.valueText}
              </span>
            </div>
            <div
              className="h-3 w-full overflow-hidden rounded-md bg-[#EAE8E0] dark:bg-[#252C3D]"
              role="img"
              aria-label={`${item.label}: ${item.valueText}`}
            >
              <div
                className={`h-full rounded-md transition-all duration-300 ${barFill(item.tone)}`}
                style={{ width: `${Math.max(4, Math.min(100, item.percent))}%` }}
              />
            </div>
            {item.note && (
              <div className="text-[12px] text-[#555D70] dark:text-[#9DA8BC]">{item.note}</div>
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
        return 'border-[#B8C7DC] bg-[#F2F6FB] dark:border-[#344C6E] dark:bg-[#172133]';
      case 'safe':
        return 'border-[#B9DEC9] bg-[#F1F8F4] dark:border-[#24503D] dark:bg-[#13251D]';
      case 'warn':
        return 'border-[#EAC0BA] bg-[#FDF4F2] dark:border-[#632C27] dark:bg-[#291716]';
      default:
        return 'border-[#DDDAD0] bg-[#F7F6F2] dark:border-[#30384B] dark:bg-[#1C212E]';
    }
  };

  return (
    <div className="rounded-xl border border-dashed border-[#C7C3B6] bg-[#FAF9F6] p-3 dark:border-[#3A4358] dark:bg-[#121620]">
      {diagram.boundaryLabel && (
        <div className="mb-2.5 font-mono text-[12px] font-semibold break-all text-[#1E3A5F] dark:text-[#9EC1EC]">
          {diagram.boundaryLabel}
        </div>
      )}
      <div className="space-y-2.5">
        {diagram.layers.map((layer, idx) => (
          <div key={idx} className={`rounded-lg border p-3 ${toneCard(layer.tone)}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
              <span className="text-[13.5px] font-bold text-[#171923] dark:text-[#F1F3F7]">
                {layer.name}
              </span>
              <span className="text-[12px] text-[#4A5162] dark:text-[#A3AEC2]">
                ＝ {layer.analogy}
              </span>
            </div>
            <ul className="mt-2 space-y-1">
              {layer.contents.map((line, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-[12.5px] leading-relaxed text-[#2D3342] dark:text-[#D5DCE8]"
                >
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-current opacity-60" aria-hidden="true" />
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
      <div className="rounded-xl border border-[#B8C7DC] bg-[#F2F6FB] p-3 dark:border-[#344C6E] dark:bg-[#172133]">
        <div className="flex items-center gap-2 text-[13px] font-bold text-[#1E3A5F] dark:text-[#9EC1EC]">
          <GitMerge className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{diagram.mainLabel}</span>
        </div>
        <div className="mt-2.5 flex flex-wrap items-center gap-2">
          {diagram.mainBefore.map((node, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="rounded-lg border border-[#C6D3E3] bg-white px-2.5 py-1.5 dark:border-[#3C557A] dark:bg-[#1C283D]">
                <div className="text-[12.5px] font-bold text-[#171923] dark:text-[#F1F3F7]">
                  {node.label}
                </div>
                {node.note && (
                  <div className="text-[11px] text-[#555D70] dark:text-[#A3AEC2]">{node.note}</div>
                )}
              </div>
              {i < diagram.mainBefore.length - 1 && (
                <span className="text-[13px] text-[#6C7486] dark:text-[#8D99AE]" aria-hidden="true">
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Experimental branch */}
      <div className="ml-3 rounded-xl border border-dashed border-[#8FA8C8] bg-[#FAF9F6] p-3 dark:border-[#496387] dark:bg-[#161B26]">
        <div className="flex items-center gap-2 text-[13px] font-bold text-[#171923] dark:text-[#F1F3F7]">
          <GitBranch className="h-4 w-4 shrink-0 text-[#1E3A5F] dark:text-[#7FA7D9]" aria-hidden="true" />
          <span>{diagram.branchLabel}</span>
        </div>
        <div className="mt-2.5 space-y-2">
          {diagram.branchSteps.map((node, i) => (
            <div
              key={i}
              className="rounded-lg border border-[#E2E0D8] bg-white px-3 py-2 dark:border-[#2A3142] dark:bg-[#1C2230]"
            >
              <div className="text-[12.5px] font-bold text-[#171923] dark:text-[#F1F3F7]">
                {i + 1}. {node.label}
              </div>
              {node.note && (
                <div className="text-[11.5px] text-[#555D70] dark:text-[#A3AEC2]">{node.note}</div>
              )}
            </div>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <div className="flex items-start gap-2 rounded-lg border border-[#B9DEC9] bg-[#EDF6F1] p-2.5 text-[12px] font-medium text-[#144D36] dark:border-[#245440] dark:bg-[#132920] dark:text-[#A9E0C5]">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{diagram.outcomeSafe}</span>
          </div>
          <div className="flex items-start gap-2 rounded-lg border border-[#DDDAD0] bg-[#F2F1EC] p-2.5 text-[12px] font-medium text-[#373E4F] dark:border-[#323B50] dark:bg-[#1E2432] dark:text-[#CBD3E2]">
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
        return 'border-[#C4D2E4] bg-[#F4F7FB] dark:border-[#324A6B] dark:bg-[#172133]';
      case 'safe':
        return 'border-[#BFE0CE] bg-[#F1F8F4] dark:border-[#24503D] dark:bg-[#13251D]';
      case 'warn':
        return 'border-[#ECC4BE] bg-[#FDF4F2] dark:border-[#632C27] dark:bg-[#291716]';
      default:
        return 'border-[#E2E0D8] bg-[#F8F7F3] dark:border-[#2D3548] dark:bg-[#1A202C]';
    }
  };

  return (
    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
      {diagram.cells.map((cell, idx) => (
        <div key={idx} className={`rounded-xl border p-3.5 ${cellTone(cell.tone)}`}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-[14px] font-bold text-[#171923] dark:text-[#F1F3F7]">
              {cell.title}
            </span>
            <span className="text-[11.5px] font-semibold text-[#4A5162] dark:text-[#A8B4CA]">
              {cell.tag}
            </span>
          </div>
          <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#2D3342] dark:text-[#D5DCE8]">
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
    <figure className="rounded-2xl border border-[#E2E0D8] bg-white p-4 dark:border-[#2A3142] dark:bg-[#181C26]">
      <div className="mb-3 flex items-baseline gap-2">
        <span className="font-mono text-[12px] font-semibold tabular-nums text-[#1E3A5F] dark:text-[#7FA7D9]">
          図{index + 1}
        </span>
        <h3 className="text-[15px] font-bold leading-snug text-[#171923] dark:text-[#F1F3F7]">
          {diagram.title}
        </h3>
      </div>

      {diagram.kind === 'flow' && <FlowFigure diagram={diagram} />}
      {diagram.kind === 'compare' && <CompareFigure diagram={diagram} />}
      {diagram.kind === 'bars' && <BarsFigure diagram={diagram} />}
      {diagram.kind === 'layers' && <LayersFigure diagram={diagram} />}
      {diagram.kind === 'branch' && <BranchFigure diagram={diagram} />}
      {diagram.kind === 'matrix' && <MatrixFigure diagram={diagram} />}

      {/* Spec: 1-line key takeaway per diagram without repeating the diagram body */}
      <figcaption className="mt-3.5 border-t border-[#EEECE5] pt-2.5 text-[13px] font-medium leading-relaxed text-[#384052] dark:border-[#252C3C] dark:text-[#C4CDDC]">
        要点：{diagram.takeaway}
      </figcaption>
    </figure>
  );
}
