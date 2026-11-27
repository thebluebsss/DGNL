import { useState } from 'react';
import { ArrowRight, BookOpen, Check } from 'lucide-react';
import {
  ALL_EXAMPLES,
  ALL_TOPICS,
  EXAM_STRATEGY_TIPS,
  EXAM_STRUCTURE_COMPARISON,
  KNOWLEDGE_DOMAINS
} from '../data';
import { AppView, DomainId } from '../types/knowledge';

interface OverviewPageProps {
  masteredTopicIds: string[];
  onOpenTopic: (topicId: string) => void;
  onNavigate: (view: AppView) => void;
}

interface ExamBlueprintSegment {
  domainId: DomainId;
  topicId?: string;
  label: string;
  questions: number;
  percent: number;
  timeNote: string;
  barColor: string;
}

const VACT_SEGMENTS: ExamBlueprintSegment[] = [
  {
    domainId: 'language',
    label: 'Phần 1. Sử dụng ngôn ngữ (Tiếng Việt & Tiếng Anh)',
    questions: 60,
    percent: 50,
    timeNote: 'Câu 1–30 Tiếng Việt · Câu 31–60 Tiếng Anh',
    barColor: 'bg-[#0F766E]'
  },
  {
    domainId: 'math',
    label: 'Phần 2. Toán học',
    questions: 30,
    percent: 25,
    timeNote: 'Câu 61–90 · Đồ thị, Quy hoạch, Giải tích, Oxyz, Bayes',
    barColor: 'bg-[#1D4ED8]'
  },
  {
    domainId: 'math',
    topicId: 'math-logic-data',
    label: 'Phần 3.1. Logic & Phân tích số liệu',
    questions: 12,
    percent: 10,
    timeNote: 'Câu 91–102 · Sắp xếp, Chọn nhóm, CAGR, Thống kê',
    barColor: 'bg-[#B45309]'
  },
  {
    domainId: 'natural-science',
    topicId: 'ns-scientific-reasoning',
    label: 'Phần 3.2. Suy luận khoa học liên môn',
    questions: 18,
    percent: 15,
    timeNote: 'Câu 103–120 · Hóa, Lí, Sinh, Địa, Sử, GDKT&PL',
    barColor: 'bg-[#6D28D9]'
  }
];

const HSA_SEGMENTS: ExamBlueprintSegment[] = [
  {
    domainId: 'math',
    label: 'Toán học & Xử lý số liệu',
    questions: 50,
    percent: 33.3,
    timeNote: '75 phút · 50 điểm',
    barColor: 'bg-[#1D4ED8]'
  },
  {
    domainId: 'language',
    label: 'Văn học – Ngôn ngữ',
    questions: 50,
    percent: 33.3,
    timeNote: '60 phút · 50 điểm',
    barColor: 'bg-[#0F766E]'
  },
  {
    domainId: 'natural-science',
    label: 'Khoa học tự chọn (Lí · Hóa · Sinh)',
    questions: 34,
    percent: 22.7,
    timeNote: 'Chọn trong tổ hợp 3/5 môn (hoặc Tiếng Anh)',
    barColor: 'bg-[#B45309]'
  },
  {
    domainId: 'social-science',
    label: 'Khoa học xã hội (Sử · Địa)',
    questions: 16,
    percent: 10.7,
    timeNote: 'Chọn trong tổ hợp 3/5 môn',
    barColor: 'bg-[#6D28D9]'
  }
];

export function OverviewPage({
  masteredTopicIds,
  onOpenTopic,
  onNavigate
}: OverviewPageProps) {
  const [selectedExam, setSelectedExam] = useState<'vact' | 'hsa'>('vact');
  const segments = selectedExam === 'vact' ? VACT_SEGMENTS : HSA_SEGMENTS;

  const openSegment = (seg: ExamBlueprintSegment) => {
    if (seg.topicId) {
      onOpenTopic(seg.topicId);
      return;
    }
    const domain = KNOWLEDGE_DOMAINS.find((d) => d.id === seg.domainId);
    if (domain && domain.topics[0]) {
      onOpenTopic(domain.topics[0].id);
    }
  };

  return (
    <div className="space-y-16 sm:space-y-20 pb-20">
      {/* Split-Column Hero Section (items-stretch) */}
      <section className="pt-8 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Focal Column */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-white border border-slate-200 rounded-xl p-6 sm:p-10">
            <div>
              <p className="text-xs sm:text-sm font-medium text-slate-500">
                Cập nhật theo Đề thi mẫu V-ACT 2026 & HSA · Chương trình GDPT 2018
              </p>

              <h1 className="mt-4 font-editorial text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.18] tracking-tight text-slate-900 text-balance">
                Tra cứu tri thức cốt lõi cho kỳ thi Đánh giá Năng lực
              </h1>

              <p className="mt-5 text-base text-slate-600 leading-relaxed max-w-[60ch]">
                Hệ thống đầy đủ {ALL_TOPICS.length} chuyên đề bám sát đề mẫu 2026 (gồm Đồ thị Kruskal, Quy hoạch tuyến tính, Suy luận khoa học, Chèo cổ, Tiếng Anh lỗi sai), kèm {EXAM_STRATEGY_TIPS.length} mẹo giải nhanh từng dạng bài và {ALL_EXAMPLES.length} ví dụ giải chi tiết chuẩn ký hiệu toán học.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenTopic(ALL_TOPICS[0].id)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
              >
                <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Vào thư viện kiến thức</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('tips')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-slate-900 border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Mẹo giải từng dạng bài</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Interactive Exam Structure Blueprint */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div>
                  <h2 className="font-editorial text-lg font-semibold text-slate-900">
                    Cấu trúc đề thi tương tác
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Chọn kỳ thi và bấm từng phần để mở tài liệu
                  </p>
                </div>

                {/* Interactive Segmented Control */}
                <div
                  className="inline-flex items-center p-1 bg-slate-100 rounded-lg"
                  role="tablist"
                  aria-label="Chọn cấu trúc kỳ thi"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={selectedExam === 'vact'}
                    onClick={() => setSelectedExam('vact')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      selectedExam === 'vact'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    V-ACT 2026
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={selectedExam === 'hsa'}
                    onClick={() => setSelectedExam('hsa')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      selectedExam === 'hsa'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    HSA (Hà Nội)
                  </button>
                </div>
              </div>

              {/* Exam summary specs */}
              <div className="mt-4 flex items-center justify-between text-xs text-slate-600 tabular-nums">
                <span>
                  {selectedExam === 'vact'
                    ? '120 câu · 150 phút (~1,25 phút/câu)'
                    : '150 câu · 195 phút · Thang 150 điểm'}
                </span>
                <span className="font-mono text-slate-500">
                  {selectedExam === 'vact' ? 'ĐHQG-HCM' : 'ĐHQG-HN'}
                </span>
              </div>

              {/* Stacked proportionality bar */}
              <div
                className="mt-3 h-2.5 w-full rounded-full overflow-hidden flex bg-slate-100"
                aria-hidden="true"
              >
                {segments.map((seg, idx) => (
                  <div
                    key={`${seg.domainId}-${idx}`}
                    style={{ width: `${seg.percent}%` }}
                    className={`${seg.barColor} h-full border-r border-white last:border-r-0`}
                  />
                ))}
              </div>

              {/* Interactive clickable domain breakdown */}
              <div className="mt-5 divide-y divide-slate-100">
                {segments.map((seg, idx) => (
                  <button
                    key={`${seg.domainId}-${idx}`}
                    type="button"
                    onClick={() => openSegment(seg)}
                    className="w-full py-3 text-left flex items-center justify-between gap-4 hover:bg-slate-50/90 -mx-2 px-2 rounded-lg transition-colors group cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-900 group-hover:text-[#1D4ED8] transition-colors truncate">
                        {seg.label}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5 truncate">{seg.timeNote}</p>
                    </div>
                    <div className="text-right shrink-0 tabular-nums">
                      <p className="font-mono text-sm font-semibold text-slate-900">
                        {seg.questions} câu
                      </p>
                      <p className="text-xs text-slate-500">{seg.percent}%</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>Tiến độ ôn tập của bạn</span>
              <span className="font-mono font-medium text-slate-800 tabular-nums">
                {masteredTopicIds.length} / {ALL_TOPICS.length} chuyên đề
              </span>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Quantitative Strip below Hero */}
        <div className="mt-6 bg-white border border-slate-200 rounded-xl grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x-0 lg:divide-x divide-slate-200">
          <div className="p-5 sm:p-6">
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums">
              {ALL_TOPICS.length}
            </p>
            <p className="mt-1 text-sm font-medium text-slate-800">Chuyên đề phân loại rõ</p>
            <p className="mt-0.5 text-xs text-slate-500">Phủ trọn kiến thức đề V-ACT 2026 & HSA</p>
          </div>
          <div className="p-5 sm:p-6 border-l border-slate-200 lg:border-l-0">
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums">
              {EXAM_STRATEGY_TIPS.length}
            </p>
            <p className="mt-1 text-sm font-medium text-slate-800">Mẹo giải theo dạng bài</p>
            <p className="mt-0.5 text-xs text-slate-500">Quy trình rút gọn & bẫy cần tránh</p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums">
              {ALL_EXAMPLES.length}
            </p>
            <p className="mt-1 text-sm font-medium text-slate-800">Bài tập ví dụ minh họa</p>
            <p className="mt-0.5 text-xs text-slate-500">Tự chấm đáp án & lời giải từng bước</p>
          </div>
          <div className="p-5 sm:p-6 border-l border-slate-200 lg:border-l-0">
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums">
              120
            </p>
            <p className="mt-1 text-sm font-medium text-slate-800">Câu hỏi cấu trúc V-ACT</p>
            <p className="mt-0.5 text-xs text-slate-500">150 phút · 4 lựa chọn khách quan</p>
          </div>
        </div>
      </section>

      {/* Structured 4-Domain Curriculum Directory */}
      <section aria-labelledby="curriculum-heading">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <h2
              id="curriculum-heading"
              className="font-editorial text-2xl sm:text-3xl font-semibold text-slate-900 text-balance"
            >
              Danh mục kiến thức theo 4 lĩnh vực
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Chọn trực tiếp chuyên đề cần tra cứu để xem lý thuyết, công thức toán chuẩn KaTeX, mẹo giải và bài tập mẫu.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('reference')}
            className="text-sm font-medium text-[#1D4ED8] hover:text-[#1E40AF] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            Xem toàn bộ bảng công thức nhanh →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {KNOWLEDGE_DOMAINS.map((domain) => {
            const domainExampleCount = domain.topics.reduce(
              (sum, t) => sum + t.examples.length,
              0
            );
            return (
              <div
                key={domain.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-editorial text-xl font-semibold text-slate-900">
                      {domain.index}. {domain.title}
                    </h3>
                    <span className="text-xs text-slate-500 tabular-nums whitespace-nowrap shrink-0">
                      {domain.topics.length} chuyên đề · {domainExampleCount} ví dụ
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {domain.description}
                  </p>

                  <p className="mt-3 text-xs text-slate-500">
                    V-ACT: {domain.vactShare} · HSA: {domain.hsaShare}
                  </p>

                  <ul className="mt-5 divide-y divide-slate-100 border-t border-slate-100">
                    {domain.topics.map((topic) => {
                      const isMastered = masteredTopicIds.includes(topic.id);
                      return (
                        <li key={topic.id}>
                          <button
                            type="button"
                            onClick={() => onOpenTopic(topic.id)}
                            className="w-full py-3 text-left flex items-center justify-between gap-3 hover:text-[#1D4ED8] transition-colors group cursor-pointer"
                          >
                            <div className="min-w-0 flex items-center gap-2.5">
                              <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0">
                                {topic.index}
                              </span>
                              <span className="text-sm font-medium text-slate-800 group-hover:text-[#1D4ED8] truncate">
                                {topic.title}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              {isMastered && (
                                <span
                                  className="inline-flex items-center gap-1 text-xs text-emerald-700 font-medium"
                                  title="Đã ôn xong"
                                >
                                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span className="sr-only">Đã ôn</span>
                                </span>
                              )}
                              <ArrowRight
                                className="w-4 h-4 text-slate-300 group-hover:text-[#1D4ED8] transition-colors"
                                aria-hidden="true"
                              />
                            </div>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* HSA vs V-ACT Authoritative Comparison Table */}
      <section aria-labelledby="comparison-heading">
        <div className="mb-5">
          <h2
            id="comparison-heading"
            className="font-editorial text-2xl sm:text-3xl font-semibold text-slate-900"
          >
            Đối chiếu cấu trúc V-ACT 2026 và HSA
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Bảng tổng hợp chi tiết cấu trúc 120 câu V-ACT (ĐHQG-HCM) và 150 câu HSA (ĐHQG-HN).
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="py-3.5 px-5 font-semibold text-slate-900 w-[26%]">Tiêu chí</th>
                  <th className="py-3.5 px-5 font-semibold text-slate-900 w-[37%]">
                    ĐGNL ĐHQG TP.HCM (V-ACT)
                  </th>
                  <th className="py-3.5 px-5 font-semibold text-slate-900 w-[37%]">
                    ĐGNL ĐHQG Hà Nội (HSA)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums">
                {EXAM_STRUCTURE_COMPARISON.map((row) => (
                  <tr key={row.criterion} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-3.5 px-5 font-medium text-slate-900 align-top">
                      {row.criterion}
                    </td>
                    <td className="py-3.5 px-5 text-slate-700 align-top leading-relaxed">
                      {row.vact}
                    </td>
                    <td className="py-3.5 px-5 text-slate-700 align-top leading-relaxed">
                      {row.hsa}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
