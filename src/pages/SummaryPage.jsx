import { useState } from 'react';
import { SUMMARY_QUIZ } from '../data/courseData';

// ===== J. 總結與形成性評量 =====
function SummaryPage({ scores }) {
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState({});
  const [finalDone, setFinalDone] = useState(false);
  const [finalScore, setFinalScore] = useState(0);

  const handleSelect = (qId, key) => {
    if (quizSubmitted[qId]) return;
    setQuizAnswers(prev => ({ ...prev, [qId]: key }));
  };

  const handleSubmitOne = (qId) => {
    if (!quizAnswers[qId]) return;
    const newSubmitted = { ...quizSubmitted, [qId]: true };
    setQuizSubmitted(newSubmitted);
    if (SUMMARY_QUIZ.every(q => newSubmitted[q.id])) {
      const correct = SUMMARY_QUIZ.filter(q => quizAnswers[q.id] === q.correct).length;
      setFinalScore(correct);
      setFinalDone(true);
    }
  };

  const handleRedoOne = (qId) => {
    setQuizSubmitted(prev => { const n = { ...prev }; delete n[qId]; return n; });
    setQuizAnswers(prev => { const n = { ...prev }; delete n[qId]; return n; });
    setFinalDone(false);
  };

  const handleRedoAll = () => {
    setQuizAnswers({});
    setQuizSubmitted({});
    setFinalDone(false);
    setFinalScore(0);
  };

  // 計算整體分數
  const unit1Score = scores.unit1Quiz?.correct ?? 0;
  const unit1Total = scores.unit1Quiz?.total ?? 3;
  const unit2Score = scores.unit2_2?.correct ?? 0;
  const unit2Total = scores.unit2_2?.total ?? 8;

  const getFinalMessage = (score, total) => {
    const pct = score / total;
    if (pct === 1) return { msg: '完美！你對 AI/ML/DL 的基礎概念已非常紮實！', icon: '🏆' };
    if (pct >= 0.8) return { msg: '非常好！幾個小地方再複習一下就完美了', icon: '🌟' };
    if (pct >= 0.6) return { msg: '基礎已打好，建議回顧錯誤的題目', icon: '👍' };
    return { msg: '建議重新瀏覽一次課程內容，再來挑戰', icon: '📖' };
  };

  const finalMsg = getFinalMessage(finalScore, SUMMARY_QUIZ.length);

  return (
    <>
      <div className="page-header">
        <div className="page-unit-tag">總結</div>
        <h2 className="page-title">課程總結與形成性評量</h2>
        <p className="page-subtitle">回顧核心觀念，完成最終快問快答</p>
      </div>

      {/* 重點回顧卡 */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontWeight: 700, color: 'var(--accent-cyan)', marginBottom: 14 }}>
          📌 三大核心觀念複習
        </div>
        <div className="summary-cards">
          <div className="summary-card">
            <span className="summary-card-icon">🔵</span>
            <div className="summary-card-title">AI / ML / DL 的關係</div>
            <div className="summary-card-body">
              <strong style={{ color: 'var(--accent-orange)' }}>AI</strong> 是最大範疇（讓機器執行智慧任務）<br />
              <strong style={{ color: 'var(--accent-cyan)' }}>ML</strong> 是 AI 的子集（從資料學習規律）<br />
              <strong style={{ color: '#c084fc' }}>DL</strong> 是 ML 的子集（多層神經網路）<br /><br />
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                不是所有 AI 都是 ML，不是所有 ML 都是 DL
              </span>
            </div>
          </div>

          <div className="summary-card">
            <span className="summary-card-icon">⚡</span>
            <div className="summary-card-title">規則式 vs 資料學習</div>
            <div className="summary-card-body">
              <strong style={{ color: 'var(--accent-orange)' }}>規則式：</strong>人工撰寫明確邏輯<br />
              → 適合：欄位驗證、格式檢查、固定計算<br /><br />
              <strong style={{ color: 'var(--accent-cyan)' }}>ML：</strong>從資料中自動學習<br />
              → 適合：預測、分類、複雜模式辨識<br /><br />
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                判斷關鍵：規則能否明確寫出？
              </span>
            </div>
          </div>

          <div className="summary-card">
            <span className="summary-card-icon">🎯</span>
            <div className="summary-card-title">分類 / 回歸 / DL 適用情境</div>
            <div className="summary-card-body">
              <strong style={{ color: 'var(--accent-cyan)' }}>分類：</strong>輸出是類別（是/否、A/B/C）<br />
              <strong style={{ color: 'var(--accent-orange)' }}>回歸：</strong>輸出是數值（電量、天數）<br />
              <strong style={{ color: '#c084fc' }}>DL：</strong>非結構化資料（影像、語音）<br /><br />
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                結構化表格→ML 通常就夠；影像/語音→考慮 DL
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 本次課程得分小結 */}
      <div className="card" style={{ marginBottom: 28 }}>
        <div style={{ fontWeight: 700, color: 'var(--accent-cyan)', marginBottom: 14 }}>
          📊 本次課程作答紀錄
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 10 }}>
          {[
            { label: '單元1 測驗', score: unit1Score, total: unit1Total, color: 'var(--accent-cyan)' },
            { label: '分類/回歸遊戲', score: unit2Score, total: unit2Total, color: 'var(--accent-orange)' },
            { label: '工廠挑戰', score: scores.unit2Challenge?.submitted ? '已完成' : '未作答', total: null, color: 'var(--success)' },
          ].map(item => (
            <div key={item.label} style={{
              background: 'var(--bg-card2)', borderRadius: 8, padding: '12px 14px',
              border: '1px solid var(--border-light)', textAlign: 'center'
            }}>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 6 }}>{item.label}</div>
              <div style={{ fontSize: '1.4rem', fontWeight: 700, color: item.color }}>
                {item.total !== null ? `${item.score}/${item.total}` : item.score}
              </div>
              {item.total !== null && (
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 4 }}>
                  {Math.round((item.score / item.total) * 100)}%
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 最終評量結果 */}
      {finalDone && (
        <div className="final-score-card slide-in">
          <div style={{ fontSize: '2.5rem', marginBottom: 8 }}>{finalMsg.icon}</div>
          <div className="final-score-num">{finalScore} / {SUMMARY_QUIZ.length}</div>
          <div className="final-score-label">快問快答得分</div>
          <div className="final-score-message" style={{ color: finalScore / SUMMARY_QUIZ.length >= 0.8 ? 'var(--success)' : 'var(--accent-cyan)' }}>
            {finalMsg.msg}
          </div>
          <div style={{ marginTop: 20 }}>
            <div className="score-bar-bg" style={{ maxWidth: 300, margin: '0 auto' }}>
              <div className="score-bar-fill" style={{ width: `${(finalScore / SUMMARY_QUIZ.length) * 100}%` }} />
            </div>
          </div>
        </div>
      )}

      {/* 快問快答題目 */}
      <div className="quiz-section">
        <div className="quiz-section-title">⚡ 最終快問快答（{SUMMARY_QUIZ.length} 題）</div>

        {SUMMARY_QUIZ.map((q, idx) => {
          const isSubmitted = quizSubmitted[q.id];
          const selected = quizAnswers[q.id];

          if (q.type === 'truefalse') {
            const isCorrect = isSubmitted && selected === q.correct;
            return (
              <div key={q.id} style={{ marginBottom: 22 }}>
                <div style={{ display: 'flex', gap: 8, marginBottom: 10, alignItems: 'flex-start' }}>
                  <span style={{
                    background: 'rgba(255,193,7,0.2)', color: 'var(--warn)',
                    padding: '2px 8px', borderRadius: 4, fontSize: '0.72rem', fontWeight: 700, flexShrink: 0, marginTop: 2
                  }}>
                    是非 Q{idx + 1}
                  </span>
                  <p style={{ fontSize: '0.93rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>
                    {q.question}
                  </p>
                </div>
                <div style={{ display: 'flex', gap: 10, marginBottom: 10 }}>
                  {[{ key: 'true', text: '✓ 正確' }, { key: 'false', text: '✗ 錯誤' }].map(opt => {
                    let style = {
                      padding: '10px 22px', borderRadius: 8, fontSize: '0.92rem', fontWeight: 700,
                      cursor: isSubmitted ? 'default' : 'pointer', border: '2px solid',
                      transition: 'all 0.2s', background: 'transparent',
                      borderColor: opt.key === 'true' ? 'var(--success)' : 'var(--error)',
                      color: opt.key === 'true' ? 'var(--success)' : 'var(--error)',
                    };
                    if (selected === opt.key && !isSubmitted) {
                      style.background = opt.key === 'true' ? 'var(--success-bg)' : 'var(--error-bg)';
                    }
                    if (isSubmitted && opt.key === q.correct) {
                      style.background = 'var(--success-bg)'; style.borderColor = 'var(--success)'; style.color = 'var(--success)';
                    }
                    if (isSubmitted && opt.key === selected && selected !== q.correct) {
                      style.background = 'var(--error-bg)'; style.borderColor = 'var(--error)'; style.color = 'var(--error)';
                    }
                    return (
                      <button key={opt.key} style={style} onClick={() => handleSelect(q.id, opt.key)} disabled={isSubmitted}>
                        {opt.text}
                      </button>
                    );
                  })}
                </div>
                {!isSubmitted && (
                  <button className="btn btn-primary btn-sm" onClick={() => handleSubmitOne(q.id)} disabled={!selected}>
                    確認
                  </button>
                )}
                {isSubmitted && (
                  <div className={`quiz-feedback slide-in ${isCorrect ? 'feedback-correct' : 'feedback-wrong'}`}>
                    <div className="feedback-title">
                      {isCorrect ? '✓ 正確！' : `✗ 正確答案是「${q.correct === 'true' ? '正確' : '錯誤'}」`}
                    </div>
                    <div>{q.explanation}</div>
                    <div style={{ marginTop: 8 }}>
                      <button className="btn btn-ghost btn-sm" onClick={() => handleRedoOne(q.id)}>重新作答</button>
                    </div>
                  </div>
                )}
                {idx < SUMMARY_QUIZ.length - 1 && <div style={{ borderBottom: '1px solid var(--border)', marginTop: 16 }} />}
              </div>
            );
          }

          // 單選題
          const isCorrect = isSubmitted && selected === q.correct;
          return (
            <div key={q.id} style={{ marginBottom: 22 }}>
              <div style={{ display: 'flex', gap: 8, marginBottom: 10, alignItems: 'flex-start' }}>
                <span style={{
                  background: 'rgba(0,200,224,0.15)', color: 'var(--accent-cyan)',
                  padding: '2px 8px', borderRadius: 4, fontSize: '0.72rem', fontWeight: 700, flexShrink: 0, marginTop: 2
                }}>
                  單選 Q{idx + 1}
                </span>
                <p style={{ fontSize: '0.93rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>{q.question}</p>
              </div>
              <div className="quiz-options">
                {q.options.map(opt => {
                  let cls = 'quiz-option';
                  if (isSubmitted) {
                    if (opt.key === q.correct) cls += ' correct';
                    else if (opt.key === selected) cls += ' wrong';
                  } else if (opt.key === selected) cls += ' selected';
                  return (
                    <button key={opt.key} className={cls} onClick={() => handleSelect(q.id, opt.key)} disabled={isSubmitted}>
                      <span className="option-letter">{opt.key}</span>
                      <span>{opt.text}</span>
                    </button>
                  );
                })}
              </div>
              {!isSubmitted && (
                <div style={{ marginTop: 10 }}>
                  <button className="btn btn-primary btn-sm" onClick={() => handleSubmitOne(q.id)} disabled={!selected}>確認答案</button>
                </div>
              )}
              {isSubmitted && (
                <div className={`quiz-feedback slide-in ${isCorrect ? 'feedback-correct' : 'feedback-wrong'}`}>
                  <div className="feedback-title">{isCorrect ? '✓ 答對了！' : `✗ 正確答案是 ${q.correct}`}</div>
                  <div>{q.explanation}</div>
                  <div style={{ marginTop: 8 }}>
                    <button className="btn btn-ghost btn-sm" onClick={() => handleRedoOne(q.id)}>重新作答</button>
                  </div>
                </div>
              )}
              {idx < SUMMARY_QUIZ.length - 1 && <div style={{ borderBottom: '1px solid var(--border)', marginTop: 16 }} />}
            </div>
          );
        })}

        {/* 全部完成提示 */}
        {finalDone && (
          <div style={{ textAlign: 'center', marginTop: 16 }}>
            <button className="btn btn-ghost btn-sm" onClick={handleRedoAll}>重做快問快答</button>
          </div>
        )}
      </div>

      {/* 下一步預告 */}
      <div className="preview-section">
        <div className="preview-title">🔭 下一階段預告（課程 2）</div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginBottom: 16 }}>
          本課程打好了 AI/ML/DL 基礎。下一步，我們將進入「生成式 AI」的世界：
        </p>
        <div className="preview-items">
          {[
            '生成式 AI（Generative AI）',
            '大型語言模型（LLM）',
            '提示工程（Prompt Engineering）',
            'RAG 檢索增強生成',
            'AI Agent 自動化工作流',
          ].map(item => (
            <span key={item} className="preview-item">{item}</span>
          ))}
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.78rem', marginTop: 12 }}>
          ※ 以上為下一課程內容預告，本課程不包含生成式 AI 教學
        </p>
      </div>
    </>
  );
}

export default SummaryPage;
