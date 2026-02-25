import { useState } from 'react';
import { FACTORY_CHALLENGE } from '../data/courseData';

// ===== I. 單元2 小挑戰：工廠情境複選 =====
function Unit2Challenge({ onNext, onPrev, updateScore }) {
  const [selections, setSelections] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const toggleOption = (id) => {
    if (submitted) return;
    setSelections(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleSubmit = () => {
    if (selections.length === 0) return;
    setSubmitted(true);
    updateScore('unit2Challenge', { submitted: true, selections });
  };

  const handleRedo = () => {
    setSelections([]);
    setSubmitted(false);
  };

  const challenge = FACTORY_CHALLENGE;

  // 計算答題情況
  const selectedCorrect = selections.filter(id => challenge.correctIds.includes(id));
  const selectedWrong = selections.filter(id => !challenge.correctIds.includes(id));
  const missedCorrect = challenge.correctIds.filter(id => !selections.includes(id));

  return (
    <>
      <div className="page-header">
        <div className="page-unit-tag">單元2 挑戰</div>
        <h2 className="page-title">工廠情境小挑戰</h2>
        <p className="page-subtitle">真實工廠導入 AI 情境——你的工程師直覺夠準嗎？</p>
      </div>

      {/* 情境描述 */}
      <div className="card card-highlight" style={{ marginBottom: 24 }}>
        <div style={{ fontWeight: 700, color: 'var(--accent-cyan)', marginBottom: 12, fontSize: '0.95rem' }}>
          🏭 情境設定
        </div>
        <div style={{
          fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--text-secondary)',
          lineHeight: 1.8, whiteSpace: 'pre-line', padding: '12px 16px',
          background: '#eef3f8', borderRadius: 8, border: '1px solid var(--border)'
        }}>
          {challenge.scenario}
        </div>
      </div>

      {/* 複選題 */}
      <div className="quiz-section">
        <div className="quiz-section-title">🤔 {challenge.question}</div>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 16 }}>
          可多選，選擇你認為合理的行動（沒有「只有一個答案」）。
        </p>

        {challenge.options.map(opt => {
          const isChecked = selections.includes(opt.id);
          const isSubmittedCorrect = submitted && opt.isCorrect;
          const isSubmittedWrong = submitted && !opt.isCorrect && isChecked;
          const isMissed = submitted && opt.isCorrect && !isChecked;

          let cls = 'multi-select-option';
          if (isSubmittedCorrect && isChecked) cls += ' correct-sel';
          else if (isSubmittedWrong) cls += ' wrong-sel';
          else if (isChecked && !submitted) cls += ' checked';

          return (
            <div key={opt.id}>
              <div
                className={cls}
                onClick={() => toggleOption(opt.id)}
                style={{ cursor: submitted ? 'default' : 'pointer' }}
              >
                <div className="checkbox-box">
                  {isChecked && '✓'}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>
                    {opt.text}
                    {isMissed && (
                      <span style={{ marginLeft: 8, fontSize: '0.75rem', color: 'var(--warn)', background: 'var(--warn-bg)', padding: '2px 6px', borderRadius: 3 }}>
                        ← 這個也應選
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* 每個選項的說明（提交後才顯示） */}
              {submitted && (
                <div className={`quiz-feedback slide-in ${opt.isCorrect ? (isChecked ? 'feedback-correct' : '') : 'feedback-wrong'}`}
                  style={{
                    marginTop: -8, marginBottom: 10, borderRadius: '0 0 8px 8px',
                    background: opt.isCorrect
                      ? (isChecked ? 'var(--success-bg)' : 'rgba(0,200,150,0.04)')
                      : (isChecked ? 'var(--error-bg)' : 'transparent'),
                    border: opt.isCorrect
                      ? (isChecked ? '1px solid var(--success)' : 'none')
                      : (isChecked ? '1px solid var(--error)' : 'none'),
                    display: (isChecked || opt.isCorrect) ? 'block' : 'none',
                    padding: 12
                  }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    {opt.isCorrect ? '✓ ' : '✗ '}{opt.feedback}
                  </span>
                </div>
              )}
            </div>
          );
        })}

        {/* 提交按鈕 */}
        {!submitted && (
          <div style={{ display: 'flex', gap: 10, marginTop: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
              已選 {selections.length} 項
            </span>
            <button
              className="btn btn-orange btn-lg"
              onClick={handleSubmit}
              disabled={selections.length === 0}
            >
              提交答案
            </button>
          </div>
        )}

        {/* 作答摘要 */}
        {submitted && (
          <div className="slide-in" style={{ marginTop: 20 }}>
            {/* 得分摘要 */}
            <div style={{
              background: '#f7f9fc', borderRadius: 10, padding: 16,
              border: '1px solid var(--border-light)', marginBottom: 16
            }}>
              <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 12 }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--success)' }}>{selectedCorrect.length}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>正確選項</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--error)' }}>{selectedWrong.length}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>錯誤選項</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--warn)' }}>{missedCorrect.length}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>漏選正確項</div>
                </div>
              </div>
            </div>

            {/* 解析說明 */}
            <div style={{
              background: 'rgba(0,200,224,0.05)', borderRadius: 10, padding: 16,
              border: '1px solid var(--accent-cyan-dim)'
            }}>
              <div style={{ fontWeight: 700, color: 'var(--accent-cyan)', marginBottom: 12 }}>
                📚 解析與關鍵觀念
              </div>
              <pre style={{
                fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--text-secondary)',
                lineHeight: 1.7, whiteSpace: 'pre-wrap', wordBreak: 'break-word'
              }}>
                {challenge.summary}
              </pre>
            </div>

            <div style={{ marginTop: 16, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button className="btn btn-ghost btn-sm" onClick={handleRedo}>重新作答</button>
              <button className="btn btn-primary btn-sm" onClick={onNext}>進入總結 →</button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default Unit2Challenge;
