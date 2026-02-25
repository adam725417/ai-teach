// ========================================================
// 課程資料檔案 - 可獨立修改題目、選項、解析
// 日後增加新單元，直接在此檔案擴充即可
// ========================================================

// ---- A. 暖身題 ----
export const WARMUP_QUESTION = {
  question: '你認為 AI（人工智慧）最像什麼？',
  options: [
    { key: 'A', text: '會思考的機器' },
    { key: 'B', text: '幫人做判斷的系統' },
    { key: 'C', text: '從資料中學習規律的模型' },
    { key: 'D', text: 'ChatGPT' },
  ],
  best: 'C',
  feedback: {
    A: '有創意！但「思考」在哲學上很複雜。現實中的 AI 並不真的在「思考」，而是在辨識資料中的規律。',
    B: '很接近！AI 確實用於決策輔助，但它的本質是從資料中學習，不只是依規則判斷。',
    C: '非常準確！機器學習（ML）正是從資料中尋找規律，用規律做預測或決策的方法。',
    D: 'ChatGPT 是 AI 的一種應用，但 AI 的範疇遠不只於此。工廠的良率預測、設備異常預警，都是 AI 應用。',
  },
};

// ---- B. 單元1-1：AI vs 非AI 拖拉分類 ----
export const AI_CLASSIFY_CARDS = [
  {
    id: 'c1',
    text: '計算員工加班費（固定公式）',
    correctZone: 'non-ai',
    shortFeedback: '固定公式 = 規則式程式，非AI',
    detail: '計算邏輯完全明確（時薪 × 時數 × 係數），不需要從資料中學習，屬於一般程式。',
  },
  {
    id: 'c2',
    text: '根據歷史銷售資料預測下月需求',
    correctZone: 'ai',
    shortFeedback: '從過去資料學習趨勢 = 機器學習',
    detail: '需要從歷史銷售資料中找規律（季節性、趨勢、促銷效應等），典型 ML 應用（時間序列預測）。',
  },
  {
    id: 'c3',
    text: '依規則檢查欄位是否空白',
    correctZone: 'non-ai',
    shortFeedback: '欄位空白檢查 = 固定規則',
    detail: '判斷條件明確（if empty → error），不需要訓練模型，屬於一般表單驗證邏輯。',
  },
  {
    id: 'c4',
    text: '用影像自動判斷產品是否有刮傷',
    correctZone: 'ai',
    shortFeedback: '影像辨識 = 深度學習/AI',
    detail: '「刮傷」難以用固定規則完全描述，需要從大量良品/不良品影像中學習特徵，典型深度學習（CNN）應用。',
  },
  {
    id: 'c5',
    text: '根據限制條件做生產排程最佳化',
    correctZone: 'ai',
    shortFeedback: '最佳化搜尋 = OR/AI 範疇',
    detail: '在龐大解空間中搜尋最優解（最小化換線時間、符合交期），屬於作業研究（OR）或 AI 混合範疇。',
  },
  {
    id: 'c6',
    text: '按下按鈕匯出 Excel 報表',
    correctZone: 'non-ai',
    shortFeedback: '按鈕觸發動作 = 一般程式',
    detail: '觸發事件 → 執行固定操作（讀取資料、寫入 Excel），完全不需要學習，屬於一般程式。',
  },
];

// ---- C. 單元1-2：情境判斷（規則式/ML/混合）----
export const SCENARIO_QUESTIONS = [
  {
    id: 's1',
    question: '生產報工欄位漏填檢查（例如：工單號、機台ID、良品數量 不得為空）',
    options: [
      { key: 'rule', text: '規則式系統' },
      { key: 'ml', text: '機器學習' },
      { key: 'mix', text: '混合' },
    ],
    correct: 'rule',
    reason: '判斷條件完全明確（欄位為空就報錯），可以用 if-else 完整寫出，不需要資料訓練。',
    hint: '先想：規則能否明確寫出？→ 空白檢查只需 if empty 即可。',
  },
  {
    id: 's2',
    question: '設備震動訊號異常預警（歷史資料有正常/異常標記，需自動學習什麼樣的震動型態代表即將故障）',
    options: [
      { key: 'rule', text: '規則式系統' },
      { key: 'ml', text: '機器學習' },
      { key: 'mix', text: '混合' },
    ],
    correct: 'ml',
    reason: '震動異常型態複雜多變，難以人工窮舉所有規則。需從大量感測器資料中學習，典型 ML/DL 應用。',
    hint: '先想：規則能否明確寫出？→ 震動型態難以用固定規則完整描述。',
  },
  {
    id: 's3',
    question: '依訂單交期與產能排出最佳排程（目標：最小化總延遲，滿足設備限制與換線限制）',
    options: [
      { key: 'rule', text: '規則式系統' },
      { key: 'ml', text: '機器學習' },
      { key: 'mix', text: '混合' },
    ],
    correct: 'mix',
    reason: '排程優先規則（EDD/SPT）屬規則式；但在複雜情境下，常結合 OR 演算法或強化學習做最佳化，偏混合方案。',
    hint: '排程有固定規則可套，但「最佳化」通常需要搜尋演算法，是混合應用。',
  },
  {
    id: 's4',
    question: '判斷工單編號是否符合命名規則（格式：年份-廠別-序號，例如 2024-A-0001）',
    options: [
      { key: 'rule', text: '規則式系統' },
      { key: 'ml', text: '機器學習' },
      { key: 'mix', text: '混合' },
    ],
    correct: 'rule',
    reason: '命名格式完全明確，用正規表達式（Regex）即可完整實作，不需要任何資料訓練。',
    hint: '格式驗證 = 正規表達式，是最純粹的規則式應用。',
  },
  {
    id: 's5',
    question: '預測某製程參數（例如焊接溫度）超規的機率（有歷史製程資料與超規記錄）',
    options: [
      { key: 'rule', text: '規則式系統' },
      { key: 'ml', text: '機器學習' },
      { key: 'mix', text: '混合' },
    ],
    correct: 'ml',
    reason: '需從歷史製程資料中學習哪些組合的參數設定容易導致超規，是典型的二元分類問題（ML）。',
    hint: '「預測機率」的背後是從資料中學習的統計模型，需要機器學習。',
  },
];

// ---- D. 單元1-3：AI/ML/DL 標籤配置 ----
export const RELATIONSHIP_LABELS = [
  { id: 'ai', text: 'AI（人工智慧）', correctZone: 'ai', color: 'var(--accent-orange)' },
  { id: 'ml', text: 'ML（機器學習）', correctZone: 'ml', color: 'var(--accent-cyan)' },
  { id: 'dl', text: 'DL（深度學習）', correctZone: 'dl', color: '#c084fc' },
];

export const RELATIONSHIP_DEFINITIONS = {
  ai: {
    title: 'AI（人工智慧）',
    def: '讓電腦系統能執行需要人類智慧的任務，如辨識、預測、推薦、規劃等。',
    examples: '規則式專家系統、機器學習模型、深度學習、最佳化演算法',
  },
  ml: {
    title: 'ML（機器學習）',
    def: 'AI 的子集合。讓電腦從資料中自動學習規律，而不是靠人工明確撰寫所有規則。',
    examples: '決策樹、隨機森林、SVM、線性回歸、XGBoost',
  },
  dl: {
    title: 'DL（深度學習）',
    def: 'ML 的子集合。使用多層神經網路，特別擅長影像、語音、自然語言等非結構化資料。',
    examples: 'CNN（影像辨識）、RNN/LSTM（序列資料）、Transformer（語言模型）',
  },
};

export const INDUSTRY_CASE_TAGS = [
  { text: '良率預測', category: 'ml', label: 'ML 常見' },
  { text: '影像瑕疵辨識', category: 'dl', label: 'DL 常見' },
  { text: '規則檢核（欄位驗證）', category: 'rule', label: '一般程式' },
  { text: '排程最佳化', category: 'mix', label: 'OR/AI 混合' },
  { text: '設備異常預警', category: 'ml', label: 'ML/DL 均可' },
  { text: '需求預測', category: 'ml', label: 'ML 常見' },
];

// ---- E. 單元1 小測驗 ----
export const UNIT1_QUIZ = [
  {
    id: 'q1',
    question: '下列哪一項最能說明「機器學習」與一般程式設計的核心差異？',
    options: [
      { key: 'A', text: '機器學習執行速度比較快' },
      { key: 'B', text: '機器學習由資料自動學習規律，而非由人工明確撰寫所有規則' },
      { key: 'C', text: '機器學習一定需要連接網際網路' },
      { key: 'D', text: '機器學習只能用在影像辨識' },
    ],
    correct: 'B',
    explanation: '機器學習的本質是「從資料中學習」，規律是由演算法從資料中萃取，而非工程師手動編寫 if-else。',
  },
  {
    id: 'q2',
    question: '以下哪個例子最符合「AI 的應用」（而非單純規則式程式）？',
    options: [
      { key: 'A', text: '計算薪水：底薪 + 加班費' },
      { key: 'B', text: '使用正規表達式驗證 Email 格式' },
      { key: 'C', text: '根據產品影像判斷是否有表面瑕疵' },
      { key: 'D', text: '按下按鈕將資料匯出為 PDF' },
    ],
    correct: 'C',
    explanation: '影像瑕疵辨識需要從大量資料學習「瑕疵特徵」，無法用固定規則完全描述，是 AI（深度學習）的典型應用。',
  },
  {
    id: 'q3',
    question: '關於 AI / ML / DL 的關係，下列哪個描述正確？',
    options: [
      { key: 'A', text: 'DL ⊃ ML ⊃ AI（DL 包含 ML 包含 AI）' },
      { key: 'B', text: 'AI ⊃ ML ⊃ DL（AI 包含 ML 包含 DL）' },
      { key: 'C', text: 'ML 與 DL 是完全獨立、無交集的技術' },
      { key: 'D', text: 'AI 就等於深度學習' },
    ],
    correct: 'B',
    explanation: 'AI 是最大範疇，ML 是 AI 的子集（資料驅動方法），DL 是 ML 的子集（多層神經網路）。AI ⊃ ML ⊃ DL。',
  },
];

// ---- F. 單元2-1：ML 流程排序 ----
export const ML_PIPELINE_STEPS = [
  {
    id: 'step1',
    order: 1,
    title: '問題定義',
    icon: '🎯',
    desc: '明確定義要解決的問題：預測什麼？分類還是回歸？成功指標是什麼？',
    industryExample: '例：要預測「焊接製程是否超規」（分類問題）或「預測明日耗電量」（回歸問題）。',
  },
  {
    id: 'step2',
    order: 2,
    title: '資料收集',
    icon: '📦',
    desc: '收集相關歷史資料，包含輸入特徵與目標標籤，確認資料來源與時間範圍。',
    industryExample: '例：收集過去2年的製程參數記錄、設備感測器資料、不良品標記。',
  },
  {
    id: 'step3',
    order: 3,
    title: '資料前處理',
    icon: '🔧',
    desc: '處理缺漏值、異常值、資料型態轉換、標準化/正規化、編碼類別變數。',
    industryExample: '例：補全缺漏的感測器讀值，將班別（早/中/夜）轉為數值，標準化溫度範圍。',
  },
  {
    id: 'step4',
    order: 4,
    title: '特徵工程',
    icon: '⚙️',
    desc: '選擇或建構有預測力的特徵，移除無關或高度相關的特徵，提升模型效果。',
    industryExample: '例：從原始時間序列建構「過去1小時平均震動值」、「溫度變化率」等衍生特徵。',
  },
  {
    id: 'step5',
    order: 5,
    title: '模型訓練',
    icon: '🏋️',
    desc: '選擇適合的演算法（隨機森林、XGBoost、神經網路等），用訓練資料擬合模型。',
    industryExample: '例：用70%資料訓練隨機森林模型，預測設備剩餘使用壽命（RUL）。',
  },
  {
    id: 'step6',
    order: 6,
    title: '驗證與評估',
    icon: '📊',
    desc: '用驗證集評估模型效能（準確率、F1、RMSE等），避免過擬合，調整超參數。',
    industryExample: '例：在留存的30%測試資料上評估精確率（Precision）與召回率（Recall）。',
  },
  {
    id: 'step7',
    order: 7,
    title: '部署與監控',
    icon: '🚀',
    desc: '將模型整合進生產系統，持續監控預測品質，資料漂移時重新訓練。',
    industryExample: '例：將預測模型部署於 MES 系統，每日自動執行預測並記錄結果。',
  },
];

// ---- G. 單元2-2：分類 vs 回歸 ----
export const CR_QUESTIONS = [
  {
    id: 'cr1',
    text: '預測明日產線總耗電量（單位：kWh）',
    correct: 'regression',
    reason: '輸出為連續數值（電量），屬於回歸問題。',
  },
  {
    id: 'cr2',
    text: '預測此工件是否需要返工（是 / 否）',
    correct: 'classification',
    reason: '輸出為二元類別（是/否），屬於分類問題。',
  },
  {
    id: 'cr3',
    text: '預測訂單交期將延遲幾天',
    correct: 'regression',
    reason: '輸出為天數（連續或離散數值），屬於回歸問題。',
  },
  {
    id: 'cr4',
    text: '判斷設備異常原因屬於哪一類（過熱 / 磨損 / 電氣故障 / 其他）',
    correct: 'classification',
    reason: '輸出為多個類別之一，屬於多分類問題。',
  },
  {
    id: 'cr5',
    text: '預測某工件的加工完成時間（分鐘）',
    correct: 'regression',
    reason: '輸出為連續時間數值，屬於回歸問題。',
  },
  {
    id: 'cr6',
    text: '判斷這批原料的等級（A級 / B級 / C級 / 不合格）',
    correct: 'classification',
    reason: '輸出為預定義的等級類別，屬於多分類問題。',
  },
  {
    id: 'cr7',
    text: '預測下一個月的設備維護成本（元）',
    correct: 'regression',
    reason: '輸出為金額（連續數值），屬於回歸問題。',
  },
  {
    id: 'cr8',
    text: '根據製程參數判斷產品是否通過出廠檢驗',
    correct: 'classification',
    reason: '輸出為通過/不通過（二元類別），屬於分類問題。',
  },
];

// ---- H. 單元2-3：資料型態配對 ----
export const DATA_MATCH_PAIRS = [
  {
    id: 'm1',
    dataType: '結構化表格資料（製程參數、良率、工時）',
    correctMethod: 'ml',
    options: ['rule', 'ml', 'dl'],
    optionLabels: { rule: '規則/統計', ml: 'ML 常見', dl: 'DL 常見' },
    reason: '結構化表格資料特徵明確，ML（隨機森林、XGBoost）通常效果好且可解釋性高。',
  },
  {
    id: 'm2',
    dataType: '產品表面影像（PCB、金屬零件、焊點）',
    correctMethod: 'dl',
    options: ['rule', 'ml', 'dl'],
    optionLabels: { rule: '規則/統計', ml: 'ML 常見', dl: 'DL 常見' },
    reason: '影像資料高維度，DL（CNN）能自動學習像素特徵，遠優於人工設計特徵。',
  },
  {
    id: 'm3',
    dataType: '設備運轉音頻（軸承聲音、馬達異音）',
    correctMethod: 'dl',
    options: ['rule', 'ml', 'dl'],
    optionLabels: { rule: '規則/統計', ml: 'ML 常見', dl: 'DL 常見' },
    reason: '語音/音訊屬非結構化資料，DL（CNN on Mel Spectrogram、RNN）是主流方法。',
  },
  {
    id: 'm4',
    dataType: '工單命名格式（固定欄位、格式規則）',
    correctMethod: 'rule',
    options: ['rule', 'ml', 'dl'],
    optionLabels: { rule: '規則/統計', ml: 'ML 常見', dl: 'DL 常見' },
    reason: '格式完全明確，正規表達式或 if-else 即可完整描述，不需要模型學習。',
  },
];

// ---- I. 單元2 小挑戰（工廠情境複選）----
export const FACTORY_CHALLENGE = {
  scenario: `你加入一家製造公司，負責推動 AI 導入。以下是現有資料：
  • 設備感測器：溫度、電流、震動（每秒 10 筆）
  • 不良品標記：有 / 無（由 QC 人員記錄）
  • 產品表面影像（已拍攝，解析度 1024×1024）
  • 班別、人員ID、工單資訊（結構化，完整度 85%）

  管理層說：「希望可以預測哪些工件會不良」`,
  question: '作為工程師，你會優先採取哪些行動？（可多選）',
  options: [
    {
      id: 'o1',
      text: '先整理資料欄位，了解缺漏值與異常值比例',
      isCorrect: true,
      feedback: '正確！資料品質是 ML 成敗的關鍵。了解缺漏值比例和資料分佈，才能評估可行性。',
    },
    {
      id: 'o2',
      text: '直接下載最大的預訓練模型開始訓練',
      isCorrect: false,
      feedback: '錯誤！大模型需要大量標記資料。未了解資料品質就訓練，容易浪費時間且效果差。',
    },
    {
      id: 'o3',
      text: '先明確定義目標：要預測哪種不良？哪個製程段？',
      isCorrect: true,
      feedback: '正確！問題定義是第一步。「預測不良品」涉及表格預測或影像辨識，需先釐清。',
    },
    {
      id: 'o4',
      text: '區分哪些是表格資料（感測器/工單），哪些是影像資料，分別評估方法',
      isCorrect: true,
      feedback: '正確！不同資料型態適合不同方法。表格→ML，影像→DL，分開評估才能選對工具。',
    },
    {
      id: 'o5',
      text: '評估不良品標記的品質與數量（標記是否準確？樣本是否夠多？）',
      isCorrect: true,
      feedback: '正確！監督式學習需要品質好的標記。標記不準確或樣本太少，模型學不到有用的東西。',
    },
    {
      id: 'o6',
      text: '先問：規則式先做能解決多少問題？再決定是否需要 ML/DL',
      isCorrect: true,
      feedback: '正確！工程思維！有些問題用規則就夠，不要過度複雜化。先評估規則式解方的可行性。',
    },
  ],
  correctIds: ['o1', 'o3', 'o4', 'o5', 'o6'],
  summary: `【關鍵觀念】
  好的 AI 導入不是從「選模型」開始，而是從「定義問題」和「了解資料」開始。
  ✅ 問題定義優先：要預測什麼？分類還是回歸？
  ✅ 資料盤點第一：有哪些資料？品質如何？缺漏多少？
  ✅ 方法要匹配：表格→ML，影像→DL，能用規則的先用規則
  ❌ 常見錯誤：直接訓練大模型、略過資料理解步驟`,
};

// ---- J. 總結快問快答 ----
export const SUMMARY_QUIZ = [
  {
    id: 'sq1',
    type: 'truefalse',
    question: 'AI 等於 ChatGPT，ChatGPT 就是所有 AI 技術的代表。',
    correct: 'false',
    explanation: 'ChatGPT 只是 AI 的一種應用（生成式 AI / LLM）。工廠中的良率預測、設備異常預警、影像瑕疵辨識都是 AI，但與 ChatGPT 截然不同。',
  },
  {
    id: 'sq2',
    type: 'single',
    question: '機器學習（ML）與一般程式設計最大的不同在於？',
    options: [
      { key: 'A', text: 'ML 執行速度更快' },
      { key: 'B', text: 'ML 的規律由資料學習而來，不需人工撰寫每一條規則' },
      { key: 'C', text: 'ML 一定需要大量資料，一般程式設計不需要資料' },
      { key: 'D', text: 'ML 只能解決分類問題' },
    ],
    correct: 'B',
    explanation: '核心差異：一般程式 = 人工寫規則；ML = 從資料中自動學習規律。',
  },
  {
    id: 'sq3',
    type: 'single',
    question: '若要預測「明日產線每小時耗電量」（連續數值），應優先考慮哪種問題類型？',
    options: [
      { key: 'A', text: '分類問題（Classification）' },
      { key: 'B', text: '回歸問題（Regression）' },
      { key: 'C', text: '聚類問題（Clustering）' },
      { key: 'D', text: '強化學習（Reinforcement Learning）' },
    ],
    correct: 'B',
    explanation: '預測連續數值（電量/金額/時間/溫度）= 回歸；預測類別（是/否、A/B/C級）= 分類。',
  },
  {
    id: 'sq4',
    type: 'truefalse',
    question: '深度學習（DL）適用於所有類型的資料，效果一定比傳統 ML 好。',
    correct: 'false',
    explanation: '對結構化表格資料，DL 不一定優於 XGBoost 或隨機森林。DL 特別擅長影像、語音、文字等非結構化資料，且通常需要更多資料量與運算資源。',
  },
  {
    id: 'sq5',
    type: 'single',
    question: 'AI 導入製造業時，工程師最應該優先做的事是？',
    options: [
      { key: 'A', text: '直接選一個最強大的深度學習模型開始訓練' },
      { key: 'B', text: '購買最好的 GPU 伺服器' },
      { key: 'C', text: '先定義問題目標，再了解資料品質與可用性' },
      { key: 'D', text: '複製其他公司的 AI 解決方案直接套用' },
    ],
    correct: 'C',
    explanation: '「垃圾進，垃圾出（GIGO）」—— 問題定義不清楚、資料品質不好，再強的模型也無濟於事。正確順序：定義問題 → 盤點資料 → 選擇方法 → 訓練模型。',
  },
];
