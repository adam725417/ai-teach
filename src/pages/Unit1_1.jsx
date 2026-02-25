import { useState } from 'react';
import { AI_CLASSIFY_CARDS } from '../data/courseData';

// ===== B. 單元1-1：AI 是什麼 =====
// 互動：點選卡片 → 點選分類區域 放置
function Unit1_1({ onNext, onPrev, updateScore, scores }) {
  const [cardStates, setCardStates] = useState(() => {
    // id → zone ('ai' | 'non-ai' | null)
    const initial = {};
    AI_CLASSIFY_CARDS.forEach(c => { initial[c.id] = null; });
    return initial;
  });
  const [selectedCard, setSelectedCard] = useState(null);
  const [showSummary, setShowSummary] = useState(false);
  const [dragOver, setDragOver] = useState(null);

  const allPlaced = AI_CLASSIFY_CARDS.every(c => cardStates[c.id] !== null);
  const poolCards = AI_CLASSIFY_CARDS.filter(c => cardStates[c.id] === null);
  const aiCards = AI_CLASSIFY_CARDS.filter(c => cardStates[c.id] === 'ai');
  const nonAiCards = AI_CLASSIFY_CARDS.filter(c => cardStates[c.id] === 'non-ai');

  const placeCard = (cardId, zone) => {
    setCardStates(prev => ({ ...prev, [cardId]: zone }));
    setSelectedCard(null);
  };

  const handleCardClick = (cardId) => {
    // 若在池中：選取；若已放置：移回池中
    if (cardStates[cardId] !== null) {
      setCardStates(prev => ({ ...prev, [cardId]: null }));
      setSelectedCard(null);
    } else {
      setSelectedCard(prev => prev === cardId ? null : cardId);
    }
  };

  const handleZoneClick = (zone) => {
    if (selectedCard) {
      placeCard(selectedCard, zone);
    }
  };

  // HTML5 DnD handlers
  const handleDragStart = (e, cardId) => {
    e.dataTransfer.setData('cardId', cardId);
  };

  const handleDrop = (e, zone) => {
    e.preventDefault();
    const cardId = e.dataTransfer.getData('cardId');
    if (cardId) placeCard(cardId, zone);
    setDragOver(null);
  };

  const handleDragOver = (e, zone) => {
    e.preventDefault();
    setDragOver(zone);
  };

  const handleDragLeave = () => setDragOver(null);

  const correctCount = AI_CLASSIFY_CARDS.filter(c => cardStates[c.id] === c.correctZone).length;

  const handleShowSummary = () => {
    setShowSummary(true);
    updateScore('unit1_1', { completed: true, correct: correctCount, total: AI_CLASSIFY_CARDS.length });
  };

  const resetAll = () => {
    const initial = {};
    AI_CLASSIFY_CARDS.forEach(c => { initial[c.id] = null; });
    setCardStates(initial);
    setSelectedCard(null);
    setShowSummary(false);
  };

  const getCardClass = (card) => {
    let cls = 'drag-card';
    if (selectedCard === card.id) cls += ' selected';
    if (cardStates[card.id] !== null) {
      const isCorrect = cardStates[card.id] === card.correctZone;
      cls += isCorrect ? ' placed-correct' : ' placed-wrong';
    }
    return cls;
  };

  const renderCard = (card, inPool = false) => (
    <div
      key={card.id}
      className={getCardClass(card)}
      onClick={() => handleCardClick(card.id)}
      draggable={inPool || cardStates[card.id] !== null}
      onDragStart={(e) => handleDragStart(e, card.id)}
      title={inPool ? (selectedCard === card.id ? '點擊分類區放置' : '點擊選取，再點分類區放置') : '點擊移回待分類區'}
    >
      <div style={{ fontWeight: 500 }}>{card.text}</div>
      {cardStates[card.id] !== null && (
        <div className="drag-card-feedback">
          {cardStates[card.id] === card.correctZone ? '✓ ' : '✗ '}
          {card.shortFeedback}
        </div>
      )}
    </div>
  );

  return (
    <>
      <div className="page-header">
        <div className="page-unit-tag">單元 1-1</div>
        <h2 className="page-title">AI 是什麼？</h2>
        <p className="page-subtitle">釐清 AI 的定義範疇，打破「AI = ChatGPT」的迷思</p>
      </div>

      {/* AI 定義說明 */}
      <div className="card card-highlight">
        <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-cyan)', marginBottom: 10 }}>
          📖 AI 的定義
        </div>
        <p style={{ fontSize: '0.92rem', color: 'var(--text-primary)', lineHeight: 1.7, marginBottom: 12 }}>
          <span className="highlight-text">人工智慧（AI）</span>是指讓電腦系統能夠執行「通常需要人類智慧才能完成」的任務的技術總稱。
          這些任務包括：辨識、預測、推薦、最佳化、決策輔助等。
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 8, marginBottom: 14 }}>
          {[
            { icon: '👁️', label: '辨識', ex: '影像瑕疵檢測' },
            { icon: '📈', label: '預測', ex: '需求/良率預測' },
            { icon: '🎯', label: '推薦', ex: '物料採購建議' },
            { icon: '⚙️', label: '最佳化', ex: '排程最佳化' },
            { icon: '🧠', label: '決策輔助', ex: '異常根因分析' },
          ].map(item => (
            <div key={item.label} style={{
              background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8,
              padding: '10px 12px', textAlign: 'center'
            }}>
              <div style={{ fontSize: '1.3rem' }}>{item.icon}</div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-primary)', margin: '4px 0' }}>{item.label}</div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{item.ex}</div>
            </div>
          ))}
        </div>
        <div className="info-block info-orange" style={{ marginBottom: 0 }}>
          <strong style={{ color: 'var(--accent-orange)' }}>⚠️ 重要觀念：AI ≠ ChatGPT</strong>
          <br />
          ChatGPT 是生成式 AI 的一種應用，只是 AI 的一個小角落。
          工廠裡的良率預測模型、設備異常預警系統、影像瑕疵辨識——這些都是 AI，但和 ChatGPT 完全不同。
        </div>
      </div>

      {/* 拖拉分類互動 */}
      <div className="quiz-section">
        <div className="quiz-section-title">🃏 互動練習：AI 還是一般程式？</div>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: 12 }}>
          點擊卡片選取，再點分類區放置（或直接拖拉）。放置後即時顯示判定說明。
        </p>

        {/* 待分類池 */}
        {poolCards.length > 0 && (
          <>
            <div className="drag-instruction">
              {selectedCard
                ? '✓ 卡片已選取，請點擊下方分類區放置'
                : '👆 點擊卡片選取，再點分類區放置（或直接拖拉）'}
            </div>
            <div
              className="drag-cards-pool"
              style={{ marginBottom: 16 }}
              onDrop={(e) => { e.preventDefault(); const id = e.dataTransfer.getData('cardId'); if (id) setCardStates(prev => ({ ...prev, [id]: null })); }}
              onDragOver={(e) => e.preventDefault()}
            >
              {poolCards.map(card => renderCard(card, true))}
            </div>
          </>
        )}
        {poolCards.length === 0 && (
          <div style={{ textAlign: 'center', padding: '12px', color: 'var(--success)', fontSize: '0.9rem', marginBottom: 12 }}>
            ✓ 所有卡片已分類完成
          </div>
        )}

        {/* 分類區 */}
        <div className="drag-zones">
          <div
            className={`drag-zone ai-zone ${dragOver === 'ai' ? 'over' : ''}`}
            onClick={() => handleZoneClick('ai')}
            onDrop={(e) => handleDrop(e, 'ai')}
            onDragOver={(e) => handleDragOver(e, 'ai')}
            onDragLeave={handleDragLeave}
          >
            <div className="drag-zone-title">🤖 AI 應用</div>
            <div className="drag-cards-in-zone">
              {aiCards.map(card => renderCard(card, false))}
              {aiCards.length === 0 && (
                <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem', padding: 12 }}>
                  點擊此區放置卡片
                </div>
              )}
            </div>
          </div>

          <div
            className={`drag-zone non-ai-zone ${dragOver === 'non-ai' ? 'over' : ''}`}
            onClick={() => handleZoneClick('non-ai')}
            onDrop={(e) => handleDrop(e, 'non-ai')}
            onDragOver={(e) => handleDragOver(e, 'non-ai')}
            onDragLeave={handleDragLeave}
          >
            <div className="drag-zone-title">💻 一般程式</div>
            <div className="drag-cards-in-zone">
              {nonAiCards.map(card => renderCard(card, false))}
              {nonAiCards.length === 0 && (
                <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem', padding: 12 }}>
                  點擊此區放置卡片
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 操作按鈕 */}
        <div style={{ display: 'flex', gap: 10, marginTop: 16, flexWrap: 'wrap' }}>
          <button className="btn btn-ghost btn-sm" onClick={resetAll}>重新開始</button>
          {allPlaced && !showSummary && (
            <button className="btn btn-primary btn-sm" onClick={handleShowSummary}>查看完整解析</button>
          )}
        </div>

        {/* 完整解析摘要 */}
        {showSummary && (
          <div className="slide-in" style={{ marginTop: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <div style={{ fontWeight: 700, color: 'var(--accent-cyan)', fontSize: '0.95rem' }}>
                📊 解析摘要（答對 {correctCount} / {AI_CLASSIFY_CARDS.length} 題）
              </div>
              <div className={`score-bar-row`} style={{ width: 120 }}>
                <div className="score-bar-bg">
                  <div className="score-bar-fill" style={{ width: `${(correctCount / AI_CLASSIFY_CARDS.length) * 100}%` }} />
                </div>
              </div>
            </div>
            {AI_CLASSIFY_CARDS.map(card => (
              <div key={card.id} style={{
                background: 'var(--bg-card)', border: `1px solid ${card.correctZone === cardStates[card.id] ? 'var(--success)' : 'var(--error)'}`,
                borderRadius: 8, padding: '12px 14px', marginBottom: 8, fontSize: '0.88rem'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <strong style={{ color: 'var(--text-primary)' }}>{card.text}</strong>
                  <span style={{ color: card.correctZone === 'ai' ? 'var(--accent-cyan)' : 'var(--accent-orange)', fontWeight: 700, fontSize: '0.8rem' }}>
                    → {card.correctZone === 'ai' ? 'AI 應用' : '一般程式'}
                  </span>
                </div>
                <div style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>{card.detail}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Unit1_1;
