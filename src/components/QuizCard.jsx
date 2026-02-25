import { useState } from 'react';

// ===== 通用單選題元件 =====
// Props:
//   question: string
//   options: [{ key, text }]
//   correct: key of correct answer
//   explanation: string
//   onAnswer: (selectedKey, isCorrect) => void
//   allowRedo: bool
//   showLetter: bool (顯示 A/B/C/D 字母，預設 true)
function QuizCard({
  question,
  options,
  correct,
  explanation,
  onAnswer,
  allowRedo = true,
  showLetter = true,
}) {
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSelect = (key) => {
    if (submitted) return;
    setSelected(key);
  };

  const handleSubmit = () => {
    if (!selected || submitted) return;
    setSubmitted(true);
    if (onAnswer) onAnswer(selected, selected === correct);
  };

  const handleRedo = () => {
    setSelected(null);
    setSubmitted(false);
  };

  const isCorrect = submitted && selected === correct;

  return (
    <div className="quiz-section">
      <p className="quiz-question">{question}</p>
      <div className="quiz-options">
        {options.map((opt) => {
          let cls = 'quiz-option';
          if (submitted) {
            if (opt.key === correct) cls += ' correct';
            else if (opt.key === selected) cls += ' wrong';
          } else if (opt.key === selected) {
            cls += ' selected';
          }
          return (
            <button
              key={opt.key}
              className={cls}
              onClick={() => handleSelect(opt.key)}
              disabled={submitted}
            >
              {showLetter && <span className="option-letter">{opt.key}</span>}
              <span>{opt.text}</span>
            </button>
          );
        })}
      </div>

      {/* 提交 / 解析 */}
      {!submitted && (
        <div style={{ marginTop: 14, display: 'flex', justifyContent: 'flex-end' }}>
          <button
            className="btn btn-primary btn-sm"
            onClick={handleSubmit}
            disabled={!selected}
          >
            確認答案
          </button>
        </div>
      )}

      {submitted && (
        <div className={`quiz-feedback ${isCorrect ? 'feedback-correct' : 'feedback-wrong'} slide-in`}>
          <div className="feedback-title">
            {isCorrect ? '✓ 答對了！' : '✗ 答錯了'}
          </div>
          <div>{explanation}</div>
          {allowRedo && (
            <div style={{ marginTop: 10 }}>
              <button className="btn btn-ghost btn-sm" onClick={handleRedo}>
                重新作答
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default QuizCard;
