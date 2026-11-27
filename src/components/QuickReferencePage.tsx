import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import { DOMAIN_MAP, KNOWLEDGE_DOMAINS, QUICK_REFERENCE_ITEMS } from '../data';
import { DomainId } from '../types/knowledge';
import { matchesQuery } from '../utils/vietnameseSearch';
import { MathText } from './MathText';

interface QuickReferencePageProps {
  initialQuery?: string;
  onOpenTopic: (topicId: string) => void;
}

export function QuickReferencePage({
  initialQuery = '',
  onOpenTopic
}: QuickReferencePageProps) {
  const [selectedDomain, setSelectedDomain] = useState<'all' | DomainId>('all');
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  const filteredItems = useMemo(() => {
    return QUICK_REFERENCE_ITEMS.filter((item) => {
      if (selectedDomain !== 'all' && item.domainId !== selectedDomain) {
        return false;
      }
      if (query.trim()) {
        return matchesQuery(
          `${item.category} ${item.title} ${item.formulaOrFact} ${item.explanation}`,
          query
        );
      }
      return true;
    });
  }, [selectedDomain, query]);

  return (
    <div className="py-8 sm:py-10 pb-20 space-y-8">
      {/* Header */}
      <div className="max-w-3xl">
        <p className="text-xs sm:text-sm font-medium text-slate-500 tabular-nums">
          Sổ tay tra cứu tốc độ cao · {QUICK_REFERENCE_ITEMS.length} công thức & mốc cốt lõi
        </p>
        <h1 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-slate-900 text-balance">
          Bảng Công thức & Mốc Trọng tâm
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
          Toàn bộ công thức Toán – Lí – Hóa – Sinh trình bày chuẩn ký hiệu toán học sắc nét cùng cặp từ chính tả – tu từ, ngữ pháp Tiếng Anh và mốc Lịch sử – Địa lí – Kinh tế trọng yếu.
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg"
          role="tablist"
          aria-label="Lọc theo lĩnh vực"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedDomain === 'all'}
            onClick={() => setSelectedDomain('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              selectedDomain === 'all'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Tất cả ({QUICK_REFERENCE_ITEMS.length})
          </button>
          {KNOWLEDGE_DOMAINS.map((domain) => (
            <button
              key={domain.id}
              type="button"
              role="tab"
              aria-selected={selectedDomain === domain.id}
              onClick={() => setSelectedDomain(domain.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                selectedDomain === domain.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {domain.shortTitle}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-80">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm công thức, quy tắc, mốc năm..."
            aria-label="Tìm trong bảng công thức nhanh"
            className="w-full pl-9 pr-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:bg-white"
          />
        </div>
      </div>

      {/* Reference Cards Grid */}
      {filteredItems.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
          <p className="text-sm font-medium text-slate-900">
            Không tìm thấy công thức hoặc mốc kiến thức phù hợp.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedDomain('all');
              setQuery('');
            }}
            className="mt-3 text-xs font-medium text-[#1D4ED8] hover:underline cursor-pointer"
          >
            Đặt lại bộ lọc
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredItems.map((item) => {
            const domain = DOMAIN_MAP[item.domainId];
            return (
              <article
                key={item.id}
                className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className={`font-medium ${domain.accentTextClass}`}>
                        {domain.shortTitle}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{item.category}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenTopic(item.topicId)}
                      className="inline-flex items-center gap-1 text-[#1D4ED8] hover:underline font-medium whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Xem bài học</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <h2 className="mt-2 font-editorial text-lg font-semibold text-slate-900">
                    <MathText text={item.title} />
                  </h2>

                  <div className="mt-3 p-4 rounded-lg bg-slate-50 border border-slate-200/80 math-formula-box overflow-x-auto">
                    <div className="text-sm sm:text-[15px] font-medium text-slate-900 leading-relaxed">
                      <MathText text={item.formulaOrFact} />
                    </div>
                  </div>

                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    <MathText text={item.explanation} />
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
