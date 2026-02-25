import { useState, useEffect, useRef } from 'react';
import { CR_QUESTIONS } from '../data/courseData';

// ===== G. 單元2-2：分類 vs 回歸 =====
function Unit2_2({ onNext, onPrev, updateScore }) {
  const [gameState, setGameState] = useState('intro'); // intro | playing | done
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState([]); // [{ qId, selected, correct, time }]
  const [qStartTime, setQStartTime] = useState(null);
  const [totalTime, setTotalTime] = useState(0);
  const [showFeedback, setShowFeedback] = useState(null); // null | { isCorrect, reason }
  const [animClass, setAnimClass] = useState('');
  const timerRef = useRef(null);
  const gameStartTime = useRef(null);

  const startGame = () => {
    setGameState('playing');
    setCurrentIdx(0);
    setAnswers([]);
    setShowFeedback(null);
    setQStartTime(Date.now());
    gameStartTime.current = Date.now();
  };

  const handleAnswer = (answerType) => {
    if (showFeedback || gameState !== 'playing') return;
    const q = CR_QUESTIONS[currentIdx];
    const elapsed = Date.now() - qStartTime;
    const isCorrect = answerType === q.correct;

    const newAnswer = { qId: q.id, selected: answerType, correct: q.correct, isCorrect, time: elapsed };
    const newAnswers = [...answers, newAnswer];
    setAnswers(newAnswers);
    setShowFeedback({ isCorrect, reason: q.reason });
    setAnimClass(isCorrect ? 'flash-green' : '');

    // 延遲進入下一題
    setTimeout(() => {
      setShowFeedback(null);
      setAnimClass('');
      if (currentIdx + 1 >= CR_QUESTIONS.length) {
        const total = Date.now() - gameStartTime.current;
        setTotalTime(total);
        setGameState('done');
        const correctCount = newAnswers.filter(a => a.isCorrect).length;
        updateScore('unit2_2', { correct: correctCount, total: CR_QUESTIONS.length, time: total });
      } else {
        setCurrentIdx(prev => prev + 1);
        setQStartTime(Date.now());
      }
    }, 1800);
  };

  const resetGame = () => {
    setGameState('intro');
    setCurrentIdx(0);
    setAnswers([]);
    setShowFeedback(null);
    setTotalTime(0);
  };

  const correctCount = answers.filter(a => a.isCorrect).length;
  const wrongAnswers = answers.filter(a => !a.isCorrect);

  const answerLabels = {
    classification: '分類',
    regression: '回歸',
    unsure: '不確定',
  };

  const getScoreColor = (score, total) => {
    const pct = score / total;
    if (pct >= 0.875) return 'var(--success)';
    if (pct >= 0.625) return 'var(--accent-cyan)';
    return 'var(--accent-orange)';
  };

  return (
    <>
      <div className="page-header">
        <div className="page-unit-tag">單元 2-2</div>
        <h2 className="page-title">分類 vs 回歸</h2>
        <p className="page-subtitle">監督式學習最基礎的兩類問題，搞懂它才能選對演算法</p>
      </div>

      {/* 概念說明卡 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
        <div className="card" style={{
          borderColor: 'var(--accent-cyan-dim)',
          background: 'rgba(0,200,224,0.04)'
        }}>
          <div style={{ fontSize: '1.8rem', marginBottom: 8 }}>🏷️</div>
          <div style={{ fontWeight: 700, color: 'var(--accent-cyan)', marginBottom: 8, fontSize: '1rem' }}>
            分類（Classification）
          </div>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6, marginBottom: 10 }}>
            預測輸出為<strong style={{ color: 'var(--text-primary)' }}>類別</strong>（有限個）
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
            例：<br />
            • 工件 <span className="highlight-text">是/否</span> 返工<br />
            • 設備異常原因 <span className="highlight-text">A/B/C 類</span><br />
            • 產品是否 <span className="highlight-text">通過</span> 檢驗
          </div>
        </div>

        <div className="card" style={{
          borderColor: 'var(--accent-orange-dim)',
          background: 'rgba(255,107,53,0.04)'
        }}>
          <div style={{ fontSize: '1.8rem', marginBottom: 8 }}>📊</div>
          <div style={{ fontWeight: 700, color: 'var(--accent-orange)', marginBottom: 8, fontSize: '1rem' }}>
            回歸（Regression）
          </div>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6, marginBottom: 10 }}>
            預測輸出為<strong style={{ color: 'var(--text-primary)' }}>連續數值</strong>
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
            例：<br />
            • 明日耗電量 <span className="orange-text">X kWh</span><br />
            • 訂單延遲 <span className="orange-text">N 天</span><br />
            • 設備剩餘使用壽命 <span className="orange-text">H 小時</span>
          </div>
        </div>
      </div>

      {/* 快速判斷法 */}
      <div className="info-block info-cyan" style={{ marginBottom: 24 }}>
        <strong style={{ color: 'var(--accent-cyan)' }}>🔑 快速判斷法：</strong>
        問輸出是什麼 ——
        <strong style={{ color: 'var(--text-primary)' }}> 類別？→ 分類；數值？→ 回歸</strong>
        <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', display: 'block', marginTop: 4 }}>
          （注意：離散數字如「0/1」通常也算分類；天數如果有連續性語意則偏回歸）
        </span>
      </div>

      {/* 遊戲區 */}
      <div className="quiz-section">
        <div className="quiz-section-title">⚡ 快答遊戲：分類 or 回歸？</div>

        {/* 初始狀態 */}
        {gameState === 'intro' && (
          <div style={{ textAlign: 'center', padding: '24px 0' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 20 }}>
              共 {CR_QUESTIONS.length} 題製造業情境，根據問題選擇：分類 / 回歸 / 不確定
              <br />
              <span style={{ fontSize: '0.8rem' }}>每題作答後 1.8 秒自動進入下一題</span>
            </p>
            <button className="btn btn-primary btn-lg" onClick={startGame}>
              開始作答
            </button>
          </div>
        )}

        {/* 進行中 */}
        {gameState === 'playing' && (
          <div className={`cr-game ${animClass}`}>
            {/* 進度 */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <div className="score-bar-bg" style={{ flex: 1 }}>
                <div className="score-bar-fill" style={{ width: `${(currentIdx / CR_QUESTIONS.length) * 100}%`, background: 'linear-gradient(90deg, var(--accent-cyan), var(--accent-orange))' }} />
              </div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem', flexShrink: 0 }}>
                {currentIdx + 1} / {CR_QUESTIONS.length}
              </span>
            </div>

            <div className="cr-question-display">
              <div className="cr-progress-text">
                目前答對 {answers.filter(a => a.isCorrect).length} / {currentIdx} 題
              </div>
              <div className="cr-question-text slide-in">
                {CR_QUESTIONS[currentIdx].text}
              </div>

              {!showFeedback && (
                <div className="cr-buttons" style={{ marginTop: 20 }}>
                  <button className="cr-btn class-btn" onClick={() => handleAnswer('classification')}>
                    🏷️ 分類
                  </button>
                  <button className="cr-btn regress-btn" onClick={() => handleAnswer('regression')}>
                    📊 回歸
                  </button>
                  <button className="cr-btn unsure-btn" onClick={() => handleAnswer('unsure')}>
                    🤔 不確定
                  </button>
                </div>
              )}

              {showFeedback && (
                <div className={`cr-inline-feedback slide-in ${showFeedback.isCorrect ? 'feedback-correct' : 'feedback-wrong'}`} style={{ marginTop: 16, textAlign: 'left' }}>
                  <div className="feedback-title">
                    {showFeedback.isCorrect ? '✓ 正確！' : `✗ 正確答案是「${answerLabels[CR_QUESTIONS[currentIdx].correct]}」`}
                  </div>
                  <div style={{ fontSize: '0.88rem' }}>{showFeedback.reason}</div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 完成 */}
        {gameState === 'done' && (
          <div className="cr-result-panel slide-in">
            <div className="cr-score-row">
              <div>
                <div className="cr-score-big" style={{ color: getScoreColor(correctCount, CR_QUESTIONS.length) }}>
                  {correctCount} / {CR_QUESTIONS.length}
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                  答題正確率 {Math.round((correctCount / CR_QUESTIONS.length) * 100)}%
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="cr-time">⏱ {(totalTime / 1000).toFixed(1)} 秒</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 2 }}>
                  平均 {(totalTime / CR_QUESTIONS.length / 1000).toFixed(1)} 秒/題
                </div>
              </div>
            </div>

            <div style={{ margin: '12px 0' }}>
              <div className="score-bar-bg">
                <div className="score-bar-fill" style={{ width: `${(correctCount / CR_QUESTIONS.length) * 100}%` }} />
              </div>
            </div>

            {/* 錯題回顧 */}
            {wrongAnswers.length > 0 && (
              <div className="wrong-review">
                <div style={{ fontWeight: 700, color: 'var(--error)', marginBottom: 10, fontSize: '0.9rem' }}>
                  📋 錯題回顧（{wrongAnswers.length} 題）
                </div>
                {wrongAnswers.map(ans => {
                  const q = CR_QUESTIONS.find(q => q.id === ans.qId);
                  return (
                    <div key={ans.qId} className="wrong-item">
                      <div style={{ marginBottom: 4 }}>
                        <strong>{q.text}</strong>
                      </div>
                      <div style={{ fontSize: '0.82rem' }}>
                        你的答案：<span style={{ color: 'var(--error)' }}>{answerLabels[ans.selected] || '未選'}</span>
                        {' '}→ 正確答案：<span style={{ color: 'var(--success)' }}>{answerLabels[q.correct]}</span>
                      </div>
                      <div style={{ fontSize: '0.82rem', color: '#8ba8cc', marginTop: 4 }}>{q.reason}</div>
                    </div>
                  );
                })}
              </div>
            )}

            <div style={{ display: 'flex', gap: 10, marginTop: 16, flexWrap: 'wrap' }}>
              <button className="btn btn-ghost btn-sm" onClick={resetGame}>再玩一次</button>
              <button className="btn btn-primary btn-sm" onClick={onNext}>繼續 →</button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default Unit2_2;
