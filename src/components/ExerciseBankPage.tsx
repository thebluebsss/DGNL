import { useMemo, useState } from 'react';
import { Eye, EyeOff, RotateCcw, Search } from 'lucide-react';
import { ALL_EXAMPLES, ALL_TOPICS, KNOWLEDGE_DOMAINS } from '../data';
import { DifficultyLevel, DomainId } from '../types/knowledge';
import { matchesQuery } from '../utils/vietnameseSearch';
import { WorkedExampleCard } from './WorkedExampleCard';

interface ExerciseBankPageProps {
  userAnswers: Record<string, 'A' | 'B' | 'C' | 'D'>;
  onSelectAnswer: (exampleId: string, choice: 'A' | 'B' | 'C' | 'D') => void;
  onResetAnswer: (exampleId: string) => void;
  onResetAllAnswers: () => void;
  onOpenTopic: (topicId: string) => void;
}

const DIFFICULTIES: ('all' | DifficultyLevel)[] = [
  'all',
  'Nhận biết',
  'Thông hiểu',
  'Vận dụng'
];

export function ExerciseBankPage({
  userAnswers,
  onSelectAnswer,
  onResetAnswer,
  onResetAllAnswers,
  onOpenTopic
}: ExerciseBankPageProps) {
  const [selectedDomain, setSelectedDomain] = useState<'all' | DomainId>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'all' | DifficultyLevel>('all');
  const [query, setQuery] = useState('');
  const [expandAllSolutions, setExpandAllSolutions] = useState<boolean | undefined>(undefined);

  const topicTitleMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const topic of ALL_TOPICS) {
      map[topic.id] = `${topic.index}. ${topic.title}`;
    }
    return map;
  }, []);

  const filteredExamples = useMemo(() => {
    return ALL_EXAMPLES.filter((ex) => {
      if (selectedDomain !== 'all' && ex.domainId !== selectedDomain) {
        return false;
      }
      if (selectedDifficulty !== 'all' && ex.difficulty !== selectedDifficulty) {
        return false;
      }
      if (query.trim()) {
        return matchesQuery(
          `${ex.code} ${ex.question} ${ex.context ?? ''} ${ex.keyTakeaway} ${topicTitleMap[ex.topicId] ?? ''}`,
          query
        );
      }
      return true;
    });
  }, [selectedDomain, selectedDifficulty, query, topicTitleMap]);

  const stats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    for (const ex of ALL_EXAMPLES) {
      const pick = userAnswers[ex.id];
      if (pick) {
        answered += 1;
        if (pick === ex.correctAnswer) {
          correct += 1;
        }
      }
    }
    return { answered, correct };
  }, [userAnswers]);

  return (
    <div className="py-8 sm:py-10 pb-20 space-y-8">
      {/* Header & Practice Progress */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-medium text-slate-500 tabular-nums">
            {ALL_EXAMPLES.length} câu hỏi minh họa chọn lọc · Đã làm {stats.answered}/{ALL_EXAMPLES.length} câu · Đúng {stats.correct} câu
          </p>
          <h1 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-slate-900 text-balance">
            Kho Bài tập Ví dụ & Lời giải chi tiết
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            Mỗi câu hỏi bám sát định dạng HSA và V-ACT, cho phép tự chọn đáp án kiểm tra ngay lập tức và đối chiếu lời giải từng bước kèm kinh nghiệm tránh bẫy.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() =>
              setExpandAllSolutions((prev) => (prev === true ? false : true))
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 hover:text-slate-900 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {expandAllSolutions ? (
              <>
                <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Thu gọn tất cả lời giải</span>
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Mở tất cả lời giải</span>
              </>
            )}
          </button>

          {stats.answered > 0 && (
            <button
              type="button"
              onClick={onResetAllAnswers}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 hover:text-slate-900 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Làm lại từ đầu</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter Controls */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Domain Segmented Filter */}
          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg"
            role="tablist"
            aria-label="Lọc bài tập theo lĩnh vực"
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
              Tất cả ({ALL_EXAMPLES.length})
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

          {/* Search input */}
          <div className="relative w-full lg:w-72">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm theo từ khóa, mã câu..."
              aria-label="Tìm bài tập ví dụ"
              className="w-full pl-9 pr-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:bg-white"
            />
          </div>
        </div>

        {/* Difficulty filter bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-slate-500 mr-1">Mức độ tư duy:</span>
            {DIFFICULTIES.map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setSelectedDifficulty(level)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  selectedDifficulty === level
                    ? 'bg-blue-50 text-[#1D4ED8]'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {level === 'all' ? 'Mọi mức độ' : level}
              </button>
            ))}
          </div>

          <p className="text-xs text-slate-500 tabular-nums">
            Hiển thị {filteredExamples.length} / {ALL_EXAMPLES.length} bài tập
          </p>
        </div>
      </div>

      {/* Examples List */}
      {filteredExamples.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
          <p className="text-sm font-medium text-slate-900">
            Không có bài tập ví dụ nào khớp với bộ lọc hiện tại.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedDomain('all');
              setSelectedDifficulty('all');
              setQuery('');
            }}
            className="mt-3 text-xs font-medium text-[#1D4ED8] hover:underline cursor-pointer"
          >
            Xóa toàn bộ bộ lọc
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {filteredExamples.map((example, idx) => (
            <WorkedExampleCard
              key={example.id}
              example={example}
              indexLabel={`Câu ${String(idx + 1).padStart(2, '0')}`}
              selectedOption={userAnswers[example.id]}
              onSelectAnswer={onSelectAnswer}
              onResetAnswer={onResetAnswer}
              forceExpandSolution={expandAllSolutions}
              onJumpToTopic={onOpenTopic}
              topicTitle={topicTitleMap[example.topicId]}
            />
          ))}
        </div>
      )}
    </div>
  );
}
