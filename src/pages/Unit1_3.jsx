import { useState } from 'react';
import { RELATIONSHIP_LABELS, RELATIONSHIP_DEFINITIONS, INDUSTRY_CASE_TAGS } from '../data/courseData';

// ===== D. 單元1-3：AI / ML / DL 關係圖 =====
// 互動：點選標籤 → 點選圓圈放置
function Unit1_3({ onNext, onPrev, updateScore }) {
  const [placements, setPlacements] = useState({ ai: null, ml: null, dl: null }); // zone → labelId
  const [selectedLabel, setSelectedLabel] = useState(null);
  const [showResult, setShowResult] = useState(false);

  // 找出已放置的標籤 id
  const placedLabels = new Set(Object.values(placements).filter(Boolean));

  const handleLabelClick = (labelId) => {
    if (placedLabels.has(labelId)) {
      // 移回：找到哪個 zone 放了這個 label
      const zone = Object.entries(placements).find(([, v]) => v === labelId)?.[0];
      if (zone) setPlacements(prev => ({ ...prev, [zone]: null }));
      setSelectedLabel(null);
    } else {
      setSelectedLabel(prev => prev === labelId ? null : labelId);
    }
  };

  const handleZoneClick = (zone) => {
    if (!selectedLabel) return;
    // 若該 zone 已有標籤，先移出
    setPlacements(prev => {
      const next = { ...prev };
      // 移除其他 zone 中相同 label（理論上不會，但保險）
      Object.keys(next).forEach(z => { if (next[z] === selectedLabel) next[z] = null; });
      next[zone] = selectedLabel;
      return next;
    });
    setSelectedLabel(null);
  };

  const allCorrect =
    placements.ai === 'ai' && placements.ml === 'ml' && placements.dl === 'dl';

  const allPlaced = Object.values(placements).every(v => v !== null);

  const handleCheck = () => {
    setShowResult(true);
    updateScore('unit1_3', { completed: allCorrect });
  };

  const handleReset = () => {
    setPlacements({ ai: null, ml: null, dl: null });
    setSelectedLabel(null);
    setShowResult(false);
  };

  const getLabelStyle = (labelId) => {
    const label = RELATIONSHIP_LABELS.find(l => l.id === labelId);
    const isSelected = selectedLabel === labelId;
    const isPlaced = placedLabels.has(labelId);
    return {
      background: isSelected ? `${label.color}25` : 'var(--bg-card2)',
      border: `2px solid ${label.color}`,
      color: label.color,
      opacity: isPlaced ? 0.35 : 1,
      cursor: isPlaced ? 'pointer' : 'pointer',
      transform: isSelected ? 'scale(1.08)' : 'scale(1)',
      boxShadow: isSelected ? `0 0 12px ${label.color}50` : 'none',
    };
  };

  const getZoneLabel = (zone) => {
    if (!placements[zone]) return null;
    return RELATIONSHIP_LABELS.find(l => l.id === placements[zone]);
  };

  const getZoneResult = (zone) => {
    if (!showResult || !placements[zone]) return null;
    const label = RELATIONSHIP_LABELS.find(l => l.id === placements[zone]);
    const correct = label?.correctZone === zone;
    return correct ? 'correct' : 'wrong';
  };

  const caseTagStyle = { ml: 'case-tag-ml', dl: 'case-tag-dl', rule: 'case-tag-rule', mix: 'case-tag-mix' };

  return (
    <>
      <div className="page-header">
        <div className="page-unit-tag">單元 1-3</div>
        <h2 className="page-title">AI / ML / DL 關係圖</h2>
        <p className="page-subtitle">用同心圓理解三者的包含關係，以及各自對應的技術範疇</p>
      </div>

      {/* 說明文字 */}
      <div className="card card-highlight" style={{ marginBottom: 20 }}>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', lineHeight: 1.7 }}>
          AI、ML、DL 是三個層層包含的概念：
          <span className="orange-text"> AI</span> 是最大範疇，
          <span className="highlight-text"> ML</span> 是 AI 的子集（資料驅動的學習方法），
          <span style={{ color: '#c084fc', fontWeight: 600 }}> DL</span> 是 ML 的子集（使用多層神經網路）。
          不是所有 AI 都是 ML；不是所有 ML 都是 DL。
        </p>
      </div>

      {/* 同心圓圖 + 互動 */}
      <div className="quiz-section">
        <div className="quiz-section-title">🎯 互動：將標籤拖到正確位置</div>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 16 }}>
          點選下方標籤，再點圓圈放置。點擊已放置的標籤可移回。
        </p>

        {/* 標籤選取列 */}
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 24 }}>
          {RELATIONSHIP_LABELS.map(label => (
            <button
              key={label.id}
              className="label-tag"
              style={getLabelStyle(label.id)}
              onClick={() => handleLabelClick(label.id)}
            >
              {label.text}
              {placedLabels.has(label.id) && <span style={{ marginLeft: 6, fontSize: '0.75rem' }}>（已放置）</span>}
            </button>
          ))}
        </div>

        {selectedLabel && (
          <div className="drag-instruction" style={{ marginBottom: 16 }}>
            ✓ 已選取「{RELATIONSHIP_LABELS.find(l => l.id === selectedLabel)?.text}」，請點擊下方對應圓圈放置
          </div>
        )}

        {/* 同心圓 SVG 圖 */}
        <div style={{ maxWidth: 440, margin: '0 auto 24px' }}>
          <svg viewBox="0 0 440 420" style={{ width: '100%', height: 'auto' }}>
            {/* AI 外圈 */}
            <circle
              cx="220" cy="210" r="200"
              fill={getZoneLabel('ai') ? '#fff0e6' : '#fdf5ee'}
              stroke={showResult ? (getZoneResult('ai') === 'correct' ? '#1a7a3a' : getZoneResult('ai') === 'wrong' ? '#c0392b' : '#d95f00') : '#d95f00'}
              strokeWidth="2.5"
              style={{ cursor: 'pointer', transition: 'fill 0.3s' }}
              onClick={() => handleZoneClick('ai')}
            />
            {/* AI 文字區 */}
            <text x="70" y="95" fill={showResult ? (getZoneResult('ai') === 'correct' ? '#1a7a3a' : getZoneResult('ai') === 'wrong' ? '#c0392b' : '#d95f00') : '#d95f00'} fontSize="13" fontWeight="700">
              {getZoneLabel('ai') ? getZoneLabel('ai').text : '點此放置標籤'}
            </text>

            {/* ML 中圈 */}
            <circle
              cx="220" cy="230" r="140"
              fill={getZoneLabel('ml') ? '#ddeeff' : '#edf5ff'}
              stroke={showResult ? (getZoneResult('ml') === 'correct' ? '#1a7a3a' : getZoneResult('ml') === 'wrong' ? '#c0392b' : '#004fa3') : '#004fa3'}
              strokeWidth="2.5"
              style={{ cursor: 'pointer', transition: 'fill 0.3s' }}
              onClick={() => handleZoneClick('ml')}
            />
            <text x="100" y="130" fill={showResult ? (getZoneResult('ml') === 'correct' ? '#1a7a3a' : getZoneResult('ml') === 'wrong' ? '#c0392b' : '#0066cc') : '#0066cc'} fontSize="12" fontWeight="700">
              {getZoneLabel('ml') ? getZoneLabel('ml').text : '點此放置標籤'}
            </text>

            {/* DL 內圈 */}
            <circle
              cx="220" cy="250" r="78"
              fill={getZoneLabel('dl') ? '#f0e8ff' : '#f7f2ff'}
              stroke={showResult ? (getZoneResult('dl') === 'correct' ? '#1a7a3a' : getZoneResult('dl') === 'wrong' ? '#c0392b' : '#7c3aed') : '#7c3aed'}
              strokeWidth="2.5"
              style={{ cursor: 'pointer', transition: 'fill 0.3s' }}
              onClick={() => handleZoneClick('dl')}
            />
            <text x="175" y="258" fill={showResult ? (getZoneResult('dl') === 'correct' ? '#1a7a3a' : getZoneResult('dl') === 'wrong' ? '#c0392b' : '#7030b0') : '#7030b0'} fontSize="12" fontWeight="700" textAnchor="middle">
              {getZoneLabel('dl') ? getZoneLabel('dl').text : '點此放置'}
            </text>

            {/* 工業案例小標籤（固定） */}
            <text x="55" y="320" fill="#7a90a8" fontSize="10">排程最佳化</text>
            <text x="55" y="335" fill="#7a90a8" fontSize="10">（OR/AI混合）</text>
            <text x="120" y="380" fill="#0066cc" fontSize="10">良率預測(ML)</text>
            <text x="260" y="380" fill="#0066cc" fontSize="10">需求預測(ML)</text>
            <text x="172" y="348" fill="#7030b0" fontSize="10">影像辨識(DL)</text>
          </svg>
        </div>

        {/* 確認按鈕 */}
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginBottom: 16 }}>
          <button className="btn btn-ghost btn-sm" onClick={handleReset}>重置</button>
          {allPlaced && !showResult && (
            <button className="btn btn-primary btn-sm" onClick={handleCheck}>確認答案</button>
          )}
        </div>

        {/* 結果顯示 */}
        {showResult && (
          <div className={`quiz-feedback slide-in ${allCorrect ? 'feedback-correct' : 'feedback-wrong'}`}>
            <div className="feedback-title">
              {allCorrect ? '✓ 完全正確！層層包含，架構清晰！' : '✗ 有些位置不對，看看正確答案：'}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 10 }}>
              {Object.entries(RELATIONSHIP_DEFINITIONS).map(([zone, def]) => (
                <div key={zone} style={{
                  padding: '10px 14px', borderRadius: 8,
                  background: 'var(--bg-card)', border: '1px solid var(--border)'
                }}>
                  <div style={{ fontWeight: 700, marginBottom: 4, color: zone === 'ai' ? 'var(--accent-orange)' : zone === 'ml' ? 'var(--accent-cyan)' : '#c084fc' }}>
                    {def.title}（放在{zone === 'ai' ? '外圈' : zone === 'ml' ? '中圈' : '內圈'}）
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 4 }}>{def.def}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>常見技術：{def.examples}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 10 }}>
              <button className="btn btn-ghost btn-sm" onClick={handleReset}>重新練習</button>
            </div>
          </div>
        )}
      </div>

      {/* 工業案例標籤 */}
      <div className="card" style={{ marginTop: 20 }}>
        <div style={{ fontWeight: 700, color: 'var(--accent-cyan)', marginBottom: 12 }}>
          🏭 製造業 AI 案例分類
        </div>
        <div className="case-tags">
          {INDUSTRY_CASE_TAGS.map(tag => (
            <span key={tag.text} className={`case-tag ${caseTagStyle[tag.category]}`}>
              {tag.text}
              <span style={{ opacity: 0.7, fontWeight: 400, marginLeft: 4, fontSize: '0.72rem' }}>
                [{tag.label}]
              </span>
            </span>
          ))}
        </div>
        <div className="info-block info-cyan" style={{ marginTop: 12, marginBottom: 0 }}>
          <span style={{ fontSize: '0.82rem' }}>
            💡 這些分類並非絕對，視資料型態、問題定義與工程限制而定。在實務上，規則式、ML、DL 可能混合使用。
          </span>
        </div>
      </div>
    </>
  );
}

export default Unit1_3;
