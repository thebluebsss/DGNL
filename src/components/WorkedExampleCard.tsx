import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  XCircle
} from 'lucide-react';
import { DOMAIN_MAP } from '../data';
import { WorkedExample } from '../types/knowledge';
import { MathText } from './MathText';

interface WorkedExampleCardProps {
  example: WorkedExample;
  indexLabel?: string;
  selectedOption?: 'A' | 'B' | 'C' | 'D';
  onSelectAnswer?: (exampleId: string, choice: 'A' | 'B' | 'C' | 'D') => void;
  onResetAnswer?: (exampleId: string) => void;
  forceExpandSolution?: boolean;
  onJumpToTopic?: (topicId: string) => void;
  topicTitle?: string;
}

export function WorkedExampleCard({
  example,
  indexLabel,
  selectedOption,
  onSelectAnswer,
  onResetAnswer,
  forceExpandSolution,
  onJumpToTopic,
  topicTitle
}: WorkedExampleCardProps) {
  const [localChoice, setLocalChoice] = useState<'A' | 'B' | 'C' | 'D' | undefined>(
    selectedOption
  );
  const [showSolution, setShowSolution] = useState<boolean>(Boolean(forceExpandSolution));

  useEffect(() => {
    setLocalChoice(selectedOption);
  }, [selectedOption]);

  useEffect(() => {
    if (forceExpandSolution !== undefined) {
      setShowSolution(forceExpandSolution);
    }
  }, [forceExpandSolution]);

  const activeChoice = onSelectAnswer ? selectedOption : localChoice;
  const isAnswered = Boolean(activeChoice);
  const isCorrect = activeChoice === example.correctAnswer;
  const domain = DOMAIN_MAP[example.domainId];

  const handleChoose = (label: 'A' | 'B' | 'C' | 'D') => {
    if (onSelectAnswer) {
      onSelectAnswer(example.id, label);
    } else {
      setLocalChoice(label);
    }
    setShowSolution(true);
  };

  const handleReset = () => {
    if (onResetAnswer) {
      onResetAnswer(example.id);
    } else {
      setLocalChoice(undefined);
    }
    setShowSolution(false);
  };

  return (
    <article className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
      {/* Unboxed typographic metadata line */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
          {indexLabel && (
            <>
              <span className="font-semibold text-slate-900">{indexLabel}</span>
              <span aria-hidden="true">·</span>
            </>
          )}
          <span className="font-mono font-medium text-slate-700 tabular-nums">{example.code}</span>
          <span aria-hidden="true">·</span>
          <span className={domain.accentTextClass}>{domain.shortTitle}</span>
          <span aria-hidden="true">·</span>
          <span>Mức độ: {example.difficulty}</span>
          <span aria-hidden="true">·</span>
          <span>{example.examTarget}</span>
        </div>

        {onJumpToTopic && topicTitle && (
          <button
            type="button"
            onClick={() => onJumpToTopic(example.topicId)}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] hover:text-[#1E40AF] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="max-w-[200px] truncate">{topicTitle}</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Optional context / reading passage */}
      {example.context && (
        <div className="mt-4 p-4 rounded-lg bg-slate-50 border border-slate-200/80 text-sm leading-relaxed text-slate-700">
          <p className="text-xs font-semibold text-slate-500 mb-1.5">Dữ kiện đề bài</p>
          <p>
            <MathText text={example.context} />
          </p>
        </div>
      )}

      {/* Question stem */}
      <p className="mt-4 text-[15px] sm:text-base font-medium text-slate-900 leading-relaxed">
        <MathText text={example.question} />
      </p>

      {/* Interactive answer choices */}
      <div
        className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5"
        role="radiogroup"
        aria-label={`Phương án cho ${example.code}`}
      >
        {example.options.map((opt) => {
          const isPicked = activeChoice === opt.label;
          const isRightOption = opt.label === example.correctAnswer;

          let optionStyle =
            'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50';

          if (isAnswered) {
            if (isRightOption) {
              optionStyle = 'border-emerald-600 bg-emerald-50/70 text-emerald-950 font-medium';
            } else if (isPicked && !isRightOption) {
              optionStyle = 'border-rose-500 bg-rose-50/70 text-rose-950';
            } else {
              optionStyle = 'border-slate-200 bg-white text-slate-500';
            }
          }

          return (
            <button
              key={opt.label}
              type="button"
              onClick={() => handleChoose(opt.label)}
              aria-pressed={isPicked}
              className={`min-h-[44px] text-left px-3.5 py-2.5 rounded-lg border text-sm leading-snug transition-colors flex items-start gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-1 ${optionStyle}`}
            >
              <span className="font-mono font-semibold text-xs mt-1 shrink-0 w-5 text-center">
                {opt.label}.
              </span>
              <span className="flex-1">
                <MathText text={opt.text} />
              </span>
              {isAnswered && isRightOption && (
                <CheckCircle2
                  className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5"
                  aria-label="Đáp án đúng"
                />
              )}
              {isAnswered && isPicked && !isRightOption && (
                <XCircle
                  className="w-4 h-4 text-rose-600 shrink-0 mt-0.5"
                  aria-label="Đáp án chưa đúng"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Explicit accessible feedback & action bar */}
      <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm">
          {isAnswered ? (
            isCorrect ? (
              <span className="inline-flex items-center gap-1.5 font-medium text-emerald-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                <span>Chính xác — Đáp án đúng là {example.correctAnswer}.</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 font-medium text-rose-800">
                <XCircle className="w-4 h-4 text-rose-600 shrink-0" aria-hidden="true" />
                <span>
                  Chưa chính xác (bạn chọn {activeChoice}) — Đáp án đúng là {example.correctAnswer}.
                </span>
              </span>
            )
          ) : (
            <span className="text-xs text-slate-500">
              Chọn một phương án để tự kiểm tra hoặc xem lời giải chi tiết.
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {isAnswered && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Làm lại</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowSolution((prev) => !prev)}
            aria-expanded={showSolution}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-[#1D4ED8] hover:text-[#1E40AF] border border-blue-200 bg-blue-50/50 hover:bg-blue-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{showSolution ? 'Ẩn lời giải' : 'Xem lời giải chi tiết'}</span>
            {showSolution ? (
              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Detailed step-by-step solution */}
      {showSolution && (
        <div className="mt-4 p-4 sm:p-5 rounded-lg bg-slate-50 border border-slate-200 space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <h4 className="font-sans text-sm font-semibold text-slate-900">
              Lời giải chi tiết · Đáp án đúng: {example.correctAnswer}
            </h4>
          </div>

          <ol className="space-y-2.5 text-sm leading-relaxed text-slate-700">
            {example.solutionSteps.map((step, idx) => (
              <li key={idx} className="leading-relaxed">
                <MathText text={step} />
              </li>
            ))}
          </ol>

          <div className="pt-3 border-t border-slate-200/80 text-sm text-slate-800 leading-relaxed">
            <span className="font-semibold text-slate-900">Kinh nghiệm ghi nhớ: </span>
            <MathText text={example.keyTakeaway} />
          </div>
        </div>
      )}
    </article>
  );
}
