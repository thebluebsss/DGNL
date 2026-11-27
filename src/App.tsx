import { useEffect, useState } from 'react';
import { ExerciseBankPage } from './components/ExerciseBankPage';
import { KnowledgeLibrary } from './components/KnowledgeLibrary';
import { OverviewPage } from './components/OverviewPage';
import { QuickReferencePage } from './components/QuickReferencePage';
import { SearchModal } from './components/SearchModal';
import { TipsPlaybookPage } from './components/TipsPlaybookPage';
import { TopBar } from './components/TopBar';
import { ALL_TOPICS } from './data';
import { AppView } from './types/knowledge';

const STORAGE_KEYS = {
  mastered: 'dgnl_mastered_topics_v1',
  bookmarks: 'dgnl_bookmarked_topics_v1',
  answers: 'dgnl_example_answers_v1'
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('overview');
  const [activeTopicId, setActiveTopicId] = useState<string>(ALL_TOPICS[0].id);
  const [referenceQuery, setReferenceQuery] = useState<string>('');
  const [searchOpen, setSearchOpen] = useState<boolean>(false);

  const [masteredTopicIds, setMasteredTopicIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.mastered, [])
  );
  const [bookmarkedTopicIds, setBookmarkedTopicIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.bookmarks, [])
  );
  const [userAnswers, setUserAnswers] = useState<
    Record<string, 'A' | 'B' | 'C' | 'D'>
  >(() => readStorage<Record<string, 'A' | 'B' | 'C' | 'D'>>(STORAGE_KEYS.answers, {}));

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.mastered, JSON.stringify(masteredTopicIds));
    } catch {
      // ignore storage quota errors
    }
  }, [masteredTopicIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(bookmarkedTopicIds));
    } catch {
      // ignore storage quota errors
    }
  }, [bookmarkedTopicIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.answers, JSON.stringify(userAnswers));
    } catch {
      // ignore storage quota errors
    }
  }, [userAnswers]);

  // Global keyboard shortcut Ctrl+K / Cmd+K for instant lookup
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavigate = (view: AppView) => {
    setActiveView(view);
    if (view !== 'reference') {
      setReferenceQuery('');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenTopic = (topicId: string) => {
    setActiveTopicId(topicId);
    setActiveView('library');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenTopicExamples = (topicId: string) => {
    setActiveTopicId(topicId);
    setActiveView('library');
    setTimeout(() => {
      const el = document.getElementById('worked-examples');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 60);
  };

  const handleOpenReferenceWithQuery = (query: string) => {
    setReferenceQuery(query);
    setActiveView('reference');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleMastered = (topicId: string) => {
    setMasteredTopicIds((prev) =>
      prev.includes(topicId) ? prev.filter((id) => id !== topicId) : [...prev, topicId]
    );
  };

  const handleToggleBookmark = (topicId: string) => {
    setBookmarkedTopicIds((prev) =>
      prev.includes(topicId) ? prev.filter((id) => id !== topicId) : [...prev, topicId]
    );
  };

  const handleSelectAnswer = (exampleId: string, choice: 'A' | 'B' | 'C' | 'D') => {
    setUserAnswers((prev) => ({ ...prev, [exampleId]: choice }));
  };

  const handleResetAnswer = (exampleId: string) => {
    setUserAnswers((prev) => {
      const next = { ...prev };
      delete next[exampleId];
      return next;
    });
  };

  const handleResetAllAnswers = () => {
    setUserAnswers({});
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <TopBar
        activeView={activeView}
        onNavigate={handleNavigate}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <div className="flex-1 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {activeView === 'overview' && (
          <OverviewPage
            masteredTopicIds={masteredTopicIds}
            onOpenTopic={handleOpenTopic}
            onNavigate={handleNavigate}
          />
        )}

        {activeView === 'library' && (
          <KnowledgeLibrary
            activeTopicId={activeTopicId}
            onSelectTopic={setActiveTopicId}
            masteredTopicIds={masteredTopicIds}
            bookmarkedTopicIds={bookmarkedTopicIds}
            onToggleMastered={handleToggleMastered}
            onToggleBookmark={handleToggleBookmark}
            userAnswers={userAnswers}
            onSelectAnswer={handleSelectAnswer}
            onResetAnswer={handleResetAnswer}
          />
        )}

        {activeView === 'tips' && <TipsPlaybookPage onOpenTopic={handleOpenTopic} />}

        {activeView === 'reference' && (
          <QuickReferencePage
            initialQuery={referenceQuery}
            onOpenTopic={handleOpenTopic}
          />
        )}

        {activeView === 'exercises' && (
          <ExerciseBankPage
            userAnswers={userAnswers}
            onSelectAnswer={handleSelectAnswer}
            onResetAnswer={handleResetAnswer}
            onResetAllAnswers={handleResetAllAnswers}
            onOpenTopic={handleOpenTopic}
          />
        )}
      </div>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            Tri Thức ĐGNL · Tài liệu ôn tập tham khảo theo cấu trúc kỳ thi Đánh giá Năng lực (V-ACT 2026 & HSA).
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => handleNavigate('library')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Thư viện kiến thức
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('tips')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Mẹo giải dạng bài
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('reference')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Công thức nhanh
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('exercises')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Bài tập ví dụ
            </button>
          </div>
        </div>
      </footer>

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectTopic={handleOpenTopic}
        onSelectExample={handleOpenTopicExamples}
        onOpenReferenceWithQuery={handleOpenReferenceWithQuery}
        onOpenTips={() => handleNavigate('tips')}
      />
    </div>
  );
}
