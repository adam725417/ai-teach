import { useState } from 'react';
import { SCENARIO_QUESTIONS } from '../data/courseData';

// ===== C. 單元1-2：規則式系統 vs 機器學習 =====
function Unit1_2({ onNext, onPrev, updateScore, scores }) {
  const [answers, setAnswers] = useState(scores.unit1_2?.answers || {});
  const [submitted, setSubmitted] = useState({});

  const handleAnswer = (qId, key) => {
    if (submitted[qId]) return;
    setAnswers(prev => ({ ...prev, [qId]: key }));
  };

  const handleSubmit = (qId) => {
    if (!answers[qId]) return;
    setSubmitted(prev => ({ ...prev, [qId]: true }));
    const correct = SCENARIO_QUESTIONS.filter(q => q.id === qId && answers[qId] === q.correct).length;
    updateScore('unit1_2', {
      answers,
      correct: SCENARIO_QUESTIONS.filter(q => submitted[q.id] || q.id === qId ? answers[q.id] === q.correct : false).length
    });
  };

  const handleRedo = (qId) => {
    setSubmitted(prev => { const n = { ...prev }; delete n[qId]; return n; });
    setAnswers(prev => { const n = { ...prev }; delete n[qId]; return n; });
  };

  const correctCount = SCENARIO_QUESTIONS.filter(q => submitted[q.id] && answers[q.id] === q.correct).length;
  const answeredCount = Object.keys(submitted).length;

  const keyLabels = { rule: '規則式系統', ml: '機器學習', mix: '混合方案' };
  const keyColors = { rule: 'var(--accent-orange)', ml: 'var(--accent-cyan)', mix: 'var(--success)' };

  return (
    <>
      <div className="page-header">
        <div className="page-unit-tag">單元 1-2</div>
        <h2 className="page-title">規則式系統 vs 機器學習</h2>
        <p className="page-subtitle">了解兩種方法的本質差異，選對工具解決對的問題</p>
      </div>

      {/* 對照卡片 */}
      <div className="compare-grid">
        <div className="compare-card compare-card-rule">
          <div className="compare-card-title">⚙️ 規則式系統</div>
          <div className="compare-item">
            <strong style={{ color: 'var(--text-primary)' }}>本質：</strong>由工程師明確撰寫所有判斷規則（if-then-else）
          </div>
          <div className="compare-item">
            <strong style={{ color: 'var(--text-primary)' }}>適用情境：</strong>規則明確、可完整描述、邊界清楚的問題
          </div>
          <div className="compare-item">
            <strong style={{ color: 'var(--text-primary)' }}>優點：</strong>可解釋性高、不需要大量資料、執行快
          </div>
          <div className="compare-item">
            <strong style={{ color: 'var(--text-primary)' }}>缺點：</strong>維護成本高、難以應付複雜或模糊的情境
          </div>
          <div style={{ marginTop: 10 }} className="info-block info-orange">
            <span style={{ fontSize: '0.78rem' }}>📌 工廠例子：欄位驗證、報工格式檢查、出貨文件核對</span>
          </div>
        </div>

        <div className="compare-card compare-card-ml">
          <div className="compare-card-title">🤖 機器學習</div>
          <div className="compare-item">
            <strong style={{ color: 'var(--text-primary)' }}>本質：</strong>從歷史資料中自動學習規律，建立預測模型
          </div>
          <div className="compare-item">
            <strong style={{ color: 'var(--text-primary)' }}>適用情境：</strong>規律難以人工定義、資料量足夠的問題
          </div>
          <div className="compare-item">
            <strong style={{ color: 'var(--text-primary)' }}>優點：</strong>可處理複雜模式、隨資料改善
          </div>
          <div className="compare-item">
            <strong style={{ color: 'var(--text-primary)' }}>缺點：</strong>需要資料與標記、模型可解釋性較低
          </div>
          <div style={{ marginTop: 10 }} className="info-block info-cyan">
            <span style={{ fontSize: '0.78rem' }}>📌 工廠例子：良率預測、設備異常預警、需求預測</span>
          </div>
        </div>
      </div>

      {/* 判斷關鍵：一句話指引 */}
      <div className="card card-warn" style={{ marginBottom: 24, textAlign: 'center' }}>
        <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--accent-orange)', marginBottom: 8 }}>
          🔑 判斷關鍵
        </div>
        <p style={{ color: 'var(--text-primary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
          問自己：<strong>「這個判斷邏輯，能不能用明確的 if-else 規則完整寫出來？」</strong>
          <br />
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
            能 → 規則式系統就夠了 ｜ 不能/很難 → 考慮機器學習
          </span>
        </p>
      </div>

      {/* 進度顯示 */}
      {answeredCount > 0 && (
        <div style={{
          display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px',
          background: 'var(--bg-card2)', borderRadius: 8, marginBottom: 16, fontSize: '0.85rem',
          color: 'var(--text-secondary)'
        }}>
          已作答 {answeredCount}/{SCENARIO_QUESTIONS.length} 題 ·
          <span style={{ color: 'var(--success)' }}>答對 {correctCount} 題</span>
        </div>
      )}

      {/* 情境判斷題 */}
      <div className="quiz-section">
        <div className="quiz-section-title">🏭 情境判斷：規則式 / ML / 混合？</div>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 16 }}>
          以下是製造業常見情境，請選擇最適合的方法類型。
        </p>

        {SCENARIO_QUESTIONS.map((q, idx) => {
          const isSubmitted = submitted[q.id];
          const selected = answers[q.id];
          const isCorrect = isSubmitted && selected === q.correct;

          return (
            <div key={q.id} style={{
              background: 'var(--bg-card)', border: '1px solid var(--border)',
              borderRadius: 10, padding: 18, marginBottom: 16
            }}>
              <div style={{ display: 'flex', gap: 10, marginBottom: 12, alignItems: 'flex-start' }}>
                <span style={{
                  background: 'var(--border)', borderRadius: 4, padding: '2px 8px',
                  fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)', flexShrink: 0
                }}>
                  情境 {idx + 1}
                </span>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>
                  {q.question}
                </p>
              </div>

              {/* 選項按鈕 */}
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 10 }}>
                {q.options.map(opt => {
                  let cls = 'btn btn-sm';
                  let style = {
                    border: `2px solid ${keyColors[opt.key]}`,
                    color: keyColors[opt.key],
                    background: 'transparent',
                    opacity: isSubmitted ? 0.7 : 1
                  };
                  if (isSubmitted) {
                    if (opt.key === q.correct) style = { ...style, background: 'var(--success-bg)', borderColor: 'var(--success)', color: 'var(--success)', opacity: 1 };
                    else if (opt.key === selected && selected !== q.correct) style = { ...style, background: 'var(--error-bg)', borderColor: 'var(--error)', color: 'var(--error)', opacity: 1 };
                  } else if (opt.key === selected) {
                    style = { ...style, background: `${keyColors[opt.key]}20` };
                  }
                  return (
                    <button
                      key={opt.key}
                      className={cls}
                      style={style}
                      onClick={() => handleAnswer(q.id, opt.key)}
                      disabled={isSubmitted}
                    >
                      {opt.text}
                    </button>
                  );
                })}
              </div>

              {/* 提交 */}
              {!isSubmitted && (
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => handleSubmit(q.id)}
                  disabled={!answers[q.id]}
                >
                  確認
                </button>
              )}

              {/* 回饋 */}
              {isSubmitted && (
                <div className={`quiz-feedback slide-in ${isCorrect ? 'feedback-correct' : 'feedback-wrong'}`}>
                  <div className="feedback-title">
                    {isCorrect
                      ? `✓ 正確！答案是「${keyLabels[q.correct]}」`
                      : `✗ 正確答案是「${keyLabels[q.correct]}」`}
                  </div>
                  <div>{q.reason}</div>
                  {!isCorrect && (
                    <div className="feedback-hint">
                      💡 提示：{q.hint}
                    </div>
                  )}
                  <div style={{ marginTop: 10 }}>
                    <button className="btn btn-ghost btn-sm" onClick={() => handleRedo(q.id)}>重新作答</button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}

export default Unit1_2;
