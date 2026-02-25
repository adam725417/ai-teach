import { useState } from 'react';
import { DATA_MATCH_PAIRS } from '../data/courseData';

// ===== H. 單元2-3：深度學習為何興起 =====
function Unit2_3({ onNext, onPrev, updateScore }) {
  const [matchAnswers, setMatchAnswers] = useState({});
  const [matchSubmitted, setMatchSubmitted] = useState({});
  const [allDone, setAllDone] = useState(false);

  const handleMatch = (pairId, method) => {
    if (matchSubmitted[pairId]) return;
    setMatchAnswers(prev => ({ ...prev, [pairId]: method }));
  };

  const handleSubmitMatch = (pairId) => {
    if (!matchAnswers[pairId]) return;
    setMatchSubmitted(prev => ({ ...prev, [pairId]: true }));
    const done = DATA_MATCH_PAIRS.every((p, i) =>
      p.id === pairId ? true : matchSubmitted[p.id]
    );
    if (done) {
      const correct = DATA_MATCH_PAIRS.filter(p =>
        (matchSubmitted[p.id] || p.id === pairId) && matchAnswers[p.id] === p.correctMethod
      ).length;
      updateScore('unit2_3', {
        correct: DATA_MATCH_PAIRS.filter(p => matchAnswers[p.id] === p.correctMethod).length,
        total: DATA_MATCH_PAIRS.length,
        answers: matchAnswers
      });
      setAllDone(true);
    }
  };

  const handleRedoMatch = (pairId) => {
    setMatchSubmitted(prev => { const n = { ...prev }; delete n[pairId]; return n; });
    setMatchAnswers(prev => { const n = { ...prev }; delete n[pairId]; return n; });
    setAllDone(false);
  };

  const methodColors = {
    rule: 'var(--accent-orange)',
    ml: 'var(--accent-cyan)',
    dl: '#c084fc',
  };

  return (
    <>
      <div className="page-header">
        <div className="page-unit-tag">單元 2-3</div>
        <h2 className="page-title">深度學習為何興起？</h2>
        <p className="page-subtitle">三個關鍵驅動力，讓深度學習從學術走向工業應用</p>
      </div>

      {/* 三要素 */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontWeight: 700, color: 'var(--accent-cyan)', marginBottom: 14, fontSize: '0.95rem' }}>
          🚀 深度學習崛起的三大驅動力
        </div>
        <div className="three-factors">
          <div className="factor-card">
            <div className="factor-icon">📦</div>
            <div className="factor-title">① 資料量爆增</div>
            <div className="factor-desc">
              物聯網、數位化、感測器普及，產生海量資料。深度學習隨資料量增加而效果顯著提升。
            </div>
          </div>
          <div className="factor-card">
            <div className="factor-icon">⚡</div>
            <div className="factor-title">② 算力大幅提升</div>
            <div className="factor-desc">
              GPU 平行運算能力使矩陣計算速度大幅提升。雲端運算讓高算力不再是門檻。
            </div>
          </div>
          <div className="factor-card">
            <div className="factor-icon">🧬</div>
            <div className="factor-title">③ 神經網路成熟</div>
            <div className="factor-desc">
              ReLU、Dropout、BatchNorm、殘差網路（ResNet）等技術突破，讓深層網路訓練成為可能。
            </div>
          </div>
        </div>
      </div>

      {/* DL 擅長的資料型態 */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div style={{ fontWeight: 700, color: 'var(--accent-cyan)', marginBottom: 12 }}>
          🔬 深度學習特別擅長處理「非結構化資料」
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10 }}>
          {[
            { icon: '🖼️', type: '影像資料', desc: '表面瑕疵辨識、PCB 缺陷、光學檢測', tech: 'CNN, ViT' },
            { icon: '🔊', type: '語音/音訊', desc: '設備異音偵測、馬達軸承診斷', tech: 'CNN on spectrogram, RNN' },
            { icon: '📝', type: '文字資料', desc: '報工文件分析、品質報告摘要', tech: 'Transformer, BERT' },
          ].map(item => (
            <div key={item.type} style={{
              background: 'var(--bg-dark)', borderRadius: 8, padding: 14,
              border: '1px solid var(--border)', textAlign: 'center'
            }}>
              <div style={{ fontSize: '1.8rem', marginBottom: 6 }}>{item.icon}</div>
              <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#c084fc', marginBottom: 6 }}>
                {item.type}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: 6, lineHeight: 1.4 }}>
                {item.desc}
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                {item.tech}
              </div>
            </div>
          ))}
        </div>
        <div className="info-block info-orange" style={{ marginTop: 14, marginBottom: 0 }}>
          <span style={{ fontSize: '0.82rem' }}>
            <strong style={{ color: 'var(--accent-orange)' }}>⚠️ 提醒：</strong>
            對結構化表格資料（製程參數、工時記錄、良率數據），傳統 ML（XGBoost、隨機森林）
            往往效果不差於 DL，且可解釋性更高、訓練成本更低。選方法看資料型態，不是追流行。
          </span>
        </div>
      </div>

      {/* DL vs ML 時間線（簡化） */}
      <div className="card card-highlight" style={{ marginBottom: 24 }}>
        <div style={{ fontWeight: 700, color: 'var(--accent-cyan)', marginBottom: 12 }}>
          📈 DL 的關鍵里程碑（製造業視角）
        </div>
        {[
          { year: '2012', event: 'AlexNet 在 ImageNet 奪冠，深度學習進入主流', impact: '影像辨識準確率大幅提升' },
          { year: '2016', event: 'ResNet 讓深層網路訓練穩定化', impact: '影像瑕疵辨識開始工業應用' },
          { year: '2020', event: '製造業 AI 視覺檢測成為工廠標配', impact: 'AOI → AI-based Optical Inspection' },
          { year: '2022+', event: 'Transformer 架構延伸至各類感測器資料', impact: '多模態工廠 AI（影像+感測器）' },
        ].map(item => (
          <div key={item.year} style={{ display: 'flex', gap: 12, marginBottom: 12, alignItems: 'flex-start' }}>
            <div style={{
              background: 'var(--accent-cyan-dim)', color: 'white', padding: '3px 8px',
              borderRadius: 4, fontSize: '0.75rem', fontWeight: 700, flexShrink: 0, marginTop: 2
            }}>
              {item.year}
            </div>
            <div>
              <div style={{ fontSize: '0.88rem', color: 'var(--text-primary)', marginBottom: 2 }}>{item.event}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--accent-orange)' }}>→ {item.impact}</div>
            </div>
          </div>
        ))}
      </div>

      {/* 配對題 */}
      <div className="quiz-section">
        <div className="quiz-section-title">🔗 互動：資料型態 → 常用方法配對</div>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 6 }}>
          根據資料型態，選擇最常見的方法（不是絕對，只是較常見的選擇）。
        </p>
        <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 16 }}>
          規則/統計 ｜ ML 常見 ｜ DL 常見
        </p>

        {DATA_MATCH_PAIRS.map(pair => {
          const isSubmitted = matchSubmitted[pair.id];
          const selected = matchAnswers[pair.id];
          const isCorrect = isSubmitted && selected === pair.correctMethod;

          return (
            <div key={pair.id} style={{
              background: 'var(--bg-card)', border: '1px solid var(--border)',
              borderRadius: 10, padding: 16, marginBottom: 14
            }}>
              {/* 資料型態描述 */}
              <div style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: 12, lineHeight: 1.5 }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem', marginRight: 6 }}>資料：</span>
                {pair.dataType}
              </div>

              {/* 方法選項 */}
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
                {pair.options.map(method => {
                  let style = {
                    padding: '8px 16px', borderRadius: 6, fontSize: '0.85rem',
                    fontWeight: 600, cursor: isSubmitted ? 'default' : 'pointer',
                    border: `1px solid ${methodColors[method]}`,
                    color: methodColors[method],
                    background: 'transparent',
                    transition: 'all 0.2s',
                  };
                  if (isSubmitted) {
                    if (method === pair.correctMethod) style = { ...style, background: 'var(--success-bg)', borderColor: 'var(--success)', color: 'var(--success)' };
                    else if (method === selected && selected !== pair.correctMethod) style = { ...style, background: 'var(--error-bg)', borderColor: 'var(--error)', color: 'var(--error)' };
                    else style = { ...style, opacity: 0.4 };
                  } else if (method === selected) {
                    style = { ...style, background: `${methodColors[method]}20`, boxShadow: `0 0 8px ${methodColors[method]}40` };
                  }

                  return (
                    <button
                      key={method}
                      style={style}
                      onClick={() => handleMatch(pair.id, method)}
                      disabled={isSubmitted}
                    >
                      {pair.optionLabels[method]}
                    </button>
                  );
                })}
              </div>

              {/* 提交 */}
              {!isSubmitted && (
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => handleSubmitMatch(pair.id)}
                  disabled={!selected}
                >
                  確認
                </button>
              )}

              {/* 回饋 */}
              {isSubmitted && (
                <div className={`quiz-feedback slide-in ${isCorrect ? 'feedback-correct' : 'feedback-wrong'}`}>
                  <div className="feedback-title">
                    {isCorrect ? `✓ 正確！→ ${pair.optionLabels[pair.correctMethod]}` : `✗ 正確答案：${pair.optionLabels[pair.correctMethod]}`}
                  </div>
                  <div style={{ fontSize: '0.88rem' }}>{pair.reason}</div>
                  <div style={{ marginTop: 8 }}>
                    <button className="btn btn-ghost btn-sm" onClick={() => handleRedoMatch(pair.id)}>重新作答</button>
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

export default Unit2_3;
