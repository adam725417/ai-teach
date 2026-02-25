import { useState, useEffect } from 'react';
import NavBar from './components/NavBar';
import ProgressSteps from './components/ProgressSteps';
import HomePage from './pages/HomePage';
import Unit1_1 from './pages/Unit1_1';
import Unit1_2 from './pages/Unit1_2';
import Unit1_3 from './pages/Unit1_3';
import Unit1Quiz from './pages/Unit1Quiz';
import Unit2_1 from './pages/Unit2_1';
import Unit2_2 from './pages/Unit2_2';
import Unit2_3 from './pages/Unit2_3';
import Unit2Challenge from './pages/Unit2Challenge';
import SummaryPage from './pages/SummaryPage';

// ===== 頁面定義 =====
const PAGES = [
  { id: 0, label: '開場', unit: '開場' },
  { id: 1, label: '1-1 AI定義', unit: '單元1' },
  { id: 2, label: '1-2 規則vs ML', unit: '單元1' },
  { id: 3, label: '1-3 關係圖', unit: '單元1' },
  { id: 4, label: '單元1測驗', unit: '單元1' },
  { id: 5, label: '2-1 ML流程', unit: '單元2' },
  { id: 6, label: '2-2 分類/回歸', unit: '單元2' },
  { id: 7, label: '2-3 深度學習', unit: '單元2' },
  { id: 8, label: '2挑戰', unit: '單元2' },
  { id: 9, label: '總結評量', unit: '總結' },
];

// ===== 初始分數狀態 =====
const initialScores = {
  warmup: null,
  unit1_1: { completed: false },
  unit1_2: { correct: 0, total: 5, answers: {} },
  unit1_3: { completed: false },
  unit1Quiz: { correct: 0, total: 3, answers: {} },
  unit2_1: { completed: false },
  unit2_2: { correct: 0, total: 8, time: 0 },
  unit2_3: { correct: 0, total: 4, answers: {} },
  unit2Challenge: { submitted: false, selections: [] },
  summary: { correct: 0, total: 5, answers: {} },
};

// ===== localStorage key =====
const STORAGE_KEY = 'ai_teach_progress_v1';

function loadProgress() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        currentPage: parsed.currentPage ?? 0,
        scores: { ...initialScores, ...parsed.scores },
      };
    }
  } catch (e) { /* ignore */ }
  return { currentPage: 0, scores: { ...initialScores } };
}

function App() {
  const saved = loadProgress();
  const [currentPage, setCurrentPage] = useState(saved.currentPage);
  const [scores, setScores] = useState(saved.scores);

  // 自動儲存進度
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ currentPage, scores }));
    } catch (e) { /* ignore */ }
  }, [currentPage, scores]);

  // 更新特定單元分數
  const updateScore = (unit, data) => {
    setScores(prev => ({ ...prev, [unit]: { ...prev[unit], ...data } }));
  };

  const goNext = () => setCurrentPage(p => Math.min(p + 1, PAGES.length - 1));
  const goPrev = () => setCurrentPage(p => Math.max(p - 1, 0));
  const goTo = (page) => setCurrentPage(page);

  const resetProgress = () => {
    if (window.confirm('確定要重置所有進度嗎？')) {
      localStorage.removeItem(STORAGE_KEY);
      setCurrentPage(0);
      setScores({ ...initialScores });
    }
  };

  // 計算總進度百分比
  const progressPct = Math.round((currentPage / (PAGES.length - 1)) * 100);

  // 決定哪些步驟已完成
  const isDone = (idx) => idx < currentPage;

  // 頁面元件映射
  const pageProps = { onNext: goNext, onPrev: goPrev, scores, updateScore };

  const renderPage = () => {
    switch (currentPage) {
      case 0: return <HomePage {...pageProps} />;
      case 1: return <Unit1_1 {...pageProps} />;
      case 2: return <Unit1_2 {...pageProps} />;
      case 3: return <Unit1_3 {...pageProps} />;
      case 4: return <Unit1Quiz {...pageProps} />;
      case 5: return <Unit2_1 {...pageProps} />;
      case 6: return <Unit2_2 {...pageProps} />;
      case 7: return <Unit2_3 {...pageProps} />;
      case 8: return <Unit2Challenge {...pageProps} />;
      case 9: return <SummaryPage {...pageProps} scores={scores} />;
      default: return <HomePage {...pageProps} />;
    }
  };

  return (
    <div className="app-wrapper">
      {/* 頂部導航 */}
      <NavBar
        currentUnit={PAGES[currentPage].unit}
        onReset={resetProgress}
        progressPct={progressPct}
      />

      {/* 步驟進度列 */}
      <ProgressSteps
        steps={PAGES}
        current={currentPage}
        isDone={isDone}
        onStepClick={goTo}
      />

      {/* 頁面主內容 */}
      <main className="page-content">
        {renderPage()}
      </main>

      {/* 底部導航 */}
      <nav className="page-nav">
        <button
          className="btn btn-ghost"
          onClick={goPrev}
          disabled={currentPage === 0}
        >
          ← 上一頁
        </button>
        <span className="page-nav-center">
          {currentPage + 1} / {PAGES.length}
        </span>
        <button
          className="btn btn-primary"
          onClick={goNext}
          disabled={currentPage === PAGES.length - 1}
        >
          下一頁 →
        </button>
      </nav>
    </div>
  );
}

export default App;
