// ===== 頂部導航列 =====
// 包含課程名稱、當前單元標籤、重置按鈕、進度條
function NavBar({ currentUnit, onReset, progressPct }) {
  return (
    <header>
      <div className="navbar">
        <div className="navbar-title">
          從 AI 到生成式 AI 的起手式
        </div>
        <div className="navbar-center">
          <span className="chapter-label">{currentUnit}</span>
        </div>
        <button className="reset-btn" onClick={onReset} title="重置所有進度">
          重置進度
        </button>
      </div>
      <div className="progress-bar-outer">
        <div
          className="progress-bar-inner"
          style={{ width: `${progressPct}%` }}
        />
      </div>
    </header>
  );
}

export default NavBar;
