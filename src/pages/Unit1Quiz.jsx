import { useState } from 'react';
import { UNIT1_QUIZ } from '../data/courseData';

// ===== E. 單元1 小測驗 =====
function Unit1Quiz({ onNext, onPrev, updateScore, scores }) {
  const [answers, setAnswers] = useState(scores.unit1Quiz?.answers || {});
  const [submitted, setSubmitted] = useState(() => {
    const s = {};
    Object.keys(scores.unit1Quiz?.answers || {}).forEach(id => { s[id] = true; });
    return s;
  });
  const [quizDone, setQuizDone] = useState(false);

  const handleSelect = (qId, key) => {
    if (submitted[qId]) return;
    setAnswers(prev => ({ ...prev, [qId]: key }));
  };

  const handleSubmitOne = (qId) => {
    if (!answers[qId]) return;
    setSubmitted(prev => ({ ...prev, [qId]: true }));
  };

  const handleRedo = (qId) => {
    setSubmitted(prev => { const n = { ...prev }; delete n[qId]; return n; });
    setAnswers(prev => { const n = { ...prev }; delete n[qId]; return n; });
    setQuizDone(false);
  };

  const allSubmitted = UNIT1_QUIZ.every(q => submitted[q.id]);
  const correctCount = UNIT1_QUIZ.filter(q => submitted[q.id] && answers[q.id] === q.correct).length;

  const handleFinish = () => {
    setQuizDone(true);
    updateScore('unit1Quiz', {
      correct: correctCount,
      total: UNIT1_QUIZ.length,
      answers,
    });
  };

  const getScoreMessage = (score, total) => {
    const pct = score / total;
    if (pct === 1) return { msg: '滿分！概念掌握非常紮實 🎉', color: 'var(--success)' };
    if (pct >= 0.67) return { msg: '答得不錯，再複習一下錯題吧 👍', color: 'var(--accent-cyan)' };
    return { msg: '建議回頭複習單元 1-1 到 1-3 的內容', color: 'var(--accent-orange)' };
  };

  const scoreInfo = getScoreMessage(correctCount, UNIT1_QUIZ.length);

  return (
    <>
      <div className="page-header">
        <div className="page-unit-tag">單元1 測驗</div>
        <h2 className="page-title">單元 1 小測驗</h2>
        <p className="page-subtitle">確認你對 AI、規則式系統與 AI/ML/DL 關係的理解</p>
      </div>

      {/* 分數展示 */}
      {quizDone && (
        <div className="score-display slide-in" style={{ marginBottom: 24 }}>
          <div className="score-big">{correctCount} / {UNIT1_QUIZ.length}</div>
          <div className="score-label">單元 1 得分</div>
          <div className="score-bar-row" style={{ marginTop: 12, maxWidth: 300, margin: '12px auto 0' }}>
            <div className="score-bar-bg" style={{ flex: 1 }}>
              <div className="score-bar-fill" style={{ width: `${(correctCount / UNIT1_QUIZ.length) * 100}%` }} />
            </div>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', flexShrink: 0 }}>
              {Math.round((correctCount / UNIT1_QUIZ.length) * 100)}%
            </span>
          </div>
          <div style={{ marginTop: 10, color: scoreInfo.color, fontWeight: 600, fontSize: '0.95rem' }}>
            {scoreInfo.msg}
          </div>
          <div style={{ marginTop: 12 }}>
            <button className="btn btn-primary btn-sm" onClick={onNext} style={{ marginRight: 8 }}>
              進入單元 2 →
            </button>
          </div>
        </div>
      )}

      {/* 題目 */}
      <div className="quiz-section">
        <div className="quiz-section-title">📝 共 {UNIT1_QUIZ.length} 題（單選）</div>

        {UNIT1_QUIZ.map((q, idx) => {
          const isSubmitted = submitted[q.id];
          const selected = answers[q.id];
          const isCorrect = isSubmitted && selected === q.correct;

          return (
            <div key={q.id} style={{ marginBottom: 24 }}>
              <div style={{ marginBottom: 10 }}>
                <span style={{
                  background: 'var(--border)', padding: '2px 8px', borderRadius: 4,
                  fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)', marginRight: 8
                }}>
                  Q{idx + 1}
                </span>
                <span style={{ fontSize: '0.95rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>
                  {q.question}
                </span>
              </div>

              <div className="quiz-options">
                {q.options.map(opt => {
                  let cls = 'quiz-option';
                  if (isSubmitted) {
                    if (opt.key === q.correct) cls += ' correct';
                    else if (opt.key === selected) cls += ' wrong';
                  } else if (opt.key === selected) {
                    cls += ' selected';
                  }
                  return (
                    <button
                      key={opt.key}
                      className={cls}
                      onClick={() => handleSelect(q.id, opt.key)}
                      disabled={isSubmitted}
                    >
                      <span className="option-letter">{opt.key}</span>
                      <span>{opt.text}</span>
                    </button>
                  );
                })}
              </div>

              {!isSubmitted && (
                <div style={{ marginTop: 10, display: 'flex', gap: 8 }}>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => handleSubmitOne(q.id)}
                    disabled={!selected}
                  >
                    確認答案
                  </button>
                </div>
              )}

              {isSubmitted && (
                <div className={`quiz-feedback slide-in ${isCorrect ? 'feedback-correct' : 'feedback-wrong'}`}>
                  <div className="feedback-title">
                    {isCorrect ? '✓ 答對了！' : `✗ 正確答案是 ${q.correct}`}
                  </div>
                  <div>{q.explanation}</div>
                  <div style={{ marginTop: 10 }}>
                    <button className="btn btn-ghost btn-sm" onClick={() => handleRedo(q.id)}>重新作答</button>
                  </div>
                </div>
              )}

              {idx < UNIT1_QUIZ.length - 1 && (
                <div style={{ borderBottom: '1px solid var(--border)', marginTop: 20 }} />
              )}
            </div>
          );
        })}

        {/* 完成按鈕 */}
        {allSubmitted && !quizDone && (
          <div style={{ textAlign: 'center', marginTop: 16 }}>
            <button className="btn btn-orange btn-lg" onClick={handleFinish}>
              查看得分 →
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export default Unit1Quiz;
