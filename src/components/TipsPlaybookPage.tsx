import { useMemo, useState } from 'react';
import { AlertTriangle, ArrowUpRight, Search } from 'lucide-react';
import { DOMAIN_MAP, EXAM_STRATEGY_TIPS, KNOWLEDGE_DOMAINS } from '../data';
import { DomainId } from '../types/knowledge';
import { matchesQuery } from '../utils/vietnameseSearch';
import { MathText } from './MathText';

interface TipsPlaybookPageProps {
  onOpenTopic: (topicId: string) => void;
}

export function TipsPlaybookPage({ onOpenTopic }: TipsPlaybookPageProps) {
  const [selectedDomain, setSelectedDomain] = useState<'all' | DomainId>('all');
  const [query, setQuery] = useState('');

  const filteredTips = useMemo(() => {
    return EXAM_STRATEGY_TIPS.filter((tip) => {
      if (selectedDomain !== 'all' && tip.domainId !== selectedDomain) {
        return false;
      }
      if (query.trim()) {
        return matchesQuery(
          `${tip.category} ${tip.examRef} ${tip.title} ${tip.recognition} ${tip.steps.join(' ')} ${tip.commonTrap}`,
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
          Bám sát Đề thi mẫu V-ACT 2026 (120 câu · 150 phút) & HSA · {EXAM_STRATEGY_TIPS.length} dạng bài trọng điểm
        </p>
        <h1 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-slate-900 text-balance">
          Mẹo giải nhanh theo từng dạng bài cụ thể
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
          Với nhịp độ trung bình 1,25 phút mỗi câu, nhận diện nhanh dạng bài và áp dụng đúng quy trình rút gọn giúp tối ưu thời gian và tránh trọn các bẫy nhiễu quen thuộc.
        </p>
      </div>

      {/* Exam Time-Management Strip (Directly from Page 4 of V-ACT 2026 Guidelines) */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
        <h2 className="font-editorial text-lg font-semibold text-slate-900">
          Chiến lược phân bổ 150 phút phòng thi V-ACT (120 câu)
        </h2>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
          <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200/80">
            <p className="font-mono text-xs text-slate-500 tabular-nums">Câu 1–60 · ~55–60 phút</p>
            <p className="mt-1 font-semibold text-slate-900">Sử dụng ngôn ngữ</p>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
              Làm nhanh câu ngắn (chính tả, lỗi sai, viết lại câu) trước; đọc câu hỏi trước khi soi đoạn văn dài.
            </p>
          </div>
          <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200/80">
            <p className="font-mono text-xs text-slate-500 tabular-nums">Câu 61–90 · ~45 phút</p>
            <p className="mt-1 font-semibold text-slate-900">Toán học</p>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
              Ưu tiên câu đồ thị Kruskal, quy hoạch tuyến tính, cấp số, Oxyz và xác suất Bayes dễ ăn chắc điểm.
            </p>
          </div>
          <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200/80">
            <p className="font-mono text-xs text-slate-500 tabular-nums">Câu 91–120 · ~40 phút</p>
            <p className="mt-1 font-semibold text-slate-900">Tư duy khoa học</p>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
              Ký hiệu hóa sơ đồ logic trên nháp; bật máy tính chế độ thống kê FREQ ON; khoanh công thức sẵn trong đề.
            </p>
          </div>
          <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200/80">
            <p className="font-mono text-xs text-slate-500 tabular-nums">Cuối giờ · 5 phút</p>
            <p className="mt-1 font-semibold text-slate-900">Rà soát phiếu tô</p>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
              Kiểm tra không lệch dòng, không bỏ trống bất kỳ câu nào trong 120 ô trắc nghiệm trước khi nộp bài.
            </p>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg"
          role="tablist"
          aria-label="Lọc mẹo theo lĩnh vực"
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
            Tất cả ({EXAM_STRATEGY_TIPS.length})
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
            placeholder="Tìm mẹo (VD: Kruskal, Bayes, lỗi sai, Raoult)..."
            aria-label="Tìm mẹo giải dạng bài"
            className="w-full pl-9 pr-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:bg-white"
          />
        </div>
      </div>

      {/* Strategy Cards */}
      {filteredTips.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
          <p className="text-sm font-medium text-slate-900">
            Không tìm thấy mẹo giải phù hợp với từ khóa hiện tại.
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredTips.map((tip, idx) => {
            const domain = DOMAIN_MAP[tip.domainId];
            return (
              <article
                key={tip.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-4">
                  {/* Unboxed metadata line */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 pb-3 border-b border-slate-100">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="font-mono font-medium text-slate-700 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className={`font-medium ${domain.accentTextClass}`}>
                        {tip.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-slate-600">{tip.examRef}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenTopic(tip.topicId)}
                      className="inline-flex items-center gap-1 text-[#1D4ED8] hover:underline font-medium whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Xem lý thuyết</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <div>
                    <h2 className="font-editorial text-xl font-semibold text-slate-900 leading-snug">
                      <MathText text={tip.title} />
                    </h2>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      <span className="font-semibold text-slate-800">Nhận diện đề: </span>
                      <MathText text={tip.recognition} />
                    </p>
                  </div>

                  {/* Step-by-step action checklist */}
                  <ol className="space-y-2.5 text-sm leading-relaxed text-slate-800">
                    {tip.steps.map((step, sIdx) => (
                      <li key={sIdx} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs font-semibold text-[#1D4ED8] tabular-nums mt-0.5 shrink-0">
                          B{sIdx + 1}.
                        </span>
                        <span className="min-w-0">
                          <MathText text={step} />
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Common Trap Callout */}
                <div className="p-3.5 rounded-lg bg-amber-50/60 border border-amber-200 flex items-start gap-2.5 text-xs sm:text-sm text-amber-950 leading-relaxed">
                  <AlertTriangle
                    className="w-4 h-4 text-amber-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="font-semibold">Bẫy cần né: </span>
                    <MathText text={tip.commonTrap} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
