import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  Search
} from 'lucide-react';
import { ALL_TOPICS, DOMAIN_MAP, KNOWLEDGE_DOMAINS } from '../data';
import { matchesQuery } from '../utils/vietnameseSearch';
import { MathText } from './MathText';
import { WorkedExampleCard } from './WorkedExampleCard';

interface KnowledgeLibraryProps {
  activeTopicId: string;
  onSelectTopic: (topicId: string) => void;
  masteredTopicIds: string[];
  bookmarkedTopicIds: string[];
  onToggleMastered: (topicId: string) => void;
  onToggleBookmark: (topicId: string) => void;
  userAnswers: Record<string, 'A' | 'B' | 'C' | 'D'>;
  onSelectAnswer: (exampleId: string, choice: 'A' | 'B' | 'C' | 'D') => void;
  onResetAnswer: (exampleId: string) => void;
}

export function KnowledgeLibrary({
  activeTopicId,
  onSelectTopic,
  masteredTopicIds,
  bookmarkedTopicIds,
  onToggleMastered,
  onToggleBookmark,
  userAnswers,
  onSelectAnswer,
  onResetAnswer
}: KnowledgeLibraryProps) {
  const [sidebarFilter, setSidebarFilter] = useState<'all' | 'bookmarked'>('all');
  const [tocQuery, setTocQuery] = useState('');

  const activeTopic =
    ALL_TOPICS.find((t) => t.id === activeTopicId) ?? ALL_TOPICS[0];
  const activeDomain = DOMAIN_MAP[activeTopic.domainId];

  const currentIdx = ALL_TOPICS.findIndex((t) => t.id === activeTopic.id);
  const prevTopic = currentIdx > 0 ? ALL_TOPICS[currentIdx - 1] : null;
  const nextTopic =
    currentIdx >= 0 && currentIdx < ALL_TOPICS.length - 1
      ? ALL_TOPICS[currentIdx + 1]
      : null;

  const isMastered = masteredTopicIds.includes(activeTopic.id);
  const isBookmarked = bookmarkedTopicIds.includes(activeTopic.id);

  const filteredDomains = useMemo(() => {
    return KNOWLEDGE_DOMAINS.map((domain) => {
      const topics = domain.topics.filter((topic) => {
        if (sidebarFilter === 'bookmarked' && !bookmarkedTopicIds.includes(topic.id)) {
          return false;
        }
        if (tocQuery.trim()) {
          return matchesQuery(`${topic.index} ${topic.title} ${topic.subtitle}`, tocQuery);
        }
        return true;
      });
      return { ...domain, topics };
    }).filter((domain) => domain.topics.length > 0);
  }, [sidebarFilter, bookmarkedTopicIds, tocQuery]);

  const handleTopicChange = (topicId: string) => {
    onSelectTopic(topicId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="py-8 sm:py-10 pb-20">
      {/* Mobile topic switcher */}
      <div className="lg:hidden mb-6 bg-white border border-slate-200 rounded-xl p-4">
        <label
          htmlFor="mobile-topic-select"
          className="block text-xs font-medium text-slate-500 mb-2"
        >
          Chuyển nhanh chuyên đề ({ALL_TOPICS.length} chuyên đề)
        </label>
        <select
          id="mobile-topic-select"
          value={activeTopic.id}
          onChange={(e) => handleTopicChange(e.target.value)}
          className="w-full px-3 py-2.5 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
        >
          {KNOWLEDGE_DOMAINS.map((domain) => (
            <optgroup key={domain.id} label={`${domain.index}. ${domain.title}`}>
              {domain.topics.map((topic) => (
                <option key={topic.id} value={topic.id}>
                  {topic.index}. {topic.title}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>

      {/* Two-Zone Desktop Academic Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-[296px_minmax(0,1fr)] gap-8 items-start">
        {/* Left Sticky Sidebar: Structured Table of Contents */}
        <aside
          aria-label="Mục lục chuyên đề"
          className="hidden lg:block sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto bg-white border border-slate-200 rounded-xl p-4"
        >
          {/* Sidebar filter tabs */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setSidebarFilter('all')}
              className={`flex-1 py-1.5 px-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                sidebarFilter === 'all'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Tất cả ({ALL_TOPICS.length})
            </button>
            <button
              type="button"
              onClick={() => setSidebarFilter('bookmarked')}
              className={`flex-1 py-1.5 px-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                sidebarFilter === 'bookmarked'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Đã lưu ({bookmarkedTopicIds.length})
            </button>
          </div>

          {/* Local TOC search */}
          <div className="relative mt-3">
            <Search
              className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={tocQuery}
              onChange={(e) => setTocQuery(e.target.value)}
              placeholder="Lọc chuyên đề..."
              aria-label="Lọc danh sách chuyên đề"
              className="w-full pl-8 pr-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:bg-white"
            />
          </div>

          {/* Domain & topic tree */}
          <div className="mt-4 space-y-5">
            {filteredDomains.length === 0 ? (
              <p className="py-6 text-center text-xs text-slate-500">
                {sidebarFilter === 'bookmarked'
                  ? 'Bạn chưa lưu chuyên đề nào vào sổ tay.'
                  : 'Không tìm thấy chuyên đề phù hợp.'}
              </p>
            ) : (
              filteredDomains.map((domain) => (
                <div key={domain.id}>
                  <p className="px-2 text-xs font-semibold text-slate-500">
                    {domain.index}. {domain.shortTitle}
                  </p>
                  <ul className="mt-1.5 space-y-0.5">
                    {domain.topics.map((topic) => {
                      const isSelected = topic.id === activeTopic.id;
                      const topicMastered = masteredTopicIds.includes(topic.id);
                      const topicSaved = bookmarkedTopicIds.includes(topic.id);
                      return (
                        <li key={topic.id}>
                          <button
                            type="button"
                            onClick={() => handleTopicChange(topic.id)}
                            aria-current={isSelected ? 'page' : undefined}
                            className={`w-full text-left px-2.5 py-2 rounded-lg text-xs leading-snug transition-colors flex items-start justify-between gap-2 cursor-pointer ${
                              isSelected
                                ? 'bg-blue-50 text-[#1D4ED8] font-semibold'
                                : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                            }`}
                          >
                            <span className="flex items-start gap-2 min-w-0">
                              <span className="font-mono text-[11px] opacity-65 tabular-nums shrink-0 mt-0.5">
                                {topic.index}
                              </span>
                              <span className="break-words">{topic.title}</span>
                            </span>
                            <span className="flex items-center gap-1 shrink-0 mt-0.5">
                              {topicSaved && (
                                <Bookmark
                                  className="w-3 h-3 text-amber-600 fill-amber-600"
                                  aria-label="Đã lưu"
                                />
                              )}
                              {topicMastered && (
                                <Check
                                  className="w-3.5 h-3.5 text-emerald-700"
                                  aria-label="Đã ôn"
                                />
                              )}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))
            )}
          </div>

          {/* Mastery counter footer */}
          <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 tabular-nums">
            <span>Tiến độ đã ôn</span>
            <span className="font-mono font-medium text-slate-800">
              {masteredTopicIds.length}/{ALL_TOPICS.length}
            </span>
          </div>
        </aside>

        {/* Right Main Reading & Practice Canvas */}
        <main className="min-w-0 bg-white border border-slate-200 rounded-xl p-6 sm:p-10">
          {/* Header breadcrumb & actions */}
          <div className="pb-6 border-b border-slate-200">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                <span className={`font-medium ${activeDomain.accentTextClass}`}>
                  {activeDomain.index}. {activeDomain.title}
                </span>
                <span aria-hidden="true">/</span>
                <span className="font-mono tabular-nums">Chuyên đề {activeTopic.index}</span>
                <span aria-hidden="true">·</span>
                <span>{activeTopic.examTarget}</span>
                <span aria-hidden="true">·</span>
                <span>{activeTopic.weightNote}</span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onToggleBookmark(activeTopic.id)}
                  aria-pressed={isBookmarked}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isBookmarked
                      ? 'border-amber-300 bg-amber-50 text-amber-900'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Bookmark
                    className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-amber-600 text-amber-600' : ''}`}
                    aria-hidden="true"
                  />
                  <span>{isBookmarked ? 'Đã lưu sổ tay' : 'Lưu sổ tay'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleMastered(activeTopic.id)}
                  aria-pressed={isMastered}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isMastered
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isMastered ? 'Đã ôn xong' : 'Đánh dấu đã ôn'}</span>
                </button>
              </div>
            </div>

            <h1 className="mt-4 font-editorial text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight text-balance">
              {activeTopic.index}. {activeTopic.title}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed max-w-[70ch]">
              <MathText text={activeTopic.overview} />
            </p>

            {/* Quick In-Page Section Jump Links */}
            <nav
              aria-label="Mục trong chuyên đề"
              className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium"
            >
              {activeTopic.sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="text-slate-600 hover:text-[#1D4ED8] hover:underline transition-colors"
                >
                  {section.title}
                </a>
              ))}
              <a
                href="#worked-examples"
                className="text-[#1D4ED8] hover:underline transition-colors"
              >
                Bài tập ví dụ ({activeTopic.examples.length})
              </a>
            </nav>
          </div>

          {/* Knowledge Sections separated cleanly by whitespace & hairline dividers */}
          <div className="divide-y divide-slate-200">
            {activeTopic.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="py-8 scroll-mt-24 space-y-5"
              >
                <div>
                  <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-slate-900">
                    {section.title}
                  </h2>
                  <p className="mt-1.5 text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-[72ch]">
                    <MathText text={section.summary} />
                  </p>
                </div>

                {/* Key Theory Points */}
                {section.keyPoints && section.keyPoints.length > 0 && (
                  <ul className="space-y-3 max-w-[72ch]">
                    {section.keyPoints.map((point, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-[15px] leading-[1.75] text-slate-800"
                      >
                        <span className="font-mono text-xs text-slate-400 tabular-nums mt-1.5 shrink-0">
                          {String(index + 1).padStart(2, '0')}.
                        </span>
                        <span className="min-w-0">
                          <MathText text={point} />
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Structured Formula Blocks rendered with textbook KaTeX */}
                {section.formulas && section.formulas.length > 0 && (
                  <div className="pt-2 space-y-3">
                    <h3 className="font-sans text-xs font-semibold text-slate-500">
                      Công thức & Biểu thức cốt lõi
                    </h3>
                    <div className="grid grid-cols-1 gap-3">
                      {section.formulas.map((formula, idx) => (
                        <div
                          key={idx}
                          className="p-4 sm:p-5 rounded-lg bg-slate-50 border border-slate-200 math-formula-box"
                        >
                          <p className="text-xs font-medium text-slate-600">
                            <MathText text={formula.label} />
                          </p>
                          <div className="mt-2 text-slate-900 overflow-x-auto">
                            <MathText text={formula.expression} />
                          </div>
                          {formula.note && (
                            <p className="mt-2 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                              <span className="font-medium text-slate-700">Ghi chú: </span>
                              <MathText text={formula.note} />
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Comparison / Summary Table */}
                {section.table && (
                  <div className="pt-2">
                    {section.table.caption && (
                      <p className="text-xs font-semibold text-slate-500 mb-2.5">
                        {section.table.caption}
                      </p>
                    )}
                    <div className="border border-slate-200 rounded-lg overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse text-sm">
                          <thead>
                            <tr className="bg-slate-50 border-b border-slate-200">
                              {section.table.headers.map((header, i) => (
                                <th
                                  key={i}
                                  className="py-2.5 px-4 font-semibold text-slate-900 text-xs sm:text-sm"
                                >
                                  <MathText text={header} />
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 tabular-nums">
                            {section.table.rows.map((row, rIdx) => (
                              <tr key={rIdx} className="hover:bg-slate-50/50">
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={`py-3 px-4 align-top leading-relaxed ${
                                      cIdx === 0
                                        ? 'font-medium text-slate-900'
                                        : 'text-slate-700'
                                    }`}
                                  >
                                    <MathText text={cell} />
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* Specific Solving Tip Callout (Hairline border, NO thick border-l-4) */}
                {section.solveTip && (
                  <div className="p-4 rounded-lg bg-blue-50/60 border border-blue-200 flex items-start gap-3">
                    <Lightbulb
                      className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="text-sm text-slate-800 leading-relaxed">
                      <span className="font-semibold text-[#1E3A8A]">Mẹo giải nhanh dạng bài: </span>
                      <MathText text={section.solveTip} />
                    </div>
                  </div>
                )}

                {/* Exam Trap Note (Subtle all-around hairline border, NO thick left accent bar) */}
                {section.examTrap && (
                  <div className="p-4 rounded-lg bg-amber-50/60 border border-amber-200 flex items-start gap-3">
                    <AlertTriangle
                      className="w-4 h-4 text-amber-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="text-sm text-amber-950 leading-relaxed">
                      <span className="font-semibold">Lưu ý bẫy đề thi: </span>
                      <MathText text={section.examTrap} />
                    </div>
                  </div>
                )}
              </section>
            ))}

            {/* Inline Worked Examples Section */}
            <section id="worked-examples" className="pt-8 scroll-mt-24">
              <div className="mb-5">
                <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-slate-900">
                  Bài tập ví dụ minh họa & Lời giải chi tiết
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Thực hành chọn đáp án trực tiếp hoặc mở xem hướng dẫn giải từng bước chuẩn đề thi ĐGNL.
                </p>
              </div>

              <div className="space-y-5">
                {activeTopic.examples.map((example, index) => (
                  <WorkedExampleCard
                    key={example.id}
                    example={example}
                    indexLabel={`Ví dụ ${index + 1}`}
                    selectedOption={userAnswers[example.id]}
                    onSelectAnswer={onSelectAnswer}
                    onResetAnswer={onResetAnswer}
                  />
                ))}
              </div>
            </section>
          </div>

          {/* Sequential Prev / Next Topic Footer */}
          <div className="mt-10 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            {prevTopic ? (
              <button
                type="button"
                onClick={() => handleTopicChange(prevTopic.id)}
                className="inline-flex items-center gap-2 text-left px-3.5 py-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors max-w-[46%] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-[11px] text-slate-500">Chuyên đề trước</p>
                  <p className="text-xs sm:text-sm font-medium text-slate-900 truncate">
                    {prevTopic.index}. {prevTopic.title}
                  </p>
                </div>
              </button>
            ) : (
              <div />
            )}

            {nextTopic && (
              <button
                type="button"
                onClick={() => handleTopicChange(nextTopic.id)}
                className="inline-flex items-center gap-2 text-right px-3.5 py-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors max-w-[46%] ml-auto cursor-pointer"
              >
                <div className="min-w-0">
                  <p className="text-[11px] text-slate-500">Chuyên đề tiếp theo</p>
                  <p className="text-xs sm:text-sm font-medium text-slate-900 truncate">
                    {nextTopic.index}. {nextTopic.title}
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
              </button>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
