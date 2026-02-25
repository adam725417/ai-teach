// ===== 步驟進度列 =====
// 顯示所有章節的圓點 + 標籤，可點擊跳轉
function ProgressSteps({ steps, current, isDone, onStepClick }) {
  return (
    <div className="progress-steps">
      {steps.map((step, idx) => {
        const status = idx === current ? 'active' : isDone(idx) ? 'done' : '';
        return (
          <button
            key={step.id}
            className={`progress-step ${status}`}
            onClick={() => onStepClick(idx)}
            title={step.label}
            style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
          >
            <div className="step-dot" />
            <span className="step-label">{step.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export default ProgressSteps;
