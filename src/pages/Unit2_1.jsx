import { useState } from 'react';
import { ML_PIPELINE_STEPS } from '../data/courseData';

// ===== F. 單元2-1：機器學習流程 =====
// 互動：點選查看各步驟說明 + 拖拉排序題
function Unit2_1({ onNext, onPrev, updateScore }) {
  const [expandedStep, setExpandedStep] = useState(null);
  const [sortItems, setSortItems] = useState(() => {
    // 隨機打亂順序
    return [...ML_PIPELINE_STEPS].sort(() => Math.random() - 0.5);
  });
  const [dragIdx, setDragIdx] = useState(null);
  const [dragOverIdx, setDragOverIdx] = useState(null);
  const [sortChecked, setSortChecked] = useState(false);
  const [sortCorrect, setSortCorrect] = useState(false);
  const [highlightAll, setHighlightAll] = useState(false);

  const toggleStep = (stepId) => {
    setExpandedStep(prev => prev === stepId ? null : stepId);
  };

  // 拖拉排序
  const handleDragStart = (idx) => setDragIdx(idx);
  const handleDragOver = (e, idx) => {
    e.preventDefault();
    setDragOverIdx(idx);
  };
  const handleDrop = (e, dropIdx) => {
    e.preventDefault();
    if (dragIdx === null || dragIdx === dropIdx) return;
    const newItems = [...sortItems];
    const [removed] = newItems.splice(dragIdx, 1);
    newItems.splice(dropIdx, 0, removed);
    setSortItems(newItems);
    setDragIdx(null);
    setDragOverIdx(null);
    setSortChecked(false);
  };
  const handleDragEnd = () => {
    setDragIdx(null);
    setDragOverIdx(null);
  };

  // 點擊上移/下移（手機友好）
  const moveItem = (idx, direction) => {
    const newItems = [...sortItems];
    const targetIdx = idx + direction;
    if (targetIdx < 0 || targetIdx >= newItems.length) return;
    [newItems[idx], newItems[targetIdx]] = [newItems[targetIdx], newItems[idx]];
    setSortItems(newItems);
    setSortChecked(false);
  };

  const checkSort = () => {
    const correct = sortItems.every((item, idx) => item.order === idx + 1);
    setSortChecked(true);
    setSortCorrect(correct);
    if (correct) {
      setHighlightAll(true);
      updateScore('unit2_1', { completed: true });
      setTimeout(() => setHighlightAll(false), 2000);
    }
  };

  const resetSort = () => {
    setSortItems([...ML_PIPELINE_STEPS].sort(() => Math.random() - 0.5));
    setSortChecked(false);
    setSortCorrect(false);
  };

  const sortAccuracy = sortChecked
    ? sortItems.filter((item, idx) => item.order === idx + 1).length
    : 0;

  return (
    <>
      <div className="page-header">
        <div className="page-unit-tag">單元 2-1</div>
        <h2 className="page-title">機器學習完整流程</h2>
        <p className="page-subtitle">從問題定義到部署監控——模型不是第一步，資料理解很重要</p>
      </div>

      {/* 流程圖 */}
      <div className="card card-highlight" style={{ marginBottom: 24 }}>
        <div style={{ fontWeight: 700, color: 'var(--accent-cyan)', marginBottom: 14 }}>
          📊 ML 專案完整流程（點擊各步驟查看說明）
        </div>
        <div style={{ overflowX: 'auto', paddingBottom: 8 }}>
          <div className="flow-chart" style={{ minWidth: 560, flexWrap: 'nowrap' }}>
            {ML_PIPELINE_STEPS.map((step, idx) => (
              <div key={step.id} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div
                  className={`flow-step ${expandedStep === step.id ? 'active' : ''}`}
                  onClick={() => toggleStep(step.id)}
                  style={{ minWidth: 80, textAlign: 'center' }}
                >
                  <div style={{ fontSize: '1.2rem', marginBottom: 4 }}>{step.icon}</div>
                  <div style={{ fontSize: '0.78rem' }}>{step.title}</div>
                </div>
                {idx < ML_PIPELINE_STEPS.length - 1 && (
                  <div className="flow-arrow">→</div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 展開說明 */}
        {expandedStep && (() => {
          const step = ML_PIPELINE_STEPS.find(s => s.id === expandedStep);
          return (
            <div className="accordion-content slide-in">
              <div style={{ fontWeight: 700, color: 'var(--accent-cyan)', marginBottom: 8 }}>
                {step.icon} {step.title}
              </div>
              <p style={{ marginBottom: 8, color: 'var(--text-primary)' }}>{step.desc}</p>
              <div className="info-block info-cyan" style={{ marginBottom: 0 }}>
                <span style={{ fontSize: '0.82rem' }}>🏭 工廠案例：{step.industryExample}</span>
              </div>
            </div>
          );
        })()}
      </div>

      {/* 重點提示 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 24 }}>
        <div className="info-block info-orange" style={{ marginBottom: 0 }}>
          <strong style={{ color: 'var(--accent-orange)' }}>⚠️ 常見錯誤</strong>
          <br />
          <span style={{ fontSize: '0.85rem' }}>很多人直接跳到「步驟5：模型訓練」，略過問題定義和資料理解，結果訓出沒用的模型。</span>
        </div>
        <div className="info-block info-success" style={{ marginBottom: 0 }}>
          <strong style={{ color: 'var(--success)' }}>✅ 正確觀念</strong>
          <br />
          <span style={{ fontSize: '0.85rem' }}>ML 專案中，前三步（定義、收集、前處理）通常佔 60-80% 的時間，且決定最終成敗。</span>
        </div>
      </div>

      {/* 排序題互動 */}
      <div className="quiz-section">
        <div className="quiz-section-title">🔢 互動：把 ML 流程排列正確順序</div>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 14 }}>
          拖拉排序（桌機）或點擊 ↑↓ 按鈕（手機/鍵盤）重新排列，完成後按「確認排序」。
        </p>

        <div className="sort-board">
          {sortItems.map((item, idx) => {
            const isCorrectPos = sortChecked && item.order === idx + 1;
            const isWrongPos = sortChecked && item.order !== idx + 1;
            const isOver = dragOverIdx === idx;
            let cls = 'sort-item';
            if (isCorrectPos || (highlightAll && sortCorrect)) cls += ' correct-pos';
            if (isOver) cls += ' dragging-over';

            return (
              <div
                key={item.id}
                className={cls}
                draggable
                onDragStart={() => handleDragStart(idx)}
                onDragOver={(e) => handleDragOver(e, idx)}
                onDrop={(e) => handleDrop(e, idx)}
                onDragEnd={handleDragEnd}
                style={{
                  opacity: dragIdx === idx ? 0.4 : 1,
                  borderColor: isWrongPos && sortChecked ? 'var(--error)' : undefined,
                  background: isWrongPos && sortChecked ? 'var(--error-bg)' : undefined,
                  color: isWrongPos && sortChecked ? 'var(--error)' : undefined,
                }}
              >
                <span className="sort-handle">⠿</span>
                <span style={{ background: 'var(--border)', width: 24, height: 24, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700, flexShrink: 0 }}>
                  {idx + 1}
                </span>
                <span style={{ fontSize: '1.1rem' }}>{item.icon}</span>
                <span style={{ flex: 1, fontSize: '0.88rem', fontWeight: 500 }}>{item.title}</span>
                {/* 手機友好的上下移動 */}
                <div style={{ display: 'flex', gap: 4 }}>
                  <button
                    className="btn btn-ghost btn-sm"
                    style={{ padding: '4px 8px', fontSize: '0.8rem' }}
                    onClick={() => moveItem(idx, -1)}
                    disabled={idx === 0}
                  >↑</button>
                  <button
                    className="btn btn-ghost btn-sm"
                    style={{ padding: '4px 8px', fontSize: '0.8rem' }}
                    onClick={() => moveItem(idx, 1)}
                    disabled={idx === sortItems.length - 1}
                  >↓</button>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', gap: 10, marginTop: 14, flexWrap: 'wrap' }}>
          <button className="btn btn-ghost btn-sm" onClick={resetSort}>重新打亂</button>
          <button className="btn btn-primary btn-sm" onClick={checkSort}>確認排序</button>
        </div>

        {/* 排序結果 */}
        {sortChecked && (
          <div className={`quiz-feedback slide-in ${sortCorrect ? 'feedback-correct' : 'feedback-wrong'}`}>
            <div className="feedback-title">
              {sortCorrect
                ? '✓ 完全正確！你掌握了 ML 完整流程 🎉'
                : `✗ 還差一點！答對位置 ${sortAccuracy} / ${sortItems.length} 個`}
            </div>
            {!sortCorrect && (
              <div style={{ marginTop: 8, fontSize: '0.88rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--text-primary)' }}>正確順序：</strong>
                {ML_PIPELINE_STEPS.map((s, i) => `${i + 1}.${s.title}`).join(' → ')}
              </div>
            )}
            {sortCorrect && (
              <div style={{ marginTop: 8, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                記住：問題定義 → 資料收集 → 資料前處理 → 特徵工程 → 模型訓練 → 驗證評估 → 部署監控
              </div>
            )}
            <div style={{ marginTop: 10 }}>
              <button className="btn btn-ghost btn-sm" onClick={resetSort}>再練習一次</button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default Unit2_1;
