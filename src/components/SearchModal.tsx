import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  FileCheck2,
  Lightbulb,
  Search,
  X
} from 'lucide-react';
import {
  ALL_EXAMPLES,
  ALL_TOPICS,
  DOMAIN_MAP,
  EXAM_STRATEGY_TIPS,
  QUICK_REFERENCE_ITEMS
} from '../data';
import { matchesQuery } from '../utils/vietnameseSearch';
import { MathText } from './MathText';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTopic: (topicId: string) => void;
  onSelectExample: (topicId: string) => void;
  onOpenReferenceWithQuery: (query: string) => void;
  onOpenTips: () => void;
}

const SUGGESTED_QUERIES = [
  'Kruskal',
  'Quy hoạch tuyến tính',
  'Công thức Bayes',
  'CAGR',
  'Raoult',
  'Photon',
  'Chèo cổ',
  'Chính tả',
  'Tìm lỗi sai Tiếng Anh',
  'Phục hưng',
  'Trách nhiệm đạo đức'
];

export function SearchModal({
  isOpen,
  onClose,
  onSelectTopic,
  onSelectExample,
  onOpenReferenceWithQuery,
  onOpenTips
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 30);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      return { topics: [], tips: [], formulas: [], examples: [] };
    }

    const topics = ALL_TOPICS.filter((topic) => {
      const searchable = [
        topic.title,
        topic.subtitle,
        topic.overview,
        ...topic.sections.flatMap((s) => [
          s.title,
          s.summary,
          ...(s.keyPoints ?? []),
          ...(s.formulas?.map((f) => `${f.label} ${f.expression}`) ?? []),
          ...(s.table?.rows.flat() ?? []),
          s.solveTip ?? '',
          s.examTrap ?? ''
        ])
      ].join(' ');
      return matchesQuery(searchable, trimmed);
    }).slice(0, 5);

    const tips = EXAM_STRATEGY_TIPS.filter((tip) =>
      matchesQuery(
        `${tip.category} ${tip.examRef} ${tip.title} ${tip.recognition} ${tip.steps.join(' ')} ${tip.commonTrap}`,
        trimmed
      )
    ).slice(0, 4);

    const formulas = QUICK_REFERENCE_ITEMS.filter((item) =>
      matchesQuery(
        `${item.category} ${item.title} ${item.formulaOrFact} ${item.explanation}`,
        trimmed
      )
    ).slice(0, 4);

    const examples = ALL_EXAMPLES.filter((ex) =>
      matchesQuery(
        `${ex.code} ${ex.question} ${ex.context ?? ''} ${ex.keyTakeaway}`,
        trimmed
      )
    ).slice(0, 4);

    return { topics, tips, formulas, examples };
  }, [query]);

  if (!isOpen) return null;

  const hasQuery = query.trim().length > 0;
  const totalCount =
    results.topics.length +
    results.tips.length +
    results.formulas.length +
    results.examples.length;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-[2px] flex items-start justify-center p-4 sm:pt-16"
      role="dialog"
      aria-modal="true"
      aria-label="Tra cứu nhanh kiến thức ĐGNL"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden flex flex-col max-h-[82vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search bar header */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200">
          <Search className="w-5 h-5 text-slate-400 shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Nhập từ khóa không dấu hoặc có dấu (VD: kruskal, raoult, cagr, cheo co)..."
            className="flex-1 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none bg-transparent"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs text-slate-500 hover:text-slate-800 px-2 py-1 cursor-pointer"
            >
              Xóa
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ tra cứu"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results body */}
        <div className="overflow-y-auto p-4 sm:p-5 space-y-6">
          {!hasQuery ? (
            <div>
              <p className="text-xs font-medium text-slate-500 mb-3">
                Từ khóa tra cứu phổ biến theo đề V-ACT 2026
              </p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTED_QUERIES.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200/80 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
              <p className="mt-5 text-xs text-slate-500 leading-relaxed">
                Hỗ trợ tìm kiếm không phân biệt dấu tiếng Việt trên toàn bộ {ALL_TOPICS.length} chuyên đề, {EXAM_STRATEGY_TIPS.length} mẹo dạng bài, {QUICK_REFERENCE_ITEMS.length} công thức trọng tâm và {ALL_EXAMPLES.length} bài tập ví dụ.
              </p>
            </div>
          ) : totalCount === 0 ? (
            <div className="py-10 text-center space-y-2">
              <p className="text-sm font-medium text-slate-900">
                Không tìm thấy mục kiến thức khớp với “{query}”.
              </p>
              <p className="text-xs text-slate-500">
                Thử tìm bằng từ khóa ngắn hơn như “Kruskal”, “Bayes”, “Raoult”, “chính tả”, hoặc “Phục hưng”.
              </p>
            </div>
          ) : (
            <>
              {results.topics.length > 0 && (
                <section>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-2">
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Chuyên đề kiến thức ({results.topics.length})</span>
                  </div>
                  <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
                    {results.topics.map((topic) => (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => {
                          onSelectTopic(topic.id);
                          onClose();
                        }}
                        className="w-full text-left px-3.5 py-3 hover:bg-slate-50 transition-colors flex items-center justify-between gap-3 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-slate-900 truncate">
                            {topic.index}. {topic.title}
                          </p>
                          <p className="text-xs text-slate-500 truncate mt-0.5">
                            {DOMAIN_MAP[topic.domainId].shortTitle} · {topic.subtitle}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {results.tips.length > 0 && (
                <section>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                      <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Mẹo giải theo dạng bài ({results.tips.length})</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onOpenTips();
                        onClose();
                      }}
                      className="text-xs font-medium text-[#1D4ED8] hover:underline cursor-pointer"
                    >
                      Mở toàn bộ mẹo
                    </button>
                  </div>
                  <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
                    {results.tips.map((tip) => (
                      <button
                        key={tip.id}
                        type="button"
                        onClick={() => {
                          onOpenTips();
                          onClose();
                        }}
                        className="w-full text-left px-3.5 py-3 hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        <p className="text-xs text-slate-500">
                          {tip.category} · {tip.examRef}
                        </p>
                        <p className="text-sm font-medium text-slate-900 mt-0.5">
                          <MathText text={tip.title} />
                        </p>
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {results.formulas.length > 0 && (
                <section>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                      <Calculator className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Công thức & Mốc trọng tâm ({results.formulas.length})</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onOpenReferenceWithQuery(query);
                        onClose();
                      }}
                      className="text-xs font-medium text-[#1D4ED8] hover:underline cursor-pointer"
                    >
                      Mở bảng công thức
                    </button>
                  </div>
                  <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
                    {results.formulas.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          onSelectTopic(item.topicId);
                          onClose();
                        }}
                        className="w-full text-left px-3.5 py-3 hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        <p className="text-xs text-slate-500">
                          {item.category} · {item.title}
                        </p>
                        <div className="text-xs sm:text-sm text-slate-900 mt-1 overflow-x-auto">
                          <MathText text={item.formulaOrFact} />
                        </div>
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {results.examples.length > 0 && (
                <section>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-2">
                    <FileCheck2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Bài tập ví dụ giải chi tiết ({results.examples.length})</span>
                  </div>
                  <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
                    {results.examples.map((ex) => (
                      <button
                        key={ex.id}
                        type="button"
                        onClick={() => {
                          onSelectExample(ex.topicId);
                          onClose();
                        }}
                        className="w-full text-left px-3.5 py-3 hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        <p className="text-xs text-slate-500">
                          {ex.code} · {ex.difficulty} · {ex.examTarget}
                        </p>
                        <p className="text-sm text-slate-800 mt-0.5 line-clamp-2">
                          <MathText text={ex.question} />
                        </p>
                      </button>
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
