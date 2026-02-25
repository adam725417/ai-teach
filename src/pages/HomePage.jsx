import { useState } from 'react';
import { WARMUP_QUESTION } from '../data/courseData';

// ===== A. 開場首頁 =====
function HomePage({ onNext, scores, updateScore }) {
  const [warmupAnswer, setWarmupAnswer] = useState(scores.warmup);
  const [submitted, setSubmitted] = useState(scores.warmup !== null);

  const handleAnswer = (key) => {
    if (submitted) return;
    setWarmupAnswer(key);
  };

  const handleSubmit = () => {
    if (!warmupAnswer) return;
    setSubmitted(true);
    updateScore('warmup', warmupAnswer);
  };

  const handleRedo = () => {
    setWarmupAnswer(null);
    setSubmitted(false);
    updateScore('warmup', null);
  };

  const q = WARMUP_QUESTION;

  return (
    <>
      {/* Hero 區 */}
      <div className="home-hero">
        <h1 className="home-title">從 AI 到生成式 AI 的起手式</h1>
        <div className="home-subtitle">AI・機器學習・深度學習</div>
        <p className="home-desc">
          你每天聽到 AI，但你真的了解它嗎？本課程從工程師視角出發，帶你釐清 AI、ML、DL 的本質差異，
          並透過製造業實例，建立紮實的基礎概念。
        </p>
        <button className="btn btn-primary btn-lg" onClick={onNext}>
          開始學習 →
        </button>
      </div>

      {/* 課程目標 */}
      <div style={{ marginBottom: 32 }}>
        <div className="quiz-section-title" style={{ marginBottom: 14 }}>
          📌 課程學習目標
        </div>
        <div className="objectives-grid">
          {[
            '釐清 AI、機器學習（ML）與深度學習（DL）三者的定義與關係',
            '區分「規則式系統」與「機器學習」的適用情境',
            '理解機器學習的完整流程，從資料到部署',
            '辨別「分類」與「回歸」問題，並能對應工廠情境',
            '了解深度學習興起的背景與主要應用領域',
            '培養 AI 導入的工程思維：問題定義、資料盤點、方法選擇',
          ].map((obj, i) => (
            <div key={i} className="objective-item">
              <div className="obj-num">{i + 1}</div>
              <span>{obj}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 課程大綱 */}
      <div className="card card-highlight" style={{ marginBottom: 24 }}>
        <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-cyan)', marginBottom: 12 }}>
          📋 課程結構（共 2 單元 · 10 個單元頁面）
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--accent-orange)', fontWeight: 700, marginBottom: 8 }}>
              單元 1：AI 是什麼？從規則到學習
            </div>
            {['1-1 AI 的定義與應用範疇', '1-2 規則式系統 vs 機器學習', '1-3 AI / ML / DL 關係圖'].map(t => (
              <div key={t} style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: 4, paddingLeft: 10, borderLeft: '2px solid var(--border)' }}>
                {t}
              </div>
            ))}
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--accent-cyan)', fontWeight: 700, marginBottom: 8 }}>
              單元 2：從機器學習到深度學習
            </div>
            {['2-1 機器學習完整流程', '2-2 分類 vs 回歸', '2-3 深度學習為何興起'].map(t => (
              <div key={t} style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: 4, paddingLeft: 10, borderLeft: '2px solid var(--border)' }}>
                {t}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 暖身題 */}
      <div className="quiz-section">
        <div className="quiz-section-title">🔥 暖身：先說說你的直覺</div>
        <p className="quiz-question">{q.question}</p>
        <div className="quiz-options">
          {q.options.map((opt) => {
            let cls = 'quiz-option';
            if (submitted) {
              if (opt.key === q.best) cls += ' correct';
              else if (opt.key === warmupAnswer && warmupAnswer !== q.best) cls += ' wrong';
            } else if (opt.key === warmupAnswer) {
              cls += ' selected';
            }
            return (
              <button
                key={opt.key}
                className={cls}
                onClick={() => handleAnswer(opt.key)}
                disabled={submitted}
              >
                <span className="option-letter">{opt.key}</span>
                <span>{opt.text}</span>
              </button>
            );
          })}
        </div>

        {!submitted && (
          <div style={{ marginTop: 14, display: 'flex', justifyContent: 'flex-end' }}>
            <button className="btn btn-primary btn-sm" onClick={handleSubmit} disabled={!warmupAnswer}>
              看看大家怎麼說
            </button>
          </div>
        )}

        {submitted && warmupAnswer && (
          <div className={`quiz-feedback slide-in ${warmupAnswer === q.best ? 'feedback-correct' : 'feedback-wrong'}`}>
            <div className="feedback-title">
              {warmupAnswer === q.best ? '✓ 完全正確！' : `你選了 ${warmupAnswer}，來看看各選項的說明：`}
            </div>
            <div style={{ marginTop: 8 }}>{q.feedback[warmupAnswer]}</div>
            {warmupAnswer !== q.best && (
              <div style={{ marginTop: 10, padding: '8px 12px', background: 'var(--success-bg)', borderRadius: 6, borderLeft: '3px solid var(--success)', color: 'var(--success)', fontSize: '0.85rem' }}>
                <strong>最精確的答案是 C：</strong>從資料中學習規律的模型。{q.feedback['C']}
              </div>
            )}
            <div style={{ marginTop: 10 }}>
              <button className="btn btn-ghost btn-sm" onClick={handleRedo}>重新作答</button>
              <button className="btn btn-primary btn-sm" style={{ marginLeft: 8 }} onClick={onNext}>進入單元 1 →</button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default HomePage;
