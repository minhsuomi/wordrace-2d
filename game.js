(() => {
  // ===== DOM Elements =====
  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");

  const scoreVal = document.getElementById("scoreVal");
  const streakVal = document.getElementById("streakVal");
  const progressVal = document.getElementById("progressVal");
  const timerBadge = document.getElementById("timerBadge");
  const speedBadge = document.getElementById("speedBadge");
  const shieldPill = document.getElementById("shieldPill");
  const livesBox = document.getElementById("livesBox");
  const viewToggleBtn = document.getElementById("viewToggleBtn");
  const settingsBtn = document.getElementById("settingsBtn");
  const bgmBtn = document.getElementById("bgmBtn");
  const ttsBtn = document.getElementById("ttsBtn");
  const soundBtn = document.getElementById("soundBtn");
  const pauseBtn = document.getElementById("pauseBtn");

  const qTypeBadge = document.getElementById("qTypeBadge");
  const qLevel = document.getElementById("qLevel");
  const qTopic = document.getElementById("qTopic");
  const examModeBadge = document.getElementById("examModeBadge");
  const bookmarkQBtn = document.getElementById("bookmarkQBtn");
  const ttsSpeedCycleBtn = document.getElementById("ttsSpeedCycleBtn");
  const hintBtn = document.getElementById("hintBtn");
  const readingReadyBtn = document.getElementById("readingReadyBtn");
  const replayTtsBtn = document.getElementById("replayTtsBtn");
  const questionBanner = document.querySelector(".question-banner");
  const qSentence = document.getElementById("qSentence");
  const qHint = document.getElementById("qHint");
  const qFeedback = document.getElementById("qFeedback");
  const qTranslation = document.getElementById("qTranslation");

  // Overlays
  const menuOverlay = document.getElementById("menuOverlay");
  const accountOverlay = document.getElementById("accountOverlay");
  const garageOverlay = document.getElementById("garageOverlay");
  const setup2pOverlay = document.getElementById("setup2pOverlay");
  const closeSetup2pBtn = document.getElementById("closeSetup2pBtn");
  const cancelSetup2pBtn = document.getElementById("cancelSetup2pBtn");
  const confirmStart2pBtn = document.getElementById("confirmStart2pBtn");
  const p2TypeSelect = document.getElementById("p2TypeSelect");
  const p2LevelSelect = document.getElementById("p2LevelSelect");
  const p2CountSelect = document.getElementById("p2CountSelect");
  const p2SpeedSelect = document.getElementById("p2SpeedSelect");
  const studioOverlay = document.getElementById("studioOverlay");
  const flashcardOverlay = document.getElementById("flashcardOverlay");
  const bookmarksOverlay = document.getElementById("bookmarksOverlay");
  const settingsOverlay = document.getElementById("settingsOverlay");
  const weakOverlay = document.getElementById("weakOverlay");
  const statsOverlay = document.getElementById("statsOverlay");
  const boardOverlay = document.getElementById("boardOverlay");
  const pauseOverlay = document.getElementById("pauseOverlay");
  const resultOverlay = document.getElementById("resultOverlay");

  // Menu controls
  const openAccountBtn = document.getElementById("openAccountBtn");
  const menuAvatar = document.getElementById("menuAvatar");
  const menuUserName = document.getElementById("menuUserName");
  const menuBestScore = document.getElementById("menuBestScore");
  const menuLifetimeXp = document.getElementById("menuLifetimeXp");
  const menuHeaderBadges = document.getElementById("menuHeaderBadges");
  const menuHeaderBadgesBtn = document.getElementById("menuHeaderBadgesBtn");
  const menuBestStreak = document.getElementById("menuBestStreak");
  const menuDailyStreak = document.getElementById("menuDailyStreak");
  const menuTotalPoints = document.getElementById("menuTotalPoints");
  const dailyGoalText = document.getElementById("dailyGoalText");
  const dailyGoalFill = document.getElementById("dailyGoalFill");
  const recommendedActionBtn = document.getElementById("recommendedActionBtn");
  const gameModeSelect = document.getElementById("gameModeSelect");
  const exerciseTypeSelect = document.getElementById("exerciseTypeSelect");
  const levelSelect = document.getElementById("levelSelect");
  const topicSelect = document.getElementById("topicSelect");
  const speedSelect = document.getElementById("speedSelect");
  const countField = document.getElementById("countField");
  const countSelect = document.getElementById("countSelect");
  const raceSpeedSelect = document.getElementById("raceSpeedSelect");
  const raceThemeSelect = document.getElementById("raceThemeSelect");
  const menuTabStudy = document.getElementById("menuTabStudy");
  const menuTabRace = document.getElementById("menuTabRace");
  const menuTabOther = document.getElementById("menuTabOther");
  const menuPaneStudy = document.getElementById("menuPaneStudy");
  const menuPaneRace = document.getElementById("menuPaneRace");
  const menuPaneOther = document.getElementById("menuPaneOther");
  const stageRoadmap = document.getElementById("stageRoadmap");
  const stageMissionList = document.getElementById("stageMissionList");
  const totalStarsVal = document.getElementById("totalStarsVal");
  const startPracticeBtn = document.getElementById("startPracticeBtn");
  const startRaceBtn = document.getElementById("startRaceBtn");
  const start2pBtn = document.getElementById("start2pBtn");
  const startDailyBtn = document.getElementById("startDailyBtn");
  const startWarmupBtn = document.getElementById("startWarmupBtn");
  const startPlacementBtn = document.getElementById("startPlacementBtn");
  const openBookmarksBtn = document.getElementById("openBookmarksBtn");
  const bookmarkCountLabel = document.getElementById("bookmarkCountLabel");
  const closeBookmarksBtn = document.getElementById("closeBookmarksBtn");
  const bookmarksList = document.getElementById("bookmarksList");
  const practiceBookmarksBtn = document.getElementById("practiceBookmarksBtn");
  const clearBookmarksBtn = document.getElementById("clearBookmarksBtn");
  const placementCard = document.getElementById("placementCard");
  const placementScale = document.getElementById("placementScale");
  const placementSkills = document.getElementById("placementSkills");
  const placementAdvice = document.getElementById("placementAdvice");
  const resultStatsBtn = document.getElementById("resultStatsBtn");
  const nextStageBtn = document.getElementById("nextStageBtn");
  const menuFilterWarn = document.getElementById("menuFilterWarn");
  const practiceEconomyNote = document.getElementById("practiceEconomyNote");
  const openStudioBtn = document.getElementById("openStudioBtn");
  const openGarageBtn = document.getElementById("openGarageBtn");
  const openGarageFromCoinBtn = document.getElementById("openGarageFromCoinBtn");
  const garageAffordDot = document.getElementById("garageAffordDot");
  const startHardcoreBtn = document.getElementById("startHardcoreBtn");
  const openFlashcardBtn = document.getElementById("openFlashcardBtn");
  const closeFlashcardBtn = document.getElementById("closeFlashcardBtn");
  const fcCounter = document.getElementById("fcCounter");
  const fcCard = document.getElementById("fcCard");
  const fcBadge = document.getElementById("fcBadge");
  const fcFront = document.getElementById("fcFront");
  const fcBack = document.getElementById("fcBack");
  const fcPrevBtn = document.getElementById("fcPrevBtn");
  const fcSpeakBtn = document.getElementById("fcSpeakBtn");
  const fcBookmarkBtn = document.getElementById("fcBookmarkBtn");
  const fcMasteredBtn = document.getElementById("fcMasteredBtn");
  const fcAutoReadChk = document.getElementById("fcAutoReadChk");
  const fcNextBtn = document.getElementById("fcNextBtn");
  const fcStartRaceBtn = document.getElementById("fcStartRaceBtn");
  const themeSelect = document.getElementById("themeSelect");
  const bgmStyleSelect = document.getElementById("bgmStyleSelect");
  const dailyGoalSelect = document.getElementById("dailyGoalSelect");
  const openWeakBtn = document.getElementById("openWeakBtn");
  const openStatsBtn = document.getElementById("openStatsBtn");
  const openBoardBtn = document.getElementById("openBoardBtn");
  const deckSourceLabel = document.getElementById("deckSourceLabel");
  const weakCountLabel = document.getElementById("weakCountLabel");

  // Account modal
  const authView = document.getElementById("authView");
  const profileView = document.getElementById("profileView");
  const tabLoginBtn = document.getElementById("tabLoginBtn");
  const tabRegisterBtn = document.getElementById("tabRegisterBtn");
  const regNameRow = document.getElementById("regNameRow");
  const accDisplayName = document.getElementById("accDisplayName");
  const accUsername = document.getElementById("accUsername");
  const accPassword = document.getElementById("accPassword");
  const accStatus = document.getElementById("accStatus");
  const authSubmitBtn = document.getElementById("authSubmitBtn");
  const closeAccountBtn = document.getElementById("closeAccountBtn");
  const profDisplayName = document.getElementById("profDisplayName");
  const profUsername = document.getElementById("profUsername");
  const profBest = document.getElementById("profBest");
  const profTotal = document.getElementById("profTotal");
  const profGames = document.getElementById("profGames");
  const editDisplayNameInput = document.getElementById("editDisplayNameInput");
  const saveDisplayNameBtn = document.getElementById("saveDisplayNameBtn");
  const exportProfileBtn = document.getElementById("exportProfileBtn");
  const importProfileInput = document.getElementById("importProfileInput");
  const resetCampaignBtn = document.getElementById("resetCampaignBtn");
  const profileStatus = document.getElementById("profileStatus");
  const logoutBtn = document.getElementById("logoutBtn");
  const closeProfileBtn = document.getElementById("closeProfileBtn");

  // Garage modal
  const garagePointsVal = document.getElementById("garagePointsVal");
  const carSelector = document.getElementById("carSelector");
  const menuBadges = document.getElementById("menuBadges");
  const closeGarageBtn = document.getElementById("closeGarageBtn");
  const closeGarageXBtn = document.getElementById("closeGarageXBtn");
  const garageTabBody = document.getElementById("garageTabBody");
  const garageTabColor = document.getElementById("garageTabColor");
  const garageTabTrail = document.getElementById("garageTabTrail");
  const garageTabItems = document.getElementById("garageTabItems");
  const garageTabBadge = document.getElementById("garageTabBadge");
  const garagePaneBody = document.getElementById("garagePaneBody");
  const garagePaneColor = document.getElementById("garagePaneColor");
  const garagePaneTrail = document.getElementById("garagePaneTrail");
  const garagePaneItems = document.getElementById("garagePaneItems");
  const garagePaneBadge = document.getElementById("garagePaneBadge");
  const shopItemsSelector = document.getElementById("shopItemsSelector");
  const placementCreditsLabel = document.getElementById("placementCreditsLabel");
  const carBodySelector = document.getElementById("carBodySelector");

  // Studio modal
  const closeStudioBtn = document.getElementById("closeStudioBtn");
  const deckLibrarySelect = document.getElementById("deckLibrarySelect");
  const newDeckBtn = document.getElementById("newDeckBtn");
  const deleteDeckBtn = document.getElementById("deleteDeckBtn");
  const studioTabEdit = document.getElementById("studioTabEdit");
  const studioTabImport = document.getElementById("studioTabImport");
  const studioEditPane = document.getElementById("studioEditPane");
  const studioImportPane = document.getElementById("studioImportPane");
  const stType = document.getElementById("stType");
  const stLevel = document.getElementById("stLevel");
  const stSentence = document.getElementById("stSentence");
  const stChoices = [document.getElementById("stC0"), document.getElementById("stC1"), document.getElementById("stC2")];
  const stTopic = document.getElementById("stTopic");
  const stTranslation = document.getElementById("stTranslation");
  const stExplanation = document.getElementById("stExplanation");
  const stSaveQBtn = document.getElementById("stSaveQBtn");
  const stCancelEditBtn = document.getElementById("stCancelEditBtn");
  const studioStatus = document.getElementById("studioStatus");
  const stSearchInput = document.getElementById("stSearchInput");
  const stFilterType = document.getElementById("stFilterType");
  const stFilterLevel = document.getElementById("stFilterLevel");
  const studioQuestionList = document.getElementById("studioQuestionList");
  const deckNameInput = document.getElementById("deckNameInput");
  const importFileInput = document.getElementById("importFileInput");
  const importTextarea = document.getElementById("importTextarea");
  const importStatus = document.getElementById("importStatus");
  const dlXlsTplBtn = document.getElementById("dlXlsTplBtn");
  const exportDeckXlsBtn = document.getElementById("exportDeckXlsBtn");
  const exportQuizXlsBtn = document.getElementById("exportQuizXlsBtn");
  const dlJsonTplBtn = document.getElementById("dlJsonTplBtn");
  const shareDeckBtn = document.getElementById("shareDeckBtn");
  const saveImportBtn = document.getElementById("saveImportBtn");
  const resetDeckBtn = document.getElementById("resetDeckBtn");

  // Settings / Weak / Stats / Board / Pause / Result
  const sfxVolRange = document.getElementById("sfxVolRange");
  const bgmVolRange = document.getElementById("bgmVolRange");
  const ttsRateRange = document.getElementById("ttsRateRange");
  const qFontSizeSelect = document.getElementById("qFontSizeSelect");
  const trailSelector = document.getElementById("trailSelector");
  const sfxVolLabel = document.getElementById("sfxVolLabel");
  const bgmVolLabel = document.getElementById("bgmVolLabel");
  const ttsRateLabel = document.getElementById("ttsRateLabel");
  const testTtsBtn = document.getElementById("testTtsBtn");
  const closeSettingsBtn = document.getElementById("closeSettingsBtn");

  const weakList = document.getElementById("weakList");
  const weakFilterType = document.getElementById("weakFilterType");
  const weakFilterLevel = document.getElementById("weakFilterLevel");
  const practiceWeakBtn = document.getElementById("practiceWeakBtn");
  const clearWeakBtn = document.getElementById("clearWeakBtn");
  const closeWeakBtn = document.getElementById("closeWeakBtn");
  const topicChart = document.getElementById("topicChart");
  const cefrSummaryBox = document.getElementById("cefrSummaryBox");
  const cefrRecommendation = document.getElementById("cefrRecommendation");
  const tabCefrLevels = document.getElementById("tabCefrLevels");
  const tabCefrTypes = document.getElementById("tabCefrTypes");
  const tabCefrTopics = document.getElementById("tabCefrTopics");
  const tabCefrHistory = document.getElementById("tabCefrHistory");
  const exportCefrReportBtn = document.getElementById("exportCefrReportBtn");
  const clearTopicStatsBtn = document.getElementById("clearTopicStatsBtn");
  const closeStatsBtn = document.getElementById("closeStatsBtn");
  const leaderboardList = document.getElementById("leaderboardList");
  const closeBoardBtn = document.getElementById("closeBoardBtn");
  const closeBoardXBtn = document.getElementById("closeBoardXBtn");

  const resumeBtn = document.getElementById("resumeBtn");
  const bookmarkFromPauseBtn = document.getElementById("bookmarkFromPauseBtn");
  const restartFromPauseBtn = document.getElementById("restartFromPauseBtn");
  const menuFromPauseBtn = document.getElementById("menuFromPauseBtn");
  const retryWrongBtn = document.getElementById("retryWrongBtn");
  const flashWrongBtn = document.getElementById("flashWrongBtn");
  const exportCardPngBtn = document.getElementById("exportCardPngBtn");
  const exportReportBtn = document.getElementById("exportReportBtn");
  const playAgainBtn = document.getElementById("playAgainBtn");
  const backMenuBtn = document.getElementById("backMenuBtn");
  const resultBadge = document.getElementById("resultBadge");
  const resultTitle = document.getElementById("resultTitle");
  const newRecordBanner = document.getElementById("newRecordBanner");
  const autoSavedNote = document.getElementById("autoSavedNote");
  const finalScore = document.getElementById("finalScore");
  const finalScoreLbl = document.getElementById("finalScoreLbl");
  const finalCorrect = document.getElementById("finalCorrect");
  const finalBestStreak = document.getElementById("finalBestStreak");
  const resultBestScore = document.getElementById("resultBestScore");
  const resultBestStreak = document.getElementById("resultBestStreak");
  const resultBadgesWrap = document.getElementById("resultBadgesWrap");
  const resultBadges = document.getElementById("resultBadges");
  const saveScoreBox = document.getElementById("saveScoreBox");
  const playerNameInput = document.getElementById("playerNameInput");
  const saveScoreBtn = document.getElementById("saveScoreBtn");
  const reviewWrap = document.getElementById("reviewWrap");
  const reviewList = document.getElementById("reviewList");

  const controls1p = document.getElementById("controls1p");
  const controls2p = document.getElementById("controls2p");
  const btnLeft = document.getElementById("btnLeft");
  const btnSlow = document.getElementById("btnSlow");
  const btnFast = document.getElementById("btnFast");
  const btnRight = document.getElementById("btnRight");
  const btnP1Left = document.getElementById("btnP1Left");
  const btnP1Right = document.getElementById("btnP1Right");
  const btnP2Left = document.getElementById("btnP2Left");
  const btnP2Right = document.getElementById("btnP2Right");

  // ===== Constants & Storage Keys =====
  const MAX_LIVES = 3;
  const BASE_POINTS = 10;
  const WRONG_PENALTY = 5;
  const HAZARD_PENALTY = 5;
  const SPEED_BONUS = 5;
  const TIMED_SECONDS = 60;
  const FEEDBACK_DURATION = 1.25;

  const STORAGE_ACCOUNTS_KEY = "wordrace_accounts_v1";
  const STORAGE_CURRENT_USER_KEY = "wordrace_current_user_v1";
  const STORAGE_GUEST_DATA_KEY = "wordrace_guest_profile_v1";
  const STORAGE_DECKS_KEY = "wordrace_decks_v1";
  const STORAGE_ACTIVE_DECK_KEY = "wordrace_active_deck_v1";
  const STORAGE_PREFS_KEY = "wordrace_prefs_v1";
  const STORAGE_BOARD_KEY = "wordrace_leaderboard_v1";

  const TYPE_LABELS = {
    fill: "Điền từ",
    synonym: "Đồng/Trái nghĩa",
    translate: "Dịch nghĩa",
    error: "Tìm lỗi sai",
    spelling: "Chính tả",
    collocation: "Ghép cụm từ",
    dialogue: "Giao tiếp",
    reading: "Đọc hiểu"
  };

  const RACE_THEMES = {
    ALL: "CEFR chuẩn",
    daily: "Đời sống",
    travel: "Du lịch",
    work: "Công việc",
    academic: "Học thuật"
  };

  // Phạm vi cấp độ tự nhiên của từng chuyên đề (bám sát độ dày dữ liệu thật, tránh bù câu lạc đề)
  const THEME_LEVEL_MAP = {
    ALL: ["A1", "A2", "B1", "B2", "C1", "C2"],
    daily: ["A1", "A2", "B1", "B2", "C1", "C2"],
    travel: ["A1", "A2", "B1", "B2"],
    work: ["A2", "B1", "B2", "C1", "C2"],
    academic: ["B1", "B2", "C1", "C2"]
  };

  function isLevelInTheme(level, themeKey = state.campaignTheme || "ALL") {
    const allowed = THEME_LEVEL_MAP[themeKey] || THEME_LEVEL_MAP.ALL;
    return allowed.includes(level);
  }

  const LEVEL_MISSIONS = [
    { key: "grammar", name: "Ngữ pháp", desc: "Điền từ & Tìm lỗi sai (gồm chuẩn QT)", types: ["fill", "error"] },
    { key: "vocab", name: "Từ vựng", desc: "Đồng/Trái nghĩa & Dịch (gồm chuẩn QT)", types: ["synonym", "translate"] },
    { key: "spell", name: "Chính tả", desc: "Spelling & Collocation (gồm chuẩn QT)", types: ["spelling", "collocation"] },
    { key: "comm", name: "Đọc & GT", desc: "Hội thoại & Đọc hiểu (gồm chuẩn QT)", types: ["dialogue", "reading"] },
    { key: "listen", name: "Nghe", desc: "Nghe từ/câu/hội thoại & chọn đáp án", types: ["fill", "dialogue", "collocation", "translate"], isListeningMission: true },
    { key: "test", name: "Thi cấp", desc: "Tổng hợp 8 dạng • Đạt ≥75% để qua level", types: ["ALL"], isLevelTest: true }
  ];

  const LEVEL_TEST_REWARDS = { A1: 200, A2: 300, B1: 400, B2: 600, C1: 800, C2: 1200 };
  const LEVEL_POINT_MULT = { A1: 0.6, A2: 0.85, B1: 1.1, B2: 1.4, C1: 1.8, C2: 2.3 };

  function isPointEarningMode() {
    // Mọi chế độ chơi đơn đều có điểm tích lũy (trừ Thi xếp lớp Placement và 2 người chơi)
    return state.gameMode !== "placement" && state.gameMode !== "2p";
  }

  function computeEarnedPoints() {
    if (!isPointEarningMode() || state.score <= 0) return { points: 0, note: "" };
    let lvl = "A1";
    let modeMult = 0.35;
    let label = "Tự chọn (0.35×)";
    if (state.isCampaignRace) {
      lvl = RACE_STAGES[state.campaignStageIdx] ? RACE_STAGES[state.campaignStageIdx].level : "A1";
      const alreadyDone = isMissionDone(state.campaignStageIdx, state.campaignMissionIdx, state.campaignTheme);
      if (state.isLevelTest) {
        modeMult = alreadyDone ? 0.45 : 1.2;
        label = alreadyDone ? "Ôn lại Thi cấp (0.45×)" : "Thi cấp (1.2×)";
      } else if (alreadyDone) {
        modeMult = 0.35;
        label = "Cày lại bài đã qua (0.35×)";
      } else {
        modeMult = 1.0;
        label = "Đua bài mới (1.0×)";
      }
    } else if (state.gameMode === "hardcore") {
      lvl = CEFR_LEVELS[Math.max(0, getPassedTestLevelIdx())] || "A1";
      modeMult = 1.3;
      label = "Sinh tồn (1.3×)";
    } else if (state.gameMode === "daily") {
      lvl = CEFR_LEVELS[Math.max(0, getPassedTestLevelIdx())] || "A1";
      modeMult = 1.0;
      label = "Hôm nay (1.0×)";
    } else {
      const selLvl = levelSelect ? levelSelect.value : "A1";
      lvl = CEFR_LEVELS.includes(selLvl) ? selLvl : (CEFR_LEVELS[Math.max(0, getPassedTestLevelIdx())] || "A1");
    }
    const lvlMult = LEVEL_POINT_MULT[lvl] || 0.6;
    const points = Math.max(1, Math.round(state.score * lvlMult * modeMult));
    return { points, note: `⭐ +${points} XP • 💰 +${points} Xu (${lvl} ${lvlMult}× • ${label})` };
  }

  const RACE_STAGES = [
    { level: "A1", name: "Màn 1", count: 10 },
    { level: "A2", name: "Màn 2", count: 12 },
    { level: "B1", name: "Màn 3", count: 14 },
    { level: "B2", name: "Màn 4", count: 15 },
    { level: "C1", name: "Màn 5", count: 16 },
    { level: "C2", name: "Màn 6", count: 18 }
  ];

  const CEFR_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];
  const CEFR_DESC = {
    A1: "Căn bản — hiểu & dùng câu quen thuộc hàng ngày.",
    A2: "Sơ cấp — giao tiếp các tình huống đơn giản, thì cơ bản.",
    B1: "Trung cấp — nắm chắc ngữ pháp nền tảng & giao tiếp tự tin.",
    B2: "Khá — sử dụng linh hoạt cấu trúc phức, collocations & thành ngữ.",
    C1: "Cao cấp — làm chủ đảo ngữ, giả định thức & từ vựng học thuật.",
    C2: "Thành thạo — phản xạ sắc bén, thành ngữ nâng cao như bản xứ."
  };

  const SPEED_PRESETS = {
    slow: { base: 56, step: 3, max: 96 },
    normal: { base: 78, step: 6, max: 148 },
    fast: { base: 108, step: 8, max: 196 }
  };

  const CAR_BODIES = [
    { id: "sedan", name: "Sedan Phổ thông", desc: "Cân đối, dễ điều khiển", cost: 0 },
    { id: "sport", name: "Siêu xe Coupe", desc: "Mũi nhọn, cánh gió lớn", cost: 1200 },
    { id: "f1", name: "Xe đua F1", desc: "Bánh hở khí động học", cost: 2500 },
    { id: "suv", name: "SUV Địa hình", desc: "Khung gầm cao, giá nóc", cost: 3500 },
    { id: "cyber", name: "Cyber GT", desc: "Thiết kế tương lai Neon", cost: 5500 }
  ];

  const CAR_SKINS = [
    { id: "classic", name: "Đỏ Cổ điển", cost: 0, body: "#ef4444", border: "#991b1b", roof: "#b91c1c", stripe: "rgba(255,255,255,0.85)" },
    { id: "blue", name: "Xanh Đại dương", cost: 500, body: "#2563eb", border: "#1e3a8a", roof: "#1d4ed8", stripe: "#93c5fd" },
    { id: "emerald", name: "Xanh Ngọc bích", cost: 1200, body: "#10b981", border: "#065f46", roof: "#059669", stripe: "#a7f3d0" },
    { id: "gold", name: "Vàng Ánh kim", cost: 2000, body: "#f59e0b", border: "#92400e", roof: "#d97706", stripe: "#fef08a" },
    { id: "violet", name: "Tím Hoàng gia", cost: 3200, body: "#8b5cf6", border: "#4c1d95", roof: "#7c3aed", stripe: "#ddd6fe" },
    { id: "crimson", name: "Đỏ Carbon", cost: 4000, body: "#be123c", border: "#4c0519", roof: "#0f172a", stripe: "#fb7185" },
    { id: "police", name: "Cảnh sát (Đèn chớp)", cost: 5000, body: "#1e293b", border: "#0f172a", roof: "#f8fafc", stripe: "#f8fafc", police: true },
    { id: "galaxy", name: "Đen Galaxy Neon", cost: 6500, body: "#0f172a", border: "#38bdf8", roof: "#312e81", stripe: "#22d3ee" }
  ];

  const TRAIL_STYLES = [
    { id: "default", name: "Mặc định", desc: "Vệt lốp mờ nhẹ", cost: 0, color: "#475569" },
    { id: "smoke", name: "Khói trắng", desc: "Làn khói drift mềm", cost: 400, color: "linear-gradient(90deg,#cbd5e1,#f8fafc,#94a3b8)" },
    { id: "fire", name: "Lửa rực", desc: "Vệt lửa cam vàng", cost: 800, color: "linear-gradient(90deg,#dc2626,#f97316,#facc15)" },
    { id: "ice", name: "Băng tuyết", desc: "Tia băng xanh mát", cost: 1500, color: "linear-gradient(90deg,#0284c7,#38bdf8,#e0f2fe)" },
    { id: "neon", name: "Neon Điện tử", desc: "Ánh xanh tím cyberpunk", cost: 2200, color: "linear-gradient(90deg,#22d3ee,#818cf8,#e879f9)" },
    { id: "star", name: "Sao vàng", desc: "Lấp lánh ánh kim", cost: 2800, color: "linear-gradient(90deg,#eab308,#fef08a,#f59e0b)" },
    { id: "sakura", name: "Cánh hoa đào", desc: "Sắc hồng bay nhẹ", cost: 3600, color: "linear-gradient(90deg,#f472b6,#fbcfe8,#fb7185)" },
    { id: "rainbow", name: "Cầu vồng", desc: "7 sắc rực rỡ", cost: 4500, color: "linear-gradient(90deg,#ef4444,#f59e0b,#22c55e,#3b82f6,#a855f7)" }
  ];

  const BADGE_DEFS = [
    { id: "first_win", icon: "🏁", label: "Chiến thắng đầu tiên", desc: "Hoàn thành 1 bài đua" },
    { id: "streak5", icon: "🔥", label: "Chuỗi 10 đúng", desc: "Trả lời đúng 10 câu liên tiếp" },
    { id: "streak20", icon: "🌋", label: "Chuỗi 20 bất bại", desc: "Trả lời đúng 20 câu liên tiếp" },
    { id: "perfect", icon: "💯", label: "Hoàn hảo (≥10 câu)", desc: "Không sai câu nào cả ván" },
    { id: "speedster", icon: "⚡", label: "Tốc độ (10 lần)", desc: "Đạt 10 Speed Bonus trong 1 ván" },
    { id: "collector", icon: "🎒", label: "Sưu tầm (10 món)", desc: "Ăn 10 vật phẩm trong 1 ván" },
    { id: "shield_save", icon: "🛡️", label: "Thoát hiểm (3 lần)", desc: "Dùng khiên đỡ 3 lần trong 1 ván" },
    { id: "star3", icon: "🌟", label: "3 Sao (≥10 câu)", desc: "Đạt 3 sao ở bài ≥10 câu" },
    { id: "daily7", icon: "📅", label: "Kỷ luật 7 ngày", desc: "Duy trì chuỗi ngày 7 ngày" },
    { id: "hardcore500", icon: "💀", label: "Sinh tồn 500đ", desc: "Đạt ≥500đ chế độ Sinh tồn" },
    { id: "all_a1_b1", icon: "📘", label: "Nền tảng vững", desc: "Qua Thi cấp B1 trở lên" },
    { id: "level_b2", icon: "🎓", label: "Chinh phục C1", desc: "Hoàn thành cả 6 bài cấp C1" },
    { id: "placement_c1", icon: "🧠", label: "Bậc thầy C2", desc: "Đạt C2 ở bài Sát hạch" },
    { id: "rich_garage", icon: "💎", label: "Nhà sưu tập Garage", desc: "Sở hữu ≥3 vật phẩm đã mua" }
  ];

  const BIOMES = [
    { name: "Đồng cỏ", icon: "🌿", bg: "#1f6f50", stripe: "#1a5f44", road: "#1f2937", curbA: "#e11d48", curbB: "#f8fafc", dash: "rgba(241, 245, 249, 0.55)" },
    { name: "Bãi biển", icon: "🏖️", bg: "#c9b086", stripe: "#bc9f72", road: "#334155", curbA: "#0ea5e9", curbB: "#f8fafc", dash: "rgba(248, 250, 252, 0.62)" },
    { name: "Sa mạc", icon: "🏜️", bg: "#b4602c", stripe: "#9e5123", road: "#292524", curbA: "#f59e0b", curbB: "#fef3c7", dash: "rgba(254, 243, 199, 0.62)" },
    { name: "Phố đêm", icon: "🌃", bg: "#0b1120", stripe: "#111827", road: "#1e293b", curbA: "#38bdf8", curbB: "#818cf8", dash: "rgba(165, 180, 252, 0.65)" }
  ];

  // ===== Storage Helpers =====
  function readJson(key, fallback) {
    try { const raw = localStorage.getItem(key); if (raw) return JSON.parse(raw); } catch (_) {}
    return fallback;
  }
  function writeJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (_) {}
  }
  function emptyProfile() {
    return {
      stats: { bestScore: 0, bestStreak: 0, hardcoreBest: 0, gamesPlayed: 0, totalPoints: 0, lifetimePoints: 0, comprehensiveCredits: 2, dailyStreak: 0, lastDailyDate: "", dailyAnswered: 0, dailyAnsweredDate: "", dailyGoal: 20, dailyGoalRewardedDate: "", adaptiveLevel: 0, maxUnlockedStage: 0, completedMissions: {}, missionStars: {}, recentMissionSentences: {}, themeProgress: {}, placementLevel: "", unlockedBodies: ["sedan"], selectedBody: "sedan", unlockedCars: ["classic"], selectedCar: "classic", unlockedTrails: ["default"], selectedTrail: "default" },
      badges: {},
      weakMap: {},
      qStats: {},
      reviewSchedule: {},
      bookmarks: [],
      topicStats: {},
      cefrStats: {},
      typeStats: {},
      history: []
    };
  }
  function hashPw(pw) {
    // Simple deterministic local hash (demo offline storage only)
    let h = 2166136261;
    const s = "wr2d:" + String(pw);
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0).toString(36);
  }
  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  function seededRandom(seed) {
    let s = seed % 2147483647; if (s <= 0) s += 2147483646;
    return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  }

  // ===== Load Accounts & State =====
  const accounts = readJson(STORAGE_ACCOUNTS_KEY, {});
  if (accounts.admin && accounts.admin.isAdmin) {
    delete accounts.admin;
    writeJson(STORAGE_ACCOUNTS_KEY, accounts);
  }
  let currentUsername = localStorage.getItem(STORAGE_CURRENT_USER_KEY) || "";
  if (currentUsername && !accounts[currentUsername]) currentUsername = "";

  function loadActiveProfile() {
    const src = currentUsername ? accounts[currentUsername].data : readJson(STORAGE_GUEST_DATA_KEY, null);
    const base = emptyProfile();
    if (!src) return base;
    const mergedStats = Object.assign(base.stats, src.stats || {});
    if (mergedStats.lifetimePoints === undefined || mergedStats.lifetimePoints === null) {
      mergedStats.lifetimePoints = Number(mergedStats.totalPoints) || 0;
    }
    if (mergedStats.comprehensiveCredits === undefined || mergedStats.comprehensiveCredits === null) {
      mergedStats.comprehensiveCredits = 2;
    }
    return {
      stats: mergedStats,
      badges: src.badges || {},
      weakMap: src.weakMap || {},
      qStats: src.qStats || {},
      reviewSchedule: src.reviewSchedule || {},
      bookmarks: Array.isArray(src.bookmarks) ? src.bookmarks : [],
      topicStats: src.topicStats || {},
      cefrStats: src.cefrStats || {},
      typeStats: src.typeStats || {},
      history: Array.isArray(src.history) ? src.history : []
    };
  }

  let _persistTimer = null;
  function flushPersistProfile() {
    if (_persistTimer) { clearTimeout(_persistTimer); _persistTimer = null; }
    const payload = {
      stats: state.stats,
      badges: state.badges,
      weakMap: state.weakMap,
      qStats: state.qStats,
      reviewSchedule: state.reviewSchedule,
      bookmarks: state.bookmarks,
      topicStats: state.topicStats,
      cefrStats: state.cefrStats,
      typeStats: state.typeStats,
      history: state.history
    };
    if (currentUsername && accounts[currentUsername]) {
      accounts[currentUsername].data = payload;
      writeJson(STORAGE_ACCOUNTS_KEY, accounts);
    } else {
      writeJson(STORAGE_GUEST_DATA_KEY, payload);
    }
  }
  function persistActiveProfile(immediate = false) {
    if (immediate) { flushPersistProfile(); return; }
    if (_persistTimer) return;
    _persistTimer = setTimeout(flushPersistProfile, 300);
  }
  window.addEventListener("beforeunload", flushPersistProfile);

  const savedPrefs = readJson(STORAGE_PREFS_KEY, {});
  const VALID_PRACTICE_MODES = ["classic", "exam", "listening", "timed", "hardcore", "endless"];
  if (savedPrefs.gameMode && VALID_PRACTICE_MODES.includes(savedPrefs.gameMode)) gameModeSelect.value = savedPrefs.gameMode;
  else gameModeSelect.value = "classic";
  if (savedPrefs.exerciseType) exerciseTypeSelect.value = savedPrefs.exerciseType;
  if (savedPrefs.speed && SPEED_PRESETS[savedPrefs.speed]) {
    speedSelect.value = savedPrefs.speed;
    raceSpeedSelect.value = savedPrefs.speed;
  }
  if (savedPrefs.level && savedPrefs.level !== "adaptive") levelSelect.value = savedPrefs.level;
  if (savedPrefs.count) countSelect.value = savedPrefs.count;

  const initialProfile = loadActiveProfile();
  const state = {
    mode: "menu",
    previousMode: "playing",
    gameMode: gameModeSelect.value,
    isRetryMode: false,
    isCampaignRace: false,
    isLevelTest: false,
    campaignStageIdx: 0,
    campaignMissionIdx: 0,
    campaignTheme: savedPrefs.raceTheme && ["ALL", "daily", "travel", "work", "academic"].includes(savedPrefs.raceTheme) ? savedPrefs.raceTheme : "ALL",
    stats: initialProfile.stats,
    badges: initialProfile.badges,
    weakMap: initialProfile.weakMap,
    qStats: initialProfile.qStats,
    reviewSchedule: initialProfile.reviewSchedule || {},
    bookmarks: initialProfile.bookmarks,
    topicStats: initialProfile.topicStats,
    cefrStats: initialProfile.cefrStats,
    typeStats: initialProfile.typeStats,
    history: initialProfile.history,
    cefrTab: "levels",
    isBossGate: false,
    placementCatLevel: 2, // B1 start
    placementWeightSum: 0,
    placementWeightTotal: 0,
    placementSkills: { grammar: { c: 0, t: 0 }, vocab: { c: 0, t: 0 }, comm: { c: 0, t: 0 } },
    recAction: null,
    adaptiveRightStreak: 0,
    adaptiveWrongStreak: 0,
    usedSentenceSet: new Set(),
    leaderboard: readJson(STORAGE_BOARD_KEY, []),
    decks: readJson(STORAGE_DECKS_KEY, []),
    activeDeckId: localStorage.getItem(STORAGE_ACTIVE_DECK_KEY) || "default",
    newlyUnlockedBadges: [],
    authMode: "login", // login | register
    editingQIndex: -1,

    score: 0, lives: MAX_LIVES, hasShield: false, speedBonusCount: 0, powerupsCollected: 0,
    streak: 0, bestStreak: 0, correctCount: 0, answeredCount: 0, timeLeft: TIMED_SECONDS,
    finalLapTriggered: false, finishLineY: -40, finishWin: true, oilSlowTimer: 0, scoreSavedThisRound: false,
    p1: { lane: 1, x: 150, angle: 0, score: 0, lives: MAX_LIVES },
    p2: { lane: 1, x: 450, angle: 0, score: 0, lives: MAX_LIVES },

    deck: [], currentIndex: 0, currentQ: null, choices: ["", "", ""], correctLane: 1,
    wrongHistory: [], wrongQuestions: [],

    width: 600, height: 520, roadLeft: 70, roadWidth: 460, laneWidth: 460 / 3,
    targetLane: 1, carX: 300, carY: 420, carAngle: 0, scrollOffset: 0, worldDist: 0,
    speed: SPEED_PRESETS[speedSelect.value].base, speedStep: SPEED_PRESETS[speedSelect.value].step, maxSpeed: SPEED_PRESETS[speedSelect.value].max,
    speedInput: 0, speedMult: 1, swipePulseTimer: 0, swipePulseDir: 0,
    gateY: -70, gateHeight: 62, gateAlpha: 1, gateScale: 1, gateResolved: false, chosenLane: -1, powerup: null, hazard: null,
    countdownTimer: 0, feedbackTimer: 0, readingPauseTimer: 0, shakeTimer: 0, popups: [], particles: [], skidMarks: [], lastTime: 0,

    soundOn: savedPrefs.soundOn !== undefined ? !!savedPrefs.soundOn : true,
    bgmOn: savedPrefs.bgmOn !== undefined ? !!savedPrefs.bgmOn : false,
    bgmStyle: ["arcade", "lofi", "focus"].includes(savedPrefs.bgmStyle) ? savedPrefs.bgmStyle : "arcade",
    ttsOn: savedPrefs.ttsOn !== undefined ? !!savedPrefs.ttsOn : true,
    viewMode: savedPrefs.viewMode === "2.5d" ? "2.5d" : "2d",
    theme: ["dark", "light", "warm"].includes(savedPrefs.theme) ? savedPrefs.theme : "dark",
    qFontSize: ["sm", "md", "lg"].includes(savedPrefs.qFontSize) ? savedPrefs.qFontSize : "md",
    hintRevealed: false,
    fcDeck: [], fcIdx: 0, fcFlipped: false,
    sfxVol: savedPrefs.sfxVol !== undefined ? Number(savedPrefs.sfxVol) : 0.8,
    bgmVol: savedPrefs.bgmVol !== undefined ? Number(savedPrefs.bgmVol) : 0.45,
    ttsRate: savedPrefs.ttsRate !== undefined ? Number(savedPrefs.ttsRate) : 1.0
  };

  sfxVolRange.value = Math.round(state.sfxVol * 100);
  bgmVolRange.value = Math.round(state.bgmVol * 100);
  ttsRateRange.value = state.ttsRate;
  sfxVolLabel.textContent = `${sfxVolRange.value}%`;
  bgmVolLabel.textContent = `${bgmVolRange.value}%`;
  ttsRateLabel.textContent = `${Number(state.ttsRate).toFixed(2).replace(/\.00$/, ".0")}x`;

  function savePrefs() {
    writeJson(STORAGE_PREFS_KEY, {
      gameMode: gameModeSelect.value, exerciseType: exerciseTypeSelect.value,
      speed: speedSelect.value, level: levelSelect.value, topic: topicSelect.value, count: countSelect.value,
      ttsOn: state.ttsOn, soundOn: state.soundOn, bgmOn: state.bgmOn, bgmStyle: state.bgmStyle,
      viewMode: state.viewMode,
      theme: state.theme,
      qFontSize: state.qFontSize,
      raceTheme: state.campaignTheme,
      sfxVol: state.sfxVol, bgmVol: state.bgmVol, ttsRate: state.ttsRate
    });
  }

  // ===== Audio (SFX + BGM + TTS) =====
  let audioCtx = null, bgmInterval = null, bgmStep = 0;
  function ensureAudio() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
  }
  function playTone(freq, duration, type = "sine", baseGain = 0.08, delay = 0) {
    if (!state.soundOn || state.sfxVol <= 0) return;
    ensureAudio(); if (!audioCtx) return;
    const now = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(baseGain * state.sfxVol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(now); osc.stop(now + duration + 0.02);
  }
  function playBgmNote() {
    if (!state.bgmOn || state.bgmVol <= 0 || !["playing", "countdown"].includes(state.mode)) return;
    ensureAudio(); if (!audioCtx) return;
    let mel, type = "triangle", gainPeak = 0.045, dur = 0.19;
    if (state.bgmStyle === "lofi") {
      mel = [220, 261.6, 329.6, 293.7, 196, 246.9, 293.7, 261.6];
      type = "sine"; gainPeak = 0.036; dur = 0.34;
    } else if (state.bgmStyle === "focus") {
      mel = [261.6, 293.7, 329.6, 392, 329.6, 293.7];
      type = "sine"; gainPeak = 0.028; dur = 0.42;
    } else {
      mel = state.finalLapTriggered ? [330, 392, 494, 587, 659, 587, 494, 392] : [261.6, 329.6, 392, 329.6, 293.7, 349.2, 440, 349.2];
    }
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(mel[bgmStep++ % mel.length], now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak * state.bgmVol, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(now); osc.stop(now + dur + 0.02);
  }
  function syncBgmLoop() {
    if (bgmInterval) { clearInterval(bgmInterval); bgmInterval = null; }
    if (state.bgmOn && ["playing", "countdown"].includes(state.mode)) {
      const tempo = state.bgmStyle === "focus" ? 520 : state.bgmStyle === "lofi" ? 390 : (state.finalLapTriggered ? 185 : 250);
      bgmInterval = setInterval(playBgmNote, tempo);
    }
  }
  function sfxSteer() {
    playTone(320, 0.06, "triangle", 0.04);
    playTone(190, 0.09, "sine", 0.02, 0.015);
  }
  function sfxBoost() { playTone(260, 0.14, "sine", 0.045, 0); playTone(390, 0.18, "triangle", 0.04, 0.05); }
  function sfxUnlock() { playTone(587.3, 0.12, "triangle", 0.08, 0); playTone(784, 0.14, "triangle", 0.08, 0.08); playTone(1046.5, 0.28, "triangle", 0.09, 0.16); }
  function sfxCorrect() { playTone(523.25, 0.12, "triangle", 0.09, 0); playTone(659.25, 0.14, "triangle", 0.09, 0.07); playTone(783.99, 0.22, "triangle", 0.1, 0.14); }
  function sfxWrong() { playTone(210, 0.18, "sawtooth", 0.07, 0); playTone(155, 0.26, "sawtooth", 0.07, 0.12); }
  function sfxHazard() { playTone(140, 0.2, "square", 0.06, 0); playTone(95, 0.22, "sawtooth", 0.06, 0.08); }
  function sfxFinish(win) {
    if (win) { playTone(523.25, 0.14, "triangle", 0.09, 0); playTone(659.25, 0.14, "triangle", 0.09, 0.1); playTone(783.99, 0.16, "triangle", 0.09, 0.2); playTone(1046.5, 0.35, "triangle", 0.1, 0.3); }
    else { playTone(330, 0.2, "sawtooth", 0.06, 0); playTone(261.6, 0.22, "sawtooth", 0.06, 0.16); playTone(196, 0.35, "sawtooth", 0.06, 0.32); }
  }
  function getQuestionSpeech(q, maskBlank) {
    if (!q) return "";
    if (q.speakText) return q.speakText;
    const t = normalizeQType(q);
    let txt = String(q.sentence || "");
    if (t === "dialogue") {
      // Chỉ đọc phần lời thoại tiếng Anh của nhân vật A
      const m = txt.match(/"([^"]+)"/);
      return m ? m[1] : txt.replace(/^A:\s*/i, "").replace(/\s*[—-]\s*B:\s*\?*$/i, "").trim();
    }
    if (t === "collocation") {
      // Bỏ tiền tố tiếng Việt/nhãn đề thi để giọng đọc tiếng Anh phát âm tự nhiên
      txt = txt.replace(/^[^:]+:\s*/, "").trim();
      return maskBlank ? txt.replace("___", ", blank") : txt.replace("___", q.answer);
    }
    if (t === "error") {
      return txt.replace(/^Chọn từ SAI:\s*/i, "").trim();
    }
    if (t === "translate") {
      // Nếu câu hỏi dạng Việt -> Anh (dictation): đọc đáp án tiếng Anh để người chơi nghe và chọn đúng từ!
      if (/từ tiếng anh|cụm tiếng anh/i.test(txt)) return String(q.answer || "").trim();
      const m = txt.match(/'([^']+)'/);
      if (m) return m[1];
    }
    if (t === "synonym") {
      const m = txt.match(/'([^']+)'/);
      if (m) return m[1];
    }
    if (t === "reading") {
      const parts = txt.split("→");
      return (parts[0] || txt).replace(/^[^:]+:\s*/, "").trim();
    }
    return maskBlank ? txt.replace("___", ", blank, ") : txt.replace("___", q.answer);
  }
  function speakEnglish(text, force = false) {
    if ((!state.ttsOn && !force) || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text); u.lang = "en-US"; u.rate = state.ttsRate || 1.0;
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }
  function syncAudioButtons() {
    if (soundBtn) {
      soundBtn.textContent = state.soundOn ? "🔊 SFX: Bật" : "🔇 SFX: Tắt";
      soundBtn.classList.toggle("muted", !state.soundOn);
    }
    if (ttsBtn) {
      ttsBtn.textContent = state.ttsOn ? "🗣️ TTS: Bật" : "🔇 TTS: Tắt";
      ttsBtn.classList.toggle("muted", !state.ttsOn);
    }
    if (bgmBtn) {
      bgmBtn.textContent = state.bgmOn ? "🎵 BGM: Bật" : "🎵 BGM: Tắt";
      bgmBtn.classList.toggle("muted", !state.bgmOn);
    }
    syncBgmLoop();
  }

  // ===== Helpers =====
  function shuffle(arr, rng = Math.random) {
    const c = arr.slice();
    for (let i = c.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [c[i], c[j]] = [c[j], c[i]]; }
    return c;
  }
  function getMultiplier() { return state.streak >= 6 ? 3 : state.streak >= 3 ? 2 : 1; }
  function getLaneCenter(i) { return state.roadLeft + state.laneWidth * (i + 0.5); }
  function getDualLaneCenter(p, i) { const gap = 14, rw = (state.width - gap * 3) / 2; return gap + p * (rw + gap) + (rw / 3) * (i + 0.5); }
  function getSelectedCarSkin() { return CAR_SKINS.find((c) => c.id === state.stats.selectedCar) || CAR_SKINS[0]; }
  function escapeHtml(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function downloadFile(name, content, mime) {
    const blob = new Blob([content], { type: mime }); const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
  }
  function normalizeQType(q) {
    if (q.type && TYPE_LABELS[q.type]) return q.type;
    return (q.sentence || "").includes("___") ? "fill" : "translate";
  }

  function getActiveDeckObj() {
    if (state.activeDeckId === "default") return { id: "default", name: "Mặc định", questions: window.QUESTIONS_DATA || [] };
    if (state.activeDeckId === "preset_toeic") {
      const qs = (window.QUESTIONS_DATA || []).filter((q) => /TOEIC:|Công việc|Kinh doanh|Công sở|Đàm phán|Collocations|Cụm từ/.test(q.topic));
      return { id: "preset_toeic", name: "🎯 TOEIC Part 5 & Công sở", questions: qs };
    }
    if (state.activeDeckId === "preset_ielts") {
      const qs = (window.QUESTIONS_DATA || []).filter((q) => /IELTS:/.test(q.topic) || (["B2", "C1", "C2"].includes(q.level) && ["fill", "synonym", "collocation", "reading", "translate"].includes(normalizeQType(q))));
      return { id: "preset_ielts", name: "📚 IELTS Học thuật (B2–C2)", questions: qs };
    }
    if (state.activeDeckId === "preset_thpt") {
      const qs = (window.QUESTIONS_DATA || []).filter((q) => ["A2", "B1", "B2"].includes(q.level) && ["fill", "error", "synonym", "dialogue", "reading"].includes(normalizeQType(q)));
      return { id: "preset_thpt", name: "🏫 Tiếng Anh THPT", questions: qs };
    }
    const found = state.decks.find((d) => d.id === state.activeDeckId);
    if (found) return found;
    state.activeDeckId = "default";
    return { id: "default", name: "Mặc định", questions: window.QUESTIONS_DATA || [] };
  }
  function getActiveQuestionBank() {
    const qs = getActiveDeckObj().questions;
    // Tránh crash khi bộ đề mới tạo đang rỗng (0 câu)
    return Array.isArray(qs) && qs.length > 0 ? qs : (window.QUESTIONS_DATA || []);
  }

  // ===== Share Deck via URL =====
  function encodeDeckForUrl(questions) {
    const compact = questions.slice(0, 30).map((q) => ({
      y: normalizeQType(q), s: q.sentence, c: q.choices, a: q.answer, l: q.level, t: q.topic, e: q.explanation, tr: q.translation || ""
    }));
    return btoa(unescape(encodeURIComponent(JSON.stringify(compact)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function tryLoadSharedDeckFromUrl() {
    try {
      const token = new URLSearchParams(window.location.search).get("deck");
      if (!token) return;
      const arr = JSON.parse(decodeURIComponent(escape(atob(token.replace(/-/g, "+").replace(/_/g, "/")))));
      if (!Array.isArray(arr) || !arr.length) return;
      const res = validateQuestionList(arr.map((x) => ({
        type: x.y || "fill", sentence: x.s, choices: x.c, answer: x.a, level: x.l || "Shared", topic: x.t || "Chia sẻ", explanation: x.e || "", translation: x.tr || ""
      })));
      if (res.valid.length) {
        const id = "shared_" + Date.now();
        state.decks.push({ id, name: `Bộ chia sẻ (${res.valid.length} câu)`, questions: res.valid });
        state.activeDeckId = id;
        writeJson(STORAGE_DECKS_KEY, state.decks);
        localStorage.setItem(STORAGE_ACTIVE_DECK_KEY, id);
        if (window.history && window.history.replaceState) window.history.replaceState({}, document.title, window.location.pathname);
      }
    } catch (_) {}
  }

  // ===== Account UI Logic =====
  function showAccStatus(msg, ok) { accStatus.textContent = msg; accStatus.className = `import-status ${ok ? "ok" : "err"}`; }
  function refreshAccountModal() {
    accStatus.className = "import-status hidden";
    if (currentUsername && accounts[currentUsername]) {
      authView.classList.add("hidden"); profileView.classList.remove("hidden");
      profDisplayName.textContent = accounts[currentUsername].displayName;
      profUsername.textContent = currentUsername;
      profBest.textContent = state.stats.bestScore;
      profTotal.textContent = state.stats.totalPoints;
      profGames.textContent = state.stats.gamesPlayed;
    } else {
      authView.classList.remove("hidden"); profileView.classList.add("hidden");
      const isReg = state.authMode === "register";
      tabLoginBtn.classList.toggle("active", !isReg);
      tabRegisterBtn.classList.toggle("active", isReg);
      regNameRow.classList.toggle("hidden", !isReg);
      authSubmitBtn.textContent = isReg ? "Đăng ký & Lưu" : "Đăng nhập";
    }
  }
  function applyLoadedAccount() {
    const p = loadActiveProfile();
    state.stats = p.stats; state.badges = p.badges; state.weakMap = p.weakMap;
    state.reviewSchedule = p.reviewSchedule || {};
    state.bookmarks = p.bookmarks || [];
    state.topicStats = p.topicStats; state.cefrStats = p.cefrStats; state.typeStats = p.typeStats;
    state.history = p.history || [];
    updateRecordsUi();
  }

  // ===== Leaderboard helper (mỗi tay đua 1 hạng, xếp theo Tổng điểm tích lũy XP — KHÔNG trừ khi mua đồ) =====
  function getLifetimePoints() {
    if (state.stats.lifetimePoints === undefined || state.stats.lifetimePoints === null) {
      state.stats.lifetimePoints = Number(state.stats.totalPoints) || 0;
    }
    return Number(state.stats.lifetimePoints) || 0;
  }

  function addEarnedCoinsAndXp(amount) {
    const n = Math.max(0, Number(amount) || 0);
    if (!n) return;
    state.stats.totalPoints = (Number(state.stats.totalPoints) || 0) + n;
    state.stats.lifetimePoints = getLifetimePoints() + n;
  }

  function dedupeLeaderboard(list) {
    const byName = new Map();
    for (const e of (list || [])) {
      const k = String(e.name || "Tay đua").trim().toLowerCase();
      const val = Number(e.lifetimePoints !== undefined ? e.lifetimePoints : e.score) || 0;
      const prev = byName.get(k);
      const prevVal = prev ? (Number(prev.lifetimePoints !== undefined ? prev.lifetimePoints : prev.score) || 0) : -1;
      if (!prev || val > prevVal) {
        byName.set(k, e);
      }
    }
    return Array.from(byName.values())
      .sort((a, b) => (Number(b.lifetimePoints !== undefined ? b.lifetimePoints : b.score) || 0) - (Number(a.lifetimePoints !== undefined ? a.lifetimePoints : a.score) || 0))
      .slice(0, 5);
  }

  function pushToLeaderboard(name, score) {
    const lp = getLifetimePoints();
    if (lp <= 0 && score <= 0) return false;
    const cleanName = String(name || "Tay đua").trim().slice(0, 18);
    const key = cleanName.toLowerCase();
    const unlockedIds = BADGE_DEFS.filter((b) => state.badges[b.id]).map((b) => b.icon);
    const est = estimateCefrLevel();
    const existing = state.leaderboard.find((e) => String(e.name || "").trim().toLowerCase() === key);
    const bestSingle = existing ? Math.max(Number(existing.score) || 0, score) : score;
    const entry = {
      name: cleanName,
      score: bestSingle,
      lifetimePoints: Math.max(existing ? (Number(existing.lifetimePoints) || 0) : 0, lp),
      totalPoints: Number(state.stats.totalPoints) || 0,
      date: new Date().toLocaleDateString("vi-VN"),
      body: state.stats.selectedBody || "sedan",
      color: state.stats.selectedCar || "classic",
      trail: state.stats.selectedTrail || "default",
      cefr: state.stats.placementLevel || (CEFR_LEVELS[getPassedTestLevelIdx()] || est.level || "A1"),
      badgeCount: unlockedIds.length,
      topBadges: unlockedIds.slice(0, 3),
      stars: getTotalCampaignStars("ALL")
    };
    if (existing) {
      Object.assign(existing, entry);
    } else {
      state.leaderboard.push(entry);
    }
    state.leaderboard = dedupeLeaderboard(state.leaderboard);
    writeJson(STORAGE_BOARD_KEY, state.leaderboard);
    return true;
  }
  function qualifiesForBoard(score) {
    const lp = getLifetimePoints();
    if (lp <= 0 && score <= 0) return false;
    const last = state.leaderboard[state.leaderboard.length - 1];
    const lastVal = last ? (Number(last.lifetimePoints !== undefined ? last.lifetimePoints : last.score) || 0) : 0;
    return state.leaderboard.length < 5 || lp >= lastVal;
  }

  // ===== Resize =====
  function resizeCanvas() {
    const wrap = canvas.parentElement; if (!wrap) return;
    const rect = wrap.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    state.width = Math.max(300, Math.round(rect.width));
    state.height = Math.max(280, Math.round(rect.height));
    canvas.width = Math.round(state.width * dpr); canvas.height = Math.round(state.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const side = Math.max(24, Math.min(72, state.width * 0.11));
    state.roadLeft = side; state.roadWidth = state.width - side * 2; state.laneWidth = state.roadWidth / 3;
    state.carY = state.height - Math.max(70, Math.min(92, state.height * 0.17));
    state.carX = getLaneCenter(state.targetLane);
    state.p1.x = getDualLaneCenter(0, state.p1.lane);
    state.p2.x = getDualLaneCenter(1, state.p2.lane);
  }

  // ===== Filter Preview & UI Sync =====
  function getPassedTestLevelIdx() {
    // PASS Test (Bài 6 TEST 30 câu >= 75%) ở BẤT KỲ chủ đề nào đều mở khóa level đó bên mục Tự chọn
    let highest = -1;
    const themes = ["ALL", "daily", "travel", "work", "academic"];
    for (let i = 0; i < RACE_STAGES.length; i++) {
      if (themes.some((tk) => isMissionDone(i, LEVEL_MISSIONS.length - 1, tk))) highest = i;
    }
    return highest;
  }

  function getMaxUnlockedPracticeLevelIdx() {
    return getPassedTestLevelIdx();
  }

  function syncPracticeLevelLocks() {
    if (!levelSelect) return;
    if (levelSelect.value === "adaptive") levelSelect.value = "ALL";
    const maxIdx = getPassedTestLevelIdx();
    const labels = {
      A1: "Cơ bản (A1)",
      A2: "Sơ cấp (A2)",
      B1: "Trung cấp (B1)",
      B2: "Khá (B2)",
      C1: "Cao cấp (C1)",
      C2: "Thành thạo (C2)"
    };
    Array.from(levelSelect.options).forEach((opt) => {
      const idx = CEFR_LEVELS.indexOf(opt.value);
      if (idx >= 0) {
        const locked = idx > maxIdx;
        opt.disabled = locked;
        opt.textContent = locked ? `🔒 ${opt.value} (Cần PASS Test ${opt.value})` : (labels[opt.value] || opt.value);
      } else if (opt.value === "ALL") {
        opt.disabled = maxIdx < 0;
        opt.textContent = maxIdx < 0 ? "🔒 Chưa có level mở khóa" : `Đã mở (A1–${CEFR_LEVELS[maxIdx]})`;
      }
    });
    if (maxIdx >= 0) {
      const curIdx = CEFR_LEVELS.indexOf(levelSelect.value);
      if (curIdx > maxIdx) levelSelect.value = CEFR_LEVELS[maxIdx];
    }
    if (startPracticeBtn) {
      startPracticeBtn.disabled = maxIdx < 0;
      startPracticeBtn.textContent = maxIdx < 0 ? "🔒 Khóa" : "🚀 Bắt đầu";
      startPracticeBtn.title = maxIdx < 0
        ? "PASS Bài 6: TEST A1 (≥75%) bên mục Đua để mở khóa Tự chọn"
        : `Đang mở khóa A1–${CEFR_LEVELS[maxIdx]} • Chế độ Tự chọn nhận 35% điểm tích lũy`;
    }
    if (practiceEconomyNote) {
      practiceEconomyNote.classList.add("hidden");
    }
  }

  function getFilteredPool() {
    let pool = getActiveQuestionBank();
    const exType = exerciseTypeSelect.value;
    const level = levelSelect.value;
    const topic = topicSelect.value;
    const maxIdx = getPassedTestLevelIdx();
    if (maxIdx < 0) return [];
    if (exType !== "ALL") pool = pool.filter((q) => normalizeQType(q) === exType);
    if (level !== "ALL") {
      const reqIdx = CEFR_LEVELS.indexOf(level);
      const effLvl = reqIdx > maxIdx ? CEFR_LEVELS[maxIdx] : level;
      pool = pool.filter((q) => q.level === effLvl);
    } else {
      const capped = pool.filter((q) => {
        const qi = CEFR_LEVELS.indexOf(q.level);
        return qi < 0 || qi <= maxIdx;
      });
      if (capped.length) pool = capped;
    }
    if (topic !== "ALL") pool = pool.filter((q) => q.topic === topic);
    return pool;
  }
  function getThemeProgressObj(themeKey = state.campaignTheme || "ALL") {
    if (themeKey === "ALL") {
      if (!state.stats.completedMissions || typeof state.stats.completedMissions !== "object") state.stats.completedMissions = {};
      if (!state.stats.missionStars || typeof state.stats.missionStars !== "object") state.stats.missionStars = {};
      return state.stats;
    }
    if (!state.stats.themeProgress || typeof state.stats.themeProgress !== "object") state.stats.themeProgress = {};
    if (!state.stats.themeProgress[themeKey]) {
      state.stats.themeProgress[themeKey] = { maxUnlockedStage: 0, completedMissions: {}, missionStars: {} };
    }
    const tp = state.stats.themeProgress[themeKey];
    if (!tp.completedMissions || typeof tp.completedMissions !== "object") tp.completedMissions = {};
    if (!tp.missionStars || typeof tp.missionStars !== "object") tp.missionStars = {};
    return tp;
  }

  function getCompletedMissionsMap(themeKey) {
    return getThemeProgressObj(themeKey).completedMissions;
  }

  function isMissionDone(stageIdx, missionIdx, themeKey) {
    return !!getCompletedMissionsMap(themeKey)[`${RACE_STAGES[stageIdx].level}-${missionIdx}`];
  }

  function getEffectiveMaxStage(themeKey = state.campaignTheme || "ALL") {
    const mainMax = Math.max(0, Math.min(RACE_STAGES.length - 1, Number(state.stats.maxUnlockedStage) || 0));
    if (themeKey === "ALL") return mainMax;
    const themeMax = Math.max(0, Math.min(RACE_STAGES.length - 1, Number(getThemeProgressObj(themeKey).maxUnlockedStage) || 0));
    // Chuyên đề mở rộng thừa hưởng cấp độ đã mở ở Lộ trình chính (không bắt cày lại từ đầu)
    return Math.max(mainMax, themeMax);
  }

  function isMissionUnlocked(stageIdx, missionIdx, themeKey) {
    const tKey = themeKey || state.campaignTheme || "ALL";
    if (!isLevelInTheme(RACE_STAGES[stageIdx].level, tKey)) return false;
    const maxUnlocked = getEffectiveMaxStage(tKey);
    if (stageIdx > maxUnlocked) return false;
    // Ở chuyên đề mở rộng: mở sẵn Bài 1–5 của level đã đạt ở Lộ trình chính để học tự do
    if (tKey !== "ALL" && stageIdx <= (Number(state.stats.maxUnlockedStage) || 0) && missionIdx < LEVEL_MISSIONS.length - 1) return true;
    if (missionIdx === 0) return true;
    return isMissionDone(stageIdx, missionIdx - 1, tKey);
  }

  function isLevelCompleted(stageIdx, themeKey) {
    return LEVEL_MISSIONS.every((_, mi) => isMissionDone(stageIdx, mi, themeKey));
  }

  function getMissionStarsMap(themeKey) {
    return getThemeProgressObj(themeKey).missionStars;
  }

  function getMissionStars(stageIdx, missionIdx, themeKey) {
    return Number(getMissionStarsMap(themeKey)[`${RACE_STAGES[stageIdx].level}-${missionIdx}`]) || 0;
  }

  function getTotalCampaignStars(themeKey) {
    const map = getMissionStarsMap(themeKey);
    return Object.values(map).reduce((sum, v) => sum + (Number(v) || 0), 0);
  }

  function renderStageRoadmap() {
    if (!stageRoadmap) return;
    const tKey = state.campaignTheme || "ALL";
    if (raceThemeSelect) raceThemeSelect.value = tKey;
    const maxUnlocked = getEffectiveMaxStage(tKey);
    // Đảm bảo level đang chọn thuộc phạm vi tự nhiên của chuyên đề hiện tại
    if (!isLevelInTheme(RACE_STAGES[state.campaignStageIdx].level, tKey) || state.campaignStageIdx > maxUnlocked) {
      const validIdx = RACE_STAGES.findIndex((s, i) => i <= maxUnlocked && isLevelInTheme(s.level, tKey));
      if (validIdx >= 0) state.campaignStageIdx = validIdx;
      else {
        const firstInTheme = RACE_STAGES.findIndex((s) => isLevelInTheme(s.level, tKey));
        state.campaignStageIdx = firstInTheme >= 0 ? firstInTheme : 0;
      }
    }
    if (totalStarsVal) {
      const validCount = RACE_STAGES.filter((s) => isLevelInTheme(s.level, tKey)).length;
      const maxStars = validCount * LEVEL_MISSIONS.length * 3;
      totalStarsVal.textContent = `⭐ ${getTotalCampaignStars(tKey)}/${maxStars}`;
    }

    stageRoadmap.innerHTML = RACE_STAGES.map((st, idx) => {
      const inTheme = isLevelInTheme(st.level, tKey);
      const locked = !inTheme || idx > maxUnlocked;
      const doneAll = inTheme && isLevelCompleted(idx, tKey);
      const cls = locked ? "locked" : idx === state.campaignStageIdx ? "current" : doneAll ? "done" : "";
      const icon = !inTheme ? "—" : locked ? "🔒" : doneAll ? "✅" : "";
      const lvlStars = inTheme ? LEVEL_MISSIONS.reduce((sum, _, mi) => sum + getMissionStars(idx, mi, tKey), 0) : 0;
      const maxLvlStars = LEVEL_MISSIONS.length * 3;
      const miniStars = locked ? "" : `<span class="stage-stars-mini">${lvlStars}/${maxLvlStars}⭐</span>`;
      const tip = !inTheme
        ? `Chuyên đề ${RACE_THEMES[tKey]} tập trung cấp độ ${(THEME_LEVEL_MAP[tKey] || []).join(", ")}`
        : locked
          ? "Hoàn thành Lộ trình chính để mở khóa cấp độ này"
          : `${st.level} • ${RACE_THEMES[tKey]}`;
      return `<button type="button" class="stage-node ${cls}" data-stage="${idx}" title="${escapeHtml(tip)}" ${locked ? "disabled" : ""}><strong>${icon}${st.level}</strong>${miniStars}</button>`;
    }).join("");
    stageRoadmap.querySelectorAll(".stage-node:not(:disabled)").forEach((b) => {
      b.addEventListener("click", () => {
        state.campaignStageIdx = Number(b.dataset.stage) || 0;
        const firstUndone = LEVEL_MISSIONS.findIndex((_, mi) => !isMissionDone(state.campaignStageIdx, mi));
        state.campaignMissionIdx = firstUndone >= 0 ? firstUndone : 0;
        renderStageRoadmap(); sfxSteer();
      });
    });

    if (stageMissionList) {
      const si = state.campaignStageIdx;
      const lvl = RACE_STAGES[si].level;
      if (!isMissionUnlocked(si, state.campaignMissionIdx)) state.campaignMissionIdx = 0;

      stageMissionList.innerHTML = LEVEL_MISSIONS.map((m, mi) => {
        const done = isMissionDone(si, mi);
        const unlocked = isMissionUnlocked(si, mi);
        const cls = !unlocked ? "locked" : mi === state.campaignMissionIdx ? "current" : done ? "done" : "";
        const badge = done ? "✅ " : !unlocked ? "🔒 " : "▶ ";
        const qCount = m.isLevelTest ? 30 : RACE_STAGES[si].count;
        const stars = getMissionStars(si, mi);
        const starsHtml = done ? `<span class="mission-stars">${"⭐".repeat(stars)}${"☆".repeat(Math.max(0, 3 - stars))}</span>` : "";
        const spanStyle = "";
        const tip = unlocked ? `${m.desc} • ${qCount} câu` : "Hoàn thành bài trước để mở khóa";
        const metaLine = done ? `${stars}⭐` : `${qCount}c`;
        return `<button type="button" class="mission-card ${cls}" data-mission="${mi}" title="${escapeHtml(tip)}" ${!unlocked ? "disabled" : ""}>
          <strong>${badge}${m.name}</strong>
          <span>${metaLine}</span>
        </button>`;
      }).join("");

      stageMissionList.querySelectorAll(".mission-card:not(:disabled)").forEach((b) => {
        b.addEventListener("click", () => {
          state.campaignMissionIdx = Number(b.dataset.mission) || 0;
          renderStageRoadmap(); sfxSteer();
        });
      });

      if (startRaceBtn) {
        const cm = LEVEL_MISSIONS[state.campaignMissionIdx] || LEVEL_MISSIONS[0];
        startRaceBtn.textContent = "🏁 Đua";
        startRaceBtn.title = `Đua ${lvl} — ${cm.name}`;
      }
    }
  }

  function syncViewModeUi() {
    const is25 = state.viewMode === "2.5d";
    viewToggleBtn.textContent = is25 ? "2.5D" : "2D";
    viewToggleBtn.classList.toggle("mode-25d", is25);
  }

  function updateFilterPreview() {
    renderStageRoadmap();
    const disableCount = !["classic", "exam", "listening"].includes(gameModeSelect.value);
    if (countSelect) countSelect.disabled = disableCount;
    if (countField) countField.classList.toggle("disabled-field", disableCount);

    if (["daily", "endless", "timed"].includes(gameModeSelect.value)) {
      menuFilterWarn.classList.add("hidden"); return;
    }
    const curDeck = getActiveDeckObj();
    if (curDeck.id !== "default" && curDeck.questions.length === 0) {
      menuFilterWarn.textContent = `Bộ "${curDeck.name}" đang trống — game sẽ tạm dùng bộ mặc định 120 câu.`;
      menuFilterWarn.classList.remove("hidden"); return;
    }
    const pool = getFilteredPool();
    if (pool.length === 0) {
      menuFilterWarn.textContent = "Không có câu khớp bộ lọc này — game sẽ tự dùng toàn bộ bộ đề.";
      menuFilterWarn.classList.remove("hidden");
    } else {
      menuFilterWarn.classList.add("hidden");
    }
  }

  function populateTopics() {
    const bank = getActiveQuestionBank();
    const topics = Array.from(new Set(bank.map((q) => q.topic).filter(Boolean))).sort();
    const prev = topicSelect.value || savedPrefs.topic || "ALL";
    topicSelect.innerHTML = `<option value="ALL">Tất cả (${topics.length})</option>` +
      topics.map((t) => `<option value="${escapeHtml(t)}">${escapeHtml(t)}</option>`).join("");
    if (prev === "ALL" || topics.includes(prev)) topicSelect.value = prev;
  }

  function renderCarSvg(bodyId, skin) {
    const b = skin.body, bd = skin.border, r = skin.roof, st = skin.stripe;
    if (bodyId === "f1") {
      return `<svg width="96" height="44" viewBox="0 0 96 44" aria-hidden="true">
        <rect x="8" y="4" width="16" height="9" rx="3" fill="#0f172a"/><rect x="8" y="31" width="16" height="9" rx="3" fill="#0f172a"/>
        <rect x="64" y="3" width="18" height="10" rx="3" fill="#0f172a"/><rect x="64" y="31" width="18" height="10" rx="3" fill="#0f172a"/>
        <rect x="80" y="9" width="7" height="26" rx="2" fill="${r}" stroke="${bd}" stroke-width="1.2"/>
        <path d="M12 18 L52 12 L82 14 L82 30 L52 32 L12 26 Z" fill="${b}" stroke="${bd}" stroke-width="1.5"/>
        <rect x="6" y="13" width="6" height="18" rx="2" fill="${r}"/>
        <ellipse cx="46" cy="22" rx="10" ry="5" fill="#0f172a"/><ellipse cx="48" cy="22" rx="5" ry="3.5" fill="#38bdf8"/>
      </svg>`;
    }
    if (bodyId === "sport") {
      return `<svg width="96" height="44" viewBox="0 0 96 44" aria-hidden="true">
        <rect x="14" y="6" width="16" height="6" rx="2" fill="#0f172a"/><rect x="14" y="32" width="16" height="6" rx="2" fill="#0f172a"/>
        <rect x="62" y="6" width="16" height="6" rx="2" fill="#0f172a"/><rect x="62" y="32" width="16" height="6" rx="2" fill="#0f172a"/>
        <path d="M10 15 Q18 9 36 9 L78 10 Q86 12 86 22 Q86 32 78 34 L36 35 Q18 35 10 29 Z" fill="${b}" stroke="${bd}" stroke-width="1.6"/>
        <rect x="14" y="19.5" width="70" height="5" fill="${st}" opacity="0.85"/>
        <path d="M36 13 L58 13 L53 31 L36 31 Z" fill="#38bdf8"/>
        <rect x="44" y="14" width="22" height="16" rx="4" fill="${r}"/>
        <rect x="81" y="11" width="5" height="22" rx="2" fill="${bd}"/>
      </svg>`;
    }
    if (bodyId === "suv") {
      return `<svg width="96" height="44" viewBox="0 0 96 44" aria-hidden="true">
        <rect x="14" y="4" width="17" height="7" rx="2" fill="#0f172a"/><rect x="14" y="33" width="17" height="7" rx="2" fill="#0f172a"/>
        <rect x="62" y="4" width="17" height="7" rx="2" fill="#0f172a"/><rect x="62" y="33" width="17" height="7" rx="2" fill="#0f172a"/>
        <rect x="10" y="8" width="76" height="28" rx="6" fill="${b}" stroke="${bd}" stroke-width="1.8"/>
        <rect x="26" y="12" width="48" height="20" rx="4" fill="${r}" stroke="${bd}" stroke-width="1"/>
        <line x1="36" y1="12" x2="36" y2="32" stroke="#cbd5e1" stroke-width="2"/><line x1="58" y1="12" x2="58" y2="32" stroke="#cbd5e1" stroke-width="2"/>
        <rect x="12" y="11" width="4" height="7" rx="1" fill="#fef08a"/><rect x="12" y="26" width="4" height="7" rx="1" fill="#fef08a"/>
      </svg>`;
    }
    if (bodyId === "cyber") {
      return `<svg width="96" height="44" viewBox="0 0 96 44" aria-hidden="true">
        <polygon points="8,22 24,8 78,8 88,16 88,28 78,36 24,36" fill="${b}" stroke="${st}" stroke-width="1.8"/>
        <polygon points="28,13 62,13 70,22 62,31 28,31" fill="${r}"/>
        <line x1="12" y1="22" x2="84" y2="22" stroke="#22d3ee" stroke-width="2.5"/>
        <rect x="10" y="17" width="3" height="10" rx="1" fill="#38bdf8"/>
      </svg>`;
    }
    return `<svg width="96" height="44" viewBox="0 0 96 44" aria-hidden="true">
      <rect x="16" y="6" width="15" height="6" rx="2" fill="#0f172a"/><rect x="16" y="32" width="15" height="6" rx="2" fill="#0f172a"/>
      <rect x="61" y="6" width="15" height="6" rx="2" fill="#0f172a"/><rect x="61" y="32" width="15" height="6" rx="2" fill="#0f172a"/>
      <rect x="12" y="9" width="72" height="26" rx="9" fill="${b}" stroke="${bd}" stroke-width="1.6"/>
      <rect x="14" y="19.5" width="68" height="5" fill="${st}" opacity="0.85"/>
      <rect x="33" y="13" width="14" height="18" rx="4" fill="#38bdf8"/>
      <rect x="48" y="13" width="20" height="18" rx="4" fill="${r}"/>
      ${skin.police ? '<rect x="52" y="15" width="6" height="5" rx="1" fill="#ef4444"/><rect x="52" y="24" width="6" height="5" rx="1" fill="#3b82f6"/>' : ""}
      <rect x="12" y="12" width="3" height="6" rx="1" fill="#fef08a"/><rect x="12" y="26" width="3" height="6" rx="1" fill="#fef08a"/>
    </svg>`;
  }

  function renderCarBodySelector() {
    if (!carBodySelector) return;
    if (!Array.isArray(state.stats.unlockedBodies)) state.stats.unlockedBodies = ["sedan"];
    if (!state.stats.selectedBody) state.stats.selectedBody = "sedan";
    const curSkin = getSelectedCarSkin();
    carBodySelector.innerHTML = CAR_BODIES.map((bd) => {
      const unlocked = state.stats.unlockedBodies.includes(bd.id);
      const selected = state.stats.selectedBody === bd.id;
      const status = unlocked ? (selected ? "Đang dùng" : "Đã sở hữu") : `🔒 ${bd.cost} 💰`;
      return `<button type="button" class="garage-item-card ${selected ? "selected" : ""} ${unlocked ? "" : "locked"}" data-body="${bd.id}">
        <div class="garage-preview-box">${renderCarSvg(bd.id, curSkin)}</div>
        <span class="garage-item-name">${escapeHtml(bd.name)}</span>
        <span class="garage-item-sub">${escapeHtml(bd.desc)}</span>
        <span class="garage-item-status">${status}</span>
      </button>`;
    }).join("");
    carBodySelector.querySelectorAll(".garage-item-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.body, bd = CAR_BODIES.find((c) => c.id === id); if (!bd) return;
        if (state.stats.unlockedBodies.includes(id)) {
          state.stats.selectedBody = id; persistActiveProfile(); renderCarSelector(); sfxSteer();
        } else if (state.stats.totalPoints >= bd.cost) {
          state.stats.totalPoints -= bd.cost;
          state.stats.unlockedBodies.push(id); state.stats.selectedBody = id;
          checkRichGarageBadge(); persistActiveProfile(); updateRecordsUi(); sfxCorrect();
        } else sfxWrong();
      });
    });
  }

  function checkRichGarageBadge() {
    const owned = (state.stats.unlockedBodies || ["sedan"]).length - 1
      + (state.stats.unlockedCars || ["classic"]).length - 1
      + (state.stats.unlockedTrails || ["default"]).length - 1;
    if (owned >= 3) unlockBadge("rich_garage");
  }

  function renderCarSelector() {
    garagePointsVal.textContent = state.stats.totalPoints;
    const curBody = state.stats.selectedBody || "sedan";
    renderCarBodySelector();
    carSelector.innerHTML = CAR_SKINS.map((car) => {
      const unlocked = state.stats.unlockedCars.includes(car.id);
      const selected = state.stats.selectedCar === car.id;
      const status = unlocked ? (selected ? "Đang dùng" : "Đã sở hữu") : `🔒 ${car.cost} 💰`;
      return `<button type="button" class="garage-item-card ${selected ? "selected" : ""} ${unlocked ? "" : "locked"}" data-car="${car.id}">
        <div class="garage-preview-box">${renderCarSvg(curBody, car)}</div>
        <span class="garage-item-name">${escapeHtml(car.name)}</span>
        <span class="garage-item-status">${status}</span>
      </button>`;
    }).join("");
    carSelector.querySelectorAll(".garage-item-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.car, car = CAR_SKINS.find((c) => c.id === id); if (!car) return;
        if (state.stats.unlockedCars.includes(id)) {
          state.stats.selectedCar = id; persistActiveProfile(); renderCarSelector(); sfxSteer();
        } else if (state.stats.totalPoints >= car.cost) {
          state.stats.totalPoints -= car.cost;
          state.stats.unlockedCars.push(id); state.stats.selectedCar = id;
          checkRichGarageBadge(); persistActiveProfile(); updateRecordsUi(); sfxCorrect();
        } else sfxWrong();
      });
    });
    renderTrailSelector();
  }

  function renderTrailSelector() {
    if (!trailSelector) return;
    if (!Array.isArray(state.stats.unlockedTrails)) state.stats.unlockedTrails = ["default"];
    if (!state.stats.selectedTrail) state.stats.selectedTrail = "default";
    trailSelector.innerHTML = TRAIL_STYLES.map((tr) => {
      const unlocked = state.stats.unlockedTrails.includes(tr.id);
      const selected = state.stats.selectedTrail === tr.id;
      const status = unlocked ? (selected ? "Đang dùng" : "Đã sở hữu") : `🔒 ${tr.cost} 💰`;
      return `<button type="button" class="garage-item-card ${selected ? "selected" : ""} ${unlocked ? "" : "locked"}" data-trail="${tr.id}">
        <div class="garage-preview-box"><div class="trail-preview-bar" style="background:${tr.color}"></div></div>
        <span class="garage-item-name">${escapeHtml(tr.name)}</span>
        <span class="garage-item-sub">${escapeHtml(tr.desc || "")}</span>
        <span class="garage-item-status">${status}</span>
      </button>`;
    }).join("");
    trailSelector.querySelectorAll(".garage-item-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.trail, tr = TRAIL_STYLES.find((t) => t.id === id); if (!tr) return;
        if (state.stats.unlockedTrails.includes(id)) {
          state.stats.selectedTrail = id; persistActiveProfile(); renderTrailSelector(); sfxSteer();
        } else if (state.stats.totalPoints >= tr.cost) {
          state.stats.totalPoints -= tr.cost;
          state.stats.unlockedTrails.push(id); state.stats.selectedTrail = id;
          checkRichGarageBadge(); persistActiveProfile(); updateRecordsUi(); sfxCorrect();
        } else sfxWrong();
      });
    });
  }

  function renderBadgesHtml(defs, unlockedMap) {
    return defs.map((b) => `<div class="badge-card-pro ${unlockedMap[b.id] ? "unlocked" : "locked"}">
      <div class="badge-medal">${b.icon}</div>
      <div>
        <div class="badge-card-title">${escapeHtml(b.label)}</div>
        <div class="badge-card-desc">${escapeHtml(b.desc || (unlockedMap[b.id] ? "Đã mở khóa!" : "Chưa đạt"))}</div>
      </div>
    </div>`).join("");
  }

  const COMPREHENSIVE_TEST_COST = 1000;
  const COMPREHENSIVE_FREE_CREDITS = 2;

  function getComprehensiveCredits() {
    if (state.stats.comprehensiveCredits === undefined || state.stats.comprehensiveCredits === null) {
      state.stats.comprehensiveCredits = COMPREHENSIVE_FREE_CREDITS;
    }
    return Math.max(0, Number(state.stats.comprehensiveCredits) || 0);
  }

  const SHOP_ITEMS = [
    { id: "startShield", name: "Khiên khởi đầu", desc: "Tự bật 1 Khiên ngay đầu ván", icon: "🛡️", cost: 150, bg: "linear-gradient(135deg,#0284c7,#38bdf8)" },
    { id: "doubleCoin", name: "Bùa x2 Xu", desc: "Nhân đôi Xu nhận được (1 ván)", icon: "✨", cost: 250, bg: "linear-gradient(135deg,#d97706,#facc15)" },
    { id: "freeBrake", name: "Phanh miễn phí", desc: "1 lần phanh xem gợi ý không bị -3đ", icon: "🛑", cost: 120, bg: "linear-gradient(135deg,#be123c,#fb7185)" }
  ];

  function getItemQty(id) {
    if (!state.stats.inventory || typeof state.stats.inventory !== "object") state.stats.inventory = {};
    return Math.max(0, Number(state.stats.inventory[id]) || 0);
  }

  function renderShopItems() {
    if (!shopItemsSelector) return;
    const credits = getComprehensiveCredits();
    const coins = Number(state.stats.totalPoints) || 0;
    const canTicket = coins >= COMPREHENSIVE_TEST_COST;
    const itemCards = SHOP_ITEMS.map((it) => {
      const qty = getItemQty(it.id);
      const can = coins >= it.cost;
      return `<button type="button" class="garage-item-card ${can ? "" : "locked"}" data-shop-item="${it.id}">
        <div class="garage-preview-box" style="font-size:1.7rem;background:${it.bg};">${it.icon}</div>
        <span class="garage-item-name">${escapeHtml(it.name)}</span>
        <span class="garage-item-sub">${escapeHtml(it.desc)} • Có: <strong>${qty}</strong></span>
        <span class="garage-item-status">${it.cost} 💰</span>
      </button>`;
    }).join("");
    shopItemsSelector.innerHTML = `
      <button type="button" class="garage-item-card ${canTicket ? "" : "locked"}" id="buyCompTestTicketBtn" style="grid-column:1 / -1;">
        <div class="garage-preview-box" style="font-size:1.9rem;background:linear-gradient(135deg,#1d4ed8,#4f46e5);">🧭</div>
        <span class="garage-item-name">Vé Sát hạch (60 câu • A1–C2)</span>
        <span class="garage-item-sub">Đủ 8 dạng • Còn: <strong>${credits} lượt</strong> • Không mở khóa level</span>
        <span class="garage-item-status">Mua thêm: ${COMPREHENSIVE_TEST_COST.toLocaleString("vi-VN")} 💰</span>
      </button>
      ${itemCards}
    `;
    const btn = document.getElementById("buyCompTestTicketBtn");
    if (btn) {
      btn.addEventListener("click", () => {
        if ((Number(state.stats.totalPoints) || 0) >= COMPREHENSIVE_TEST_COST) {
          state.stats.totalPoints -= COMPREHENSIVE_TEST_COST;
          state.stats.comprehensiveCredits = getComprehensiveCredits() + 1;
          persistActiveProfile(); updateRecordsUi(); renderShopItems(); sfxCorrect();
        } else sfxWrong();
      });
    }
    shopItemsSelector.querySelectorAll("[data-shop-item]").forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.dataset.shopItem;
        const it = SHOP_ITEMS.find((x) => x.id === id);
        if (!it) return;
        if ((Number(state.stats.totalPoints) || 0) >= it.cost) {
          state.stats.totalPoints -= it.cost;
          if (!state.stats.inventory || typeof state.stats.inventory !== "object") state.stats.inventory = {};
          state.stats.inventory[id] = getItemQty(id) + 1;
          persistActiveProfile(); updateRecordsUi(); renderShopItems(); sfxCorrect();
        } else sfxWrong();
      });
    });
  }

  function setGarageTab(tab) {
    if (!garageTabBody) return;
    garageTabBody.classList.toggle("active", tab === "body");
    garageTabColor.classList.toggle("active", tab === "color");
    garageTabTrail.classList.toggle("active", tab === "trail");
    if (garageTabItems) garageTabItems.classList.toggle("active", tab === "items");
    garageTabBadge.classList.toggle("active", tab === "badge");
    garagePaneBody.classList.toggle("hidden", tab !== "body");
    garagePaneColor.classList.toggle("hidden", tab !== "color");
    garagePaneTrail.classList.toggle("hidden", tab !== "trail");
    if (garagePaneItems) garagePaneItems.classList.toggle("hidden", tab !== "items");
    garagePaneBadge.classList.toggle("hidden", tab !== "badge");
    if (tab === "items") renderShopItems();
  }
  function unlockBadge(id) {
    if (!state.badges[id]) { state.badges[id] = true; state.newlyUnlockedBadges.push(id); persistActiveProfile(); }
  }

  function renderLeaderboard() {
    state.leaderboard = dedupeLeaderboard(state.leaderboard);
    writeJson(STORAGE_BOARD_KEY, state.leaderboard);
    if (!state.leaderboard.length) { leaderboardList.innerHTML = `<li class="lb-empty">Chưa có kỷ lục nào. Hãy chơi để ghi danh!</li>`; return; }
    const medals = ["🥇", "🥈", "🥉", "4", "5"];
    leaderboardList.innerHTML = state.leaderboard.map((e, i) => {
      const rankCls = i === 0 ? "rank-1" : i === 1 ? "rank-2" : i === 2 ? "rank-3" : "";
      const skin = CAR_SKINS.find((c) => c.id === e.color) || CAR_SKINS[0];
      const bodyObj = CAR_BODIES.find((b) => b.id === e.body) || CAR_BODIES[0];
      const trailObj = TRAIL_STYLES.find((t) => t.id === e.trail) || TRAIL_STYLES[0];
      const bIcons = Array.isArray(e.topBadges) && e.topBadges.length ? ` ${e.topBadges.join("")}` : "";
      const bCount = Number(e.badgeCount) || 0;
      const cefrLbl = e.cefr || "A1";
      const starsLbl = Number(e.stars) || 0;
      const rankVal = Number(e.lifetimePoints !== undefined ? e.lifetimePoints : e.score) || 0;
      return `<li class="lb-pro-item ${rankCls}">
        <div class="lb-rank-badge">${medals[i] || i + 1}</div>
        <div class="lb-car-mini">${renderCarSvg(bodyObj.id, skin)}</div>
        <div class="lb-info">
          <div class="lb-top-line">
            <span class="lb-player-name">${escapeHtml(e.name)}</span>
            <span class="lb-score-val">${rankVal.toLocaleString("vi-VN")} XP</span>
          </div>
          <div class="lb-chips-row">
            <span class="lb-chip cefr">${escapeHtml(cefrLbl)}</span>
            <span class="lb-chip">${escapeHtml(bodyObj.name)}</span>
            <span class="lb-chip"><span class="lb-trail-dot" style="background:${trailObj.color}"></span>${escapeHtml(trailObj.name)}</span>
            <span class="lb-chip medal">🏅 ${bCount}/${BADGE_DEFS.length}${bIcons}</span>
            ${starsLbl > 0 ? `<span class="lb-chip">⭐ ${starsLbl}</span>` : ""}
          </div>
        </div>
      </li>`;
    }).join("");
  }
  function getFilteredWeakQuestions() {
    const bank = getActiveQuestionBank().concat(window.QUESTIONS_DATA || []);
    const typeF = weakFilterType ? weakFilterType.value : "ALL";
    const lvlF = weakFilterLevel ? weakFilterLevel.value : "ALL";
    return Object.entries(state.weakMap)
      .sort((a, b) => b[1] - a[1])
      .map(([s, c]) => ({ s, c, q: bank.find((x) => x.sentence === s) }))
      .filter(({ q }) => {
        if (!q) return typeF === "ALL" && lvlF === "ALL";
        if (typeF !== "ALL" && normalizeQType(q) !== typeF) return false;
        if (lvlF !== "ALL" && q.level !== lvlF) return false;
        return true;
      });
  }
  function renderWeakList() {
    const entries = getFilteredWeakQuestions();
    if (!entries.length) {
      weakList.innerHTML = `<li style="text-align:center;background:#f8fafc;border-color:#e2e8f0;color:#64748b;">Không có câu yếu phù hợp bộ lọc.</li>`;
      practiceWeakBtn.disabled = true; return;
    }
    const playable = entries.filter((x) => x.q);
    practiceWeakBtn.disabled = playable.length === 0;
    weakList.innerHTML = entries.map(({ s, c, q }) => {
      const meta = q ? `${escapeHtml(TYPE_LABELS[normalizeQType(q)] || q.type)} • ${escapeHtml(q.level)} • ` : "";
      return `<li><div><strong>${escapeHtml(s)}</strong></div><div>${meta}Đáp án: <span class="ans-right">${escapeHtml(q ? q.answer : "—")}</span> • Sai: <strong>${c}</strong></div></li>`;
    }).join("");
  }
  function estimateCefrLevel() {
    let bestPassed = "A1";
    let totalAnswered = 0;
    let totalCorrect = 0;
    CEFR_LEVELS.forEach((lvl) => {
      const s = state.cefrStats[lvl];
      if (!s || !s.total) return;
      totalAnswered += s.total;
      totalCorrect += s.correct;
      if (s.total >= 3 && s.correct / s.total >= 0.7) bestPassed = lvl;
    });
    if (totalAnswered === 0) return { level: "A1", totalAnswered: 0, overallPct: 0 };
    return { level: bestPassed, totalAnswered, overallPct: Math.round((totalCorrect / totalAnswered) * 100) };
  }

  function buildCefrRecommendations() {
    const est = estimateCefrLevel();
    if (est.totalAnswered < 3) {
      return "Hãy chơi thêm ít nhất 3 câu để hệ thống đánh giá chính xác trình độ CEFR và gợi ý phần cần cải thiện.";
    }
    const weakCefr = CEFR_LEVELS
      .map((l) => ({ k: l, s: state.cefrStats[l] }))
      .filter((x) => x.s && x.s.total >= 2)
      .map((x) => ({ k: x.k, pct: Math.round((x.s.correct / x.s.total) * 100) }))
      .sort((a, b) => a.pct - b.pct);

    const weakTypes = Object.entries(state.typeStats)
      .filter(([, s]) => s && s.total >= 2)
      .map(([k, s]) => ({ k: TYPE_LABELS[k] || k, pct: Math.round((s.correct / s.total) * 100) }))
      .sort((a, b) => a.pct - b.pct);

    const weakTopics = Object.entries(state.topicStats)
      .filter(([, s]) => s && s.total >= 2)
      .map(([k, s]) => ({ k, pct: Math.round((s.correct / s.total) * 100) }))
      .filter((x) => x.pct < 70)
      .sort((a, b) => a.pct - b.pct);

    const parts = [];
    if (weakTypes.length && weakTypes[0].pct < 75) parts.push(`dạng <strong>${escapeHtml(weakTypes[0].k)}</strong> (${weakTypes[0].pct}%)`);
    if (weakCefr.length && weakCefr[0].pct < 75) parts.push(`mức <strong>${escapeHtml(weakCefr[0].k)}</strong> (${weakCefr[0].pct}%)`);
    if (weakTopics.length) parts.push(`chủ đề <strong>${escapeHtml(weakTopics[0].k)}</strong> (${weakTopics[0].pct}%)`);

    const rawWeakTypes = Object.entries(state.typeStats)
      .filter(([, s]) => s && s.total >= 2)
      .map(([k, s]) => ({ k, label: TYPE_LABELS[k] || k, pct: Math.round((s.correct / s.total) * 100) }))
      .sort((a, b) => a.pct - b.pct);
    let quickBtn = "";
    if (rawWeakTypes.length && rawWeakTypes[0].pct < 75) {
      quickBtn = `<div><button type="button" class="cefr-quick-btn" data-qtype="${escapeHtml(rawWeakTypes[0].k)}">🚀 Luyện ngay ${escapeHtml(rawWeakTypes[0].label)}</button></div>`;
    } else if (weakCefr.length && weakCefr[0].pct < 75) {
      quickBtn = `<div><button type="button" class="cefr-quick-btn" data-qlevel="${escapeHtml(weakCefr[0].k)}">🚀 Luyện ngay mức ${escapeHtml(weakCefr[0].k)}</button></div>`;
    }
    if (!parts.length) {
      return `🎉 Bạn làm rất ổn ở các mảng đã luyện! Hãy thử bật chế độ <strong>🎯 Tự thích ứng (CEFR)</strong> hoặc nâng lên mức cao hơn để bứt phá.`;
    }
    return `📌 Cần gia tăng luyện tập: ${parts.join(", ")}.${quickBtn}`;
  }

  function renderBars(rows) {
    if (!rows.length) return `<div style="text-align:center;color:#64748b;font-size:0.84rem;padding:12px;">Chưa có dữ liệu. Hãy chơi một ván nhé!</div>`;
    return rows.map((it) => {
      const col = it.pct >= 80 ? "#16a34a" : it.pct >= 50 ? "#f59e0b" : "#dc2626";
      return `<div class="chart-row"><div class="chart-head"><span>${escapeHtml(it.label)}</span><span>${it.pct}% (${it.correct}/${it.total})</span></div><div class="chart-track"><div class="chart-fill" style="width:${it.pct}%;background:${col}"></div></div></div>`;
    }).join("");
  }

  function renderHistorySvgChart(items) {
    const recent = items.slice(0, 12).reverse();
    if (recent.length < 2) return "";
    const w = 320, h = 74, pad = 12;
    const pts = recent.map((it, i) => {
      const pct = it.total ? Math.round((it.correct / it.total) * 100) : 0;
      const x = pad + (i / (recent.length - 1)) * (w - pad * 2);
      const y = h - pad - (pct / 100) * (h - pad * 2);
      return { x, y, pct };
    });
    const pathD = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
    const dots = pts.map((p) => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.2" fill="#2563eb"><title>${p.pct}%</title></circle>`).join("");
    return `<div class="history-svg-wrap"><div class="history-svg-title">📈 Biểu đồ tỉ lệ đúng (${recent.length} ván gần nhất)</div><svg viewBox="0 0 ${w} ${h}" width="100%" height="74" aria-label="Biểu đồ tiến bộ"><line x1="${pad}" y1="${h - pad}" x2="${w - pad}" y2="${h - pad}" stroke="#cbd5e1" stroke-width="1"/><line x1="${pad}" y1="${pad}" x2="${w - pad}" y2="${pad}" stroke="#e2e8f0" stroke-dasharray="3,3" stroke-width="1"/><path d="${pathD}" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${dots}</svg></div>`;
  }

  function renderDailyBarsChart(items) {
    const byDay = {};
    items.forEach((h) => {
      const m = String(h.date || "").match(/(\d{1,2}\/\d{1,2})/);
      const dayKey = m ? m[1] : String(h.date || "").slice(0, 10);
      if (!dayKey) return;
      if (!byDay[dayKey]) byDay[dayKey] = { correct: 0, total: 0 };
      byDay[dayKey].correct += Number(h.correct) || 0;
      byDay[dayKey].total += Number(h.total) || 0;
    });
    const days = Object.entries(byDay).slice(0, 7).reverse();
    if (!days.length) return "";
    const cols = days.map(([lbl, d]) => {
      const pct = d.total ? Math.round((d.correct / d.total) * 100) : 0;
      const col = pct >= 80 ? "#16a34a" : pct >= 50 ? "#f59e0b" : "#dc2626";
      return `<div class="daily-bar-col" title="${lbl}: ${pct}% (${d.correct}/${d.total})"><div class="daily-bar-fill" style="height:${Math.max(8, pct)}%;background:${col};"></div><span class="daily-bar-lbl">${escapeHtml(lbl)}</span></div>`;
    }).join("");
    return `<div class="history-svg-wrap"><div class="history-svg-title">📅 Tiến bộ theo ngày (${days.length} ngày gần nhất)</div><div class="daily-bars-grid">${cols}</div></div>`;
  }

  function buildQuizSheetXlsx(questions) {
    const deck = shuffle(questions).slice(0, Math.min(20, questions.length));
    const examSheet = {
      name: "DeKiemTra",
      freezeRows: 2,
      widths: [7, 14, 10, 42, 20, 20, 20, 18],
      rows: [
        { h: 28, cells: [{ v: "PHIẾU ĐỀ KIỂM TRA TIẾNG ANH — WORDRACE 2D", s: 4 }, { v: "", s: 4 }, { v: "", s: 4 }, { v: "", s: 4 }, { v: "", s: 4 }, { v: "", s: 4 }, { v: "", s: 4 }, { v: "", s: 4 }] },
        { h: 24, cells: ["STT", "Dạng bài", "CEFR", "Câu hỏi", "A", "B", "C", "Trả lời (A/B/C)"].map((v) => ({ v, s: 1 })) },
        ...deck.map((q, i) => {
          const ch = shuffle(q.choices);
          return { h: 24, cells: [i + 1, TYPE_LABELS[normalizeQType(q)] || "Điền từ", q.level, q.sentence, ch[0], ch[1], ch[2], ""] };
        })
      ],
      merges: ["A1:H1"]
    };
    const keySheet = {
      name: "DapAn",
      freezeRows: 1,
      widths: [7, 10, 40, 20, 36, 30],
      rows: [
        { h: 24, cells: ["STT", "CEFR", "Câu hỏi", "Đáp án đúng", "Giải thích", "Dịch nghĩa"].map((v) => ({ v, s: 1 })) },
        ...deck.map((q, i) => ({
          h: 22,
          cells: [i + 1, q.level, q.sentence, { v: q.answer, s: 6 }, q.explanation || "", q.translation || ""]
        }))
      ]
    };
    return [examSheet, keySheet];
  }

  function renderFlashcard() {
    if (!state.fcDeck.length) return;
    const q = state.fcDeck[state.fcIdx];
    fcCounter.textContent = `${state.fcIdx + 1} / ${state.fcDeck.length}`;
    fcBadge.textContent = `${TYPE_LABELS[normalizeQType(q)] || "Điền từ"} • ${q.level}`;
    fcFront.textContent = q.sentence;
    fcBack.innerHTML = `<div><strong>Đáp án:</strong> ${escapeHtml(q.answer)}</div>` +
      (q.translation ? `<div>🇻🇳 ${escapeHtml(q.translation)}</div>` : "") +
      `<div style="font-size:0.78rem;margin-top:3px;">${escapeHtml(q.explanation || "")}</div>`;
    fcCard.classList.toggle("flipped", state.fcFlipped);
    fcBack.classList.toggle("hidden", !state.fcFlipped);
    if (fcBookmarkBtn) {
      const saved = state.bookmarks.includes(q.sentence);
      fcBookmarkBtn.textContent = saved ? "⭐ Đã lưu" : "☆ Lưu";
    }
  }

  function toggleBookmark(sentence) {
    if (!sentence) return false;
    const idx = state.bookmarks.indexOf(sentence);
    let added = false;
    if (idx >= 0) state.bookmarks.splice(idx, 1);
    else { state.bookmarks.unshift(sentence); added = true; }
    persistActiveProfile();
    updateRecordsUi();
    return added;
  }

  function renderBookmarksList() {
    if (!state.bookmarks.length) {
      bookmarksList.innerHTML = `<li style="text-align:center;background:#f8fafc;border-color:#e2e8f0;color:#64748b;">Chưa có câu nào được lưu. Bấm <strong>☆ Lưu</strong> khi học để thêm vào sổ tay!</li>`;
      practiceBookmarksBtn.disabled = true; return;
    }
    practiceBookmarksBtn.disabled = false;
    const bank = getActiveQuestionBank().concat(window.QUESTIONS_DATA || []);
    bookmarksList.innerHTML = state.bookmarks.map((s, idx) => {
      const q = bank.find((x) => x.sentence === s);
      return `<li style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
        <div><strong>${escapeHtml(s)}</strong><div style="font-size:0.74rem;color:#16a34a;">Đáp án: ${escapeHtml(q ? q.answer : "—")}</div></div>
        <button type="button" class="secondary-btn small-btn del-bm" data-idx="${idx}">✕</button>
      </li>`;
    }).join("");
    bookmarksList.querySelectorAll(".del-bm").forEach((b) => {
      b.addEventListener("click", () => {
        state.bookmarks.splice(Number(b.dataset.idx), 1);
        persistActiveProfile(); renderBookmarksList(); updateRecordsUi();
      });
    });
  }

  function applyTheme(theme) {
    state.theme = ["dark", "light", "warm"].includes(theme) ? theme : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    if (themeSelect) themeSelect.value = state.theme;
  }

  function applyFontSize(sz) {
    state.qFontSize = ["sm", "md", "lg"].includes(sz) ? sz : "md";
    document.documentElement.setAttribute("data-qfont", state.qFontSize);
    if (qFontSizeSelect) qFontSizeSelect.value = state.qFontSize;
  }

  function renderTopicChart() {
    const est = estimateCefrLevel();
    const plBadge = state.stats.placementLevel ? ` • Sát hạch: <strong>${escapeHtml(state.stats.placementLevel)}</strong>` : "";
    cefrSummaryBox.innerHTML = `<div><div style="font-size:0.68rem;letter-spacing:0.06em;opacity:0.85;">NĂNG LỰC CEFR</div><div class="cefr-level-big">${escapeHtml(state.stats.placementLevel || est.level)}</div></div><div class="cefr-desc"><div>${escapeHtml(CEFR_DESC[state.stats.placementLevel || est.level])}</div><div style="margin-top:3px;font-weight:700;">Tự chọn: ${est.level} (${est.overallPct}%)${plBadge}</div></div>`;
    cefrRecommendation.innerHTML = buildCefrRecommendations();
    const qBtn = cefrRecommendation.querySelector(".cefr-quick-btn");
    if (qBtn) {
      qBtn.addEventListener("click", () => {
        if (qBtn.dataset.qtype) exerciseTypeSelect.value = qBtn.dataset.qtype;
        if (qBtn.dataset.qlevel) levelSelect.value = qBtn.dataset.qlevel;
        statsOverlay.classList.add("hidden");
        startGame(null, { mode: "classic" });
      });
    }

    tabCefrLevels.classList.toggle("active", state.cefrTab === "levels");
    tabCefrTypes.classList.toggle("active", state.cefrTab === "types");
    tabCefrTopics.classList.toggle("active", state.cefrTab === "topics");
    tabCefrHistory.classList.toggle("active", state.cefrTab === "history");

    if (state.cefrTab === "levels") {
      const rows = CEFR_LEVELS.map((lvl) => {
        const s = state.cefrStats[lvl] || { correct: 0, total: 0 };
        return { label: `CEFR ${lvl}`, correct: s.correct, total: s.total, pct: s.total ? Math.round((s.correct / s.total) * 100) : 0 };
      });
      topicChart.innerHTML = renderBars(rows);
    } else if (state.cefrTab === "types") {
      const rows = Object.entries(state.typeStats)
        .filter(([, s]) => s && s.total > 0)
        .map(([k, s]) => ({ label: TYPE_LABELS[k] || k, correct: s.correct, total: s.total, pct: Math.round((s.correct / s.total) * 100) }))
        .sort((a, b) => a.pct - b.pct);
      topicChart.innerHTML = renderBars(rows);
    } else if (state.cefrTab === "history") {
      const plHist = Array.isArray(state.stats.placementHistory) ? state.stats.placementHistory : [];
      const plHtml = plHist.length
        ? `<div class="history-svg-wrap"><div class="history-svg-title">🧭 Lịch sử Sát hạch (60 câu)</div>` +
          plHist.map((p) => `<div class="history-item" style="margin-bottom:4px;"><div><strong>Sát hạch: ${escapeHtml(p.level)}</strong><div class="history-meta">${escapeHtml(p.date)}</div></div><div><strong>${p.correct}/${p.total}</strong></div></div>`).join("") +
          `</div>`
        : "";
      if (!state.history.length && !plHist.length) {
        topicChart.innerHTML = `<div style="text-align:center;color:#64748b;font-size:0.84rem;padding:12px;">Chưa có lịch sử ván chơi nào.</div>`;
      } else {
        topicChart.innerHTML = plHtml + renderDailyBarsChart(state.history) + renderHistorySvgChart(state.history) + state.history.map((h) => {
          const pct = h.total ? Math.round((h.correct / h.total) * 100) : 0;
          return `<div class="history-item"><div><strong>${escapeHtml(h.mode)}</strong> • ${escapeHtml(h.cefr)}<div class="history-meta">${escapeHtml(h.date)}</div></div><div style="text-align:right;"><strong>${h.score}đ</strong><div class="history-meta">${h.correct}/${h.total} (${pct}%)</div></div></div>`;
        }).join("");
      }
    } else {
      const rows = Object.entries(state.topicStats)
        .filter(([, s]) => s && s.total > 0)
        .map(([k, s]) => ({ label: k, correct: s.correct, total: s.total, pct: Math.round((s.correct / s.total) * 100) }))
        .sort((a, b) => a.pct - b.pct);
      topicChart.innerHTML = renderBars(rows);
    }
  }

  function getDueReviewSentences() {
    const now = Date.now();
    return Object.entries(state.reviewSchedule || {})
      .filter(([, v]) => v && v.dueAt && v.dueAt <= now)
      .map(([s]) => s);
  }

  function updateRecordsUi() {
    const loggedIn = !!(currentUsername && accounts[currentUsername]);
    openAccountBtn.classList.toggle("logged-in", loggedIn);
    menuAvatar.textContent = loggedIn ? "🏅" : "👤";
    menuUserName.textContent = loggedIn ? accounts[currentUsername].displayName : "Khách";
    if (openStudioBtn) {
      openStudioBtn.classList.remove("hidden");
      if (openStudioBtn.parentElement) openStudioBtn.parentElement.classList.add("is-admin-grid");
    }
    menuBestScore.textContent = state.stats.bestScore;
    if (menuLifetimeXp) menuLifetimeXp.textContent = getLifetimePoints().toLocaleString("vi-VN");
    if (menuBestStreak) menuBestStreak.textContent = state.stats.bestStreak;
    if (menuDailyStreak) menuDailyStreak.textContent = state.stats.dailyStreak;
    menuTotalPoints.textContent = state.stats.totalPoints;
    if (garageAffordDot) {
      const canBuyBody = CAR_BODIES.some((b) => !(state.stats.unlockedBodies || ["sedan"]).includes(b.id) && state.stats.totalPoints >= b.cost);
      const canBuyCar = CAR_SKINS.some((c) => !(state.stats.unlockedCars || ["classic"]).includes(c.id) && state.stats.totalPoints >= c.cost);
      const canBuyTrail = TRAIL_STYLES.some((t) => !(state.stats.unlockedTrails || ["default"]).includes(t.id) && state.stats.totalPoints >= t.cost);
      garageAffordDot.classList.toggle("hidden", !(canBuyBody || canBuyCar || canBuyTrail));
    }

    // Daily goal bar
    const today = todayStr();
    const answeredToday = state.stats.dailyAnsweredDate === today ? (Number(state.stats.dailyAnswered) || 0) : 0;
    const goal = Number(state.stats.dailyGoal) || 20;
    if (dailyGoalSelect) dailyGoalSelect.value = String(goal);
    if (dailyGoalText && dailyGoalFill) {
      dailyGoalText.textContent = `${answeredToday}/${goal}${answeredToday >= goal ? " ✓" : ""}`;
      const pct = Math.min(100, Math.round((answeredToday / goal) * 100));
      dailyGoalFill.style.width = `${pct}%`;
      dailyGoalFill.style.background = pct >= 100 ? "#10b981" : "#4f46e5";
    }
    if (menuHeaderBadges) {
      const unlocked = BADGE_DEFS.filter((b) => state.badges[b.id]);
      menuHeaderBadges.textContent = `🏅 ${unlocked.length}/${BADGE_DEFS.length}`;
      if (menuHeaderBadgesBtn) {
        const names = unlocked.map((b) => `${b.icon} ${b.label}`).join(", ");
        menuHeaderBadgesBtn.title = unlocked.length ? `Huy hiệu: ${names}` : "Chưa có huy hiệu — bấm để xem điều kiện";
      }
    }
    if (bookmarkCountLabel) bookmarkCountLabel.textContent = state.bookmarks.length;

    // Smart Recommended Next Step (checks Due Date SRS first!)
    const dueList = getDueReviewSentences();
    if (recommendedActionBtn) {
      if (dueList.length > 0) {
        recommendedActionBtn.textContent = `🔔 Ôn ${dueList.length} câu`;
        recommendedActionBtn.title = `Có ${dueList.length} câu đến hạn ôn tập hôm nay — bấm để ôn ngay`;
        state.recAction = { kind: "due" };
      } else if (!state.stats.placementLevel) {
        recommendedActionBtn.textContent = `💡 Sát hạch (${getComprehensiveCredits()})`;
        recommendedActionBtn.title = `Bài Sát hạch 60 câu (còn ${getComprehensiveCredits()} lượt miễn phí)`;
        state.recAction = { kind: "placement" };
      } else if (Object.keys(state.weakMap).length >= 3) {
        const wc = Object.keys(state.weakMap).length;
        recommendedActionBtn.textContent = `💡 Ôn ${wc} câu sai`;
        recommendedActionBtn.title = `Gợi ý ôn lại ${wc} câu sai`;
        state.recAction = { kind: "weak" };
      } else {
        const weakTypes = Object.entries(state.typeStats)
          .filter(([, s]) => s && s.total >= 2)
          .map(([k, s]) => ({ k, pct: Math.round((s.correct / s.total) * 100) }))
          .sort((a, b) => a.pct - b.pct);
        if (weakTypes.length && weakTypes[0].pct < 75) {
          const tLbl = TYPE_LABELS[weakTypes[0].k] || weakTypes[0].k;
          recommendedActionBtn.textContent = `💡 ${tLbl} ${weakTypes[0].pct}%`;
          recommendedActionBtn.title = `Gợi ý luyện dạng ${tLbl} (${weakTypes[0].pct}%)`;
          state.recAction = { kind: "type", type: weakTypes[0].k };
        } else {
          recommendedActionBtn.textContent = "💡 Ôn nhanh";
          recommendedActionBtn.title = "Ôn nhanh 2 phút giữ phong độ";
          state.recAction = { kind: "warmup" };
        }
      }
    }
    if (placementCreditsLabel) placementCreditsLabel.textContent = String(getComprehensiveCredits());
    menuBadges.innerHTML = renderBadgesHtml(BADGE_DEFS, state.badges);
    syncPracticeLevelLocks();
    populateTopics();
    renderCarSelector();
    renderDeckLibrarySelect();
    deckSourceLabel.textContent = `${getActiveQuestionBank().length}`;
    weakCountLabel.textContent = Object.keys(state.weakMap).length;
    updateFilterPreview();
  }

  // ===== Studio Editor Logic =====
  function showStudioStatus(msg, ok) { studioStatus.textContent = msg; studioStatus.className = `import-status ${ok ? "ok" : "err"}`; }
  function showImportStatus(msg, ok) { importStatus.textContent = msg; importStatus.className = `import-status ${ok ? "ok" : "err"}`; }

  function renderDeckLibrarySelect() {
    const allQs = window.QUESTIONS_DATA || [];
    const toeicCount = allQs.filter((q) => /TOEIC:|Công việc|Kinh doanh|Công sở|Đàm phán|Collocations|Cụm từ/.test(q.topic)).length;
    const ieltsCount = allQs.filter((q) => /IELTS:/.test(q.topic) || (["B2", "C1", "C2"].includes(q.level) && ["fill", "synonym", "collocation", "reading", "translate"].includes(normalizeQType(q)))).length;
    const thptCount = allQs.filter((q) => ["A2", "B1", "B2"].includes(q.level) && ["fill", "error", "synonym", "dialogue", "reading"].includes(normalizeQType(q))).length;
    const opts = [
      `<option value="default">Mặc định (${allQs.length} câu)</option>`,
      `<option value="preset_toeic">🎯 TOEIC Part 5 & Công sở (${toeicCount} câu)</option>`,
      `<option value="preset_ielts">📚 IELTS Học thuật (${ieltsCount} câu)</option>`,
      `<option value="preset_thpt">🏫 Tiếng Anh THPT (${thptCount} câu)</option>`
    ];
    state.decks.forEach((d) => opts.push(`<option value="${escapeHtml(d.id)}">${escapeHtml(d.name)} (${d.questions.length} câu)</option>`));
    deckLibrarySelect.innerHTML = opts.join("");
    deckLibrarySelect.value = state.activeDeckId;
    deleteDeckBtn.disabled = state.activeDeckId === "default" || state.activeDeckId.startsWith("preset_");
  }

  function highlightErrorInSentence(sentence, answer) {
    const escSent = escapeHtml(sentence.replace("___", "_____"));
    if (!sentence.toLowerCase().startsWith("chọn từ sai:") || !answer) return escSent;
    const escAns = escapeHtml(answer);
    const safeRegex = escAns.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return escSent.replace(new RegExp(`\\b${safeRegex}\\b`, "i"), `<u style="color:#dc2626;font-weight:800;">$&</u>`);
  }

  function ensureEditableDeck() {
    if (state.activeDeckId !== "default" && !state.activeDeckId.startsWith("preset_")) {
      const existing = state.decks.find((d) => d.id === state.activeDeckId);
      if (existing) return existing;
    }
    const id = "deck_" + Date.now();
    const copy = (window.QUESTIONS_DATA || []).map((q, i) => Object.assign({}, q, { id: i + 1 }));
    const deck = { id, name: `Bộ tùy chỉnh ${state.decks.length + 1}`, questions: copy };
    state.decks.push(deck);
    state.activeDeckId = id;
    writeJson(STORAGE_DECKS_KEY, state.decks);
    localStorage.setItem(STORAGE_ACTIVE_DECK_KEY, id);
    renderDeckLibrarySelect();
    return deck;
  }

  function resetStudioForm() {
    state.editingQIndex = -1;
    stType.value = "fill"; stLevel.value = "A1";
    stSentence.value = ""; stChoices.forEach((el) => { el.value = ""; });
    stTopic.value = ""; stTranslation.value = ""; stExplanation.value = "";
    const firstRadio = document.querySelector('input[name="stAns"][value="0"]');
    if (firstRadio) firstRadio.checked = true;
    stSaveQBtn.textContent = "+ Thêm câu vào bộ";
    stCancelEditBtn.classList.add("hidden");
  }

  function renderStudioQuestionList() {
    const deck = getActiveDeckObj();
    const qKw = stSearchInput ? stSearchInput.value.trim().toLowerCase() : "";
    const qTypeF = stFilterType ? stFilterType.value : "ALL";
    const qLvlF = stFilterLevel ? stFilterLevel.value : "ALL";
    const rows = deck.questions
      .map((q, idx) => ({ q, idx }))
      .filter(({ q }) => {
        if (qTypeF !== "ALL" && normalizeQType(q) !== qTypeF) return false;
        if (qLvlF !== "ALL" && q.level !== qLvlF) return false;
        if (qKw && !(`${q.sentence} ${q.answer} ${q.topic}`).toLowerCase().includes(qKw)) return false;
        return true;
      });
    const shown = rows.slice(0, 120);
    studioQuestionList.innerHTML = shown.map(({ q, idx }) => {
      const t = TYPE_LABELS[normalizeQType(q)] || "Điền từ";
      const qs = state.qStats && state.qStats[q.sentence];
      let diffHtml = "";
      if (qs && qs.t > 0) {
        const pct = Math.round((qs.c / qs.t) * 100);
        const cls = pct >= 80 ? "easy" : pct >= 50 ? "mid" : "hard";
        const lbl = pct >= 80 ? "Dễ" : pct >= 50 ? "Vừa" : "Khó";
        diffHtml = `<span class="q-diff-badge ${cls}">${lbl} ${qs.c}/${qs.t}</span>`;
      }
      return `<li>
        <div class="studio-q-info">
          <strong>${idx + 1}. [${escapeHtml(t)}] ${escapeHtml(q.sentence)}${diffHtml}</strong>
          <span>Đáp án: <em>${escapeHtml(q.answer)}</em> • ${escapeHtml(q.level)} • ${escapeHtml(q.topic)}</span>
        </div>
        <div class="studio-q-actions">
          <button type="button" class="edit-q" data-idx="${idx}" title="Sửa">✏️</button>
          <button type="button" class="del del-q" data-idx="${idx}" title="Xóa">🗑</button>
        </div>
      </li>`;
    }).join("") + (rows.length > shown.length ? `<li style="justify-content:center;color:#64748b;">Đang hiện ${shown.length}/${rows.length} câu — nhập từ khóa để lọc chính xác hơn.</li>` : (rows.length === 0 ? `<li style="justify-content:center;color:#64748b;">Không tìm thấy câu hỏi phù hợp.</li>` : ""));

    studioQuestionList.querySelectorAll(".edit-q").forEach((b) => {
      b.addEventListener("click", () => {
        const idx = Number(b.dataset.idx);
        const q = getActiveDeckObj().questions[idx]; if (!q) return;
        state.editingQIndex = idx;
        stType.value = normalizeQType(q);
        stLevel.value = q.level || "A1";
        stSentence.value = q.sentence || "";
        q.choices.forEach((c, i) => { if (stChoices[i]) stChoices[i].value = c; });
        const ansIdx = Math.max(0, q.choices.indexOf(q.answer));
        const rad = document.querySelector(`input[name="stAns"][value="${ansIdx}"]`);
        if (rad) rad.checked = true;
        stTopic.value = q.topic || "";
        stTranslation.value = q.translation || "";
        stExplanation.value = q.explanation || "";
        stSaveQBtn.textContent = "💾 Lưu câu đã sửa";
        stCancelEditBtn.classList.remove("hidden");
      });
    });

    studioQuestionList.querySelectorAll(".del-q").forEach((b) => {
      b.addEventListener("click", () => {
        const idx = Number(b.dataset.idx);
        const deck = ensureEditableDeck();
        if (deck.questions.length <= 1) { showStudioStatus("Cần giữ lại ít nhất 1 câu hỏi.", false); return; }
        deck.questions.splice(idx, 1);
        writeJson(STORAGE_DECKS_KEY, state.decks);
        if (state.editingQIndex === idx) resetStudioForm();
        renderStudioQuestionList(); updateRecordsUi();
        showStudioStatus("Đã xóa câu hỏi.", true);
      });
    });
  }

  // ===== Import CSV / JSON =====
  function parseCsvLine(line) {
    const out = []; let cur = ""; let inQ = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') { if (inQ && line[i + 1] === '"') { cur += '"'; i++; } else inQ = !inQ; }
      else if (ch === "," && !inQ) { out.push(cur.trim()); cur = ""; }
      else cur += ch;
    }
    out.push(cur.trim()); return out;
  }
  function validateQuestionList(rawList) {
    const valid = [], errors = [];
    rawList.forEach((item, idx) => {
      const sentence = String(item.sentence || "").trim();
      const choices = Array.isArray(item.choices) ? item.choices.map((c) => String(c).trim()).filter(Boolean) : [];
      const answer = String(item.answer || "").trim();
      const type = item.type && TYPE_LABELS[item.type] ? item.type : (sentence.includes("___") ? "fill" : "translate");
      if (!sentence) { errors.push(`Dòng ${idx + 1}: thiếu nội dung câu hỏi.`); return; }
      if (type === "fill" && !sentence.includes("___")) { errors.push(`Dòng ${idx + 1}: dạng Điền từ cần có '___'.`); return; }
      if (choices.length !== 3) { errors.push(`Dòng ${idx + 1}: cần đúng 3 lựa chọn.`); return; }
      if (!choices.includes(answer)) { errors.push(`Dòng ${idx + 1}: đáp án '${answer}' không có trong 3 lựa chọn.`); return; }
      valid.push({
        id: idx + 1, type, level: String(item.level || "Custom").trim(),
        topic: String(item.topic || TYPE_LABELS[type]).trim(), sentence, choices, answer,
        explanation: String(item.explanation || `Đáp án đúng là '${answer}'.`).trim(),
        translation: String(item.translation || "").trim()
      });
    });
    return { valid, errors };
  }
  function buildDeckXlsxSheets(customQuestions = null) {
    const sampleRows = customQuestions && customQuestions.length
      ? customQuestions.map((q) => [
          normalizeQType(q), q.level || "A1", q.topic || "", q.sentence || "",
          (q.choices && q.choices[0]) || "", (q.choices && q.choices[1]) || "", (q.choices && q.choices[2]) || "",
          q.answer || "", q.explanation || "", q.translation || ""
        ])
      : [
          ["fill", "A1", "Ngữ pháp: Thì động từ", "She ___ coffee every morning.", "drink", "drinks", "drinking", "drinks", "Chủ ngữ số ít 'She' thêm -s.", "Cô ấy uống cà phê mỗi sáng."],
          ["synonym", "A1", "Từ vựng: Đồng nghĩa", "Từ ĐỒNG nghĩa với 'happy' là:", "joyful", "angry", "tired", "joyful", "Cả hai đều có nghĩa là vui vẻ.", "happy = joyful"],
          ["translate", "A1", "Từ vựng: Du lịch & Giao thông", "Nghĩa tiếng Việt của 'helmet' là:", "Mũ bảo hiểm", "Áo khoác", "Balo", "Mũ bảo hiểm", "'Helmet' là mũ bảo hiểm khi đi xe.", "helmet (n): mũ bảo hiểm"],
          ["error", "A2", "Ngữ pháp: Giới từ & Mạo từ", "Chọn từ SAI: I bought a apple yesterday.", "bought", "a", "yesterday", "a", "Trước nguyên âm phải dùng 'an'.", "Sửa lại: I bought an apple yesterday."],
          ["spelling", "B1", "Chính tả: Trung cấp (B1–B2)", "en__ronment (môi trường)", "vi", "ve", "va", "vi", "Viết đúng là 'environment'.", "environment: môi trường"],
          ["collocation", "A2", "Cụm từ: Phổ thông (A1–B2)", "Ghép cụm đúng: make a ___", "mistake", "shower", "homework", "mistake", "Cụm chuẩn là 'make a mistake'.", "make a mistake: mắc lỗi"],
          ["dialogue", "A2", "Giao tiếp: Mua sắm & Du lịch", "A: \"How much is this shirt?\" — B: ?", "It's $20.", "Yes, I do.", "On Monday.", "It's $20.", "'How much' dùng để hỏi giá tiền.", "Áo này giá bao nhiêu? — 20 đô."]
        ];

    const headers = ["type", "level", "topic", "sentence", "choice1", "choice2", "choice3", "answer", "explanation", "translation"];
    const sub = ["(Drop-down)", "(Drop-down)", "(Chủ đề)", "(Câu hỏi)", "(Lựa chọn 1)", "(Lựa chọn 2)", "(Lựa chọn 3)", "(Drop-down E–G)", "(Giải thích)", "(Dịch nghĩa)"];

    const cauHoiSheet = {
      name: "CauHoi",
      freezeRows: 2,
      widths: [14, 10, 26, 40, 20, 20, 20, 20, 36, 32],
      rows: [
        { h: 26, cells: headers.map((v) => ({ v, s: 1 })) },
        { h: 20, cells: sub.map((v) => ({ v, s: 2 })) },
        ...sampleRows.map((r, i) => ({ h: 22, cells: r.map((v) => ({ v, s: i % 2 === 0 ? 0 : 3 })) }))
      ],
      validations: [
        { sqref: "A3:A500", formula: '"fill,synonym,translate,error,spelling,collocation,dialogue,reading"', title: "Chọn dạng bài (type)", prompt: "Chọn 1 trong 8 mã dạng bài." },
        { sqref: "B3:B500", formula: '"A1,A2,B1,B2,C1,C2"', title: "Chọn trình độ CEFR", prompt: "Chọn A1, A2, B1, B2, C1 hoặc C2." },
        { sqref: "H3:H500", formula: "E3:G3", title: "Chọn đáp án đúng", prompt: "Chọn 1 trong 3 lựa chọn ở cột E, F, G cùng dòng." }
      ]
    };

    const guideSheet = {
      name: "HuongDan",
      widths: [24, 16, 62],
      rows: [
        { h: 30, cells: [{ v: "HƯỚNG DẪN ĐIỀN FILE EXCEL (.XLSX) IMPORT CHO WORDRACE 2D", s: 4 }, { v: "", s: 4 }, { v: "", s: 4 }] },
        { h: 10, cells: ["", "", ""] },
        { h: 22, cells: [{ v: "1. QUY TẮC CHUNG", s: 5 }, { v: "", s: 5 }, { v: "", s: 5 }] },
        { h: 22, cells: [{ v: "Cột", s: 1 }, { v: "Bắt buộc?", s: 1 }, { v: "Cách điền đúng", s: 1 }] },
        { h: 20, cells: [{ v: "type", s: 3 }, "Có", "Chọn từ Drop-down list (7 dạng bài cố định)."] },
        { h: 20, cells: [{ v: "level", s: 3 }, "Có", "Chọn trình độ CEFR từ Drop-down list (A1, A2, B1, B2, C1, C2)."] },
        { h: 20, cells: [{ v: "topic", s: 3 }, "Nên có", "Chủ đề ngữ pháp / từ vựng / giao tiếp ngắn gọn."] },
        { h: 20, cells: [{ v: "sentence", s: 3 }, "Có", "Nội dung câu hỏi. Dạng 'fill' bắt buộc có 3 dấu gạch dưới ___."] },
        { h: 20, cells: [{ v: "choice1..choice3", s: 3 }, "Có", "Điền đủ 3 đáp án khác nhau cho 3 làn đường đua."] },
        { h: 20, cells: [{ v: "answer", s: 3 }, "Có", "Chọn từ Drop-down list (tự lấy từ choice1, choice2, choice3 cùng dòng)."] },
        { h: 20, cells: [{ v: "explanation", s: 3 }, "Nên có", "Giải thích ngắn bằng tiếng Việt."] },
        { h: 20, cells: [{ v: "translation", s: 3 }, "Tùy chọn", "Dịch nghĩa tiếng Việt của cả câu."] },
        { h: 10, cells: ["", "", ""] },
        { h: 22, cells: [{ v: "2. 7 DẠNG BÀI (cột type)", s: 5 }, { v: "", s: 5 }, { v: "", s: 5 }] },
        { h: 22, cells: [{ v: "Mã type", s: 1 }, { v: "Tên tiếng Việt", s: 1 }, { v: "Ví dụ cột sentence", s: 1 }] },
        { h: 20, cells: [{ v: "fill", s: 3 }, "Điền từ", "She ___ to school every day."] },
        { h: 20, cells: [{ v: "synonym", s: 3 }, "Đồng/Trái nghĩa", "Từ ĐỒNG nghĩa với 'happy' là:"] },
        { h: 20, cells: [{ v: "translate", s: 3 }, "Dịch nghĩa", "Nghĩa tiếng Việt của 'helmet' là:"] },
        { h: 20, cells: [{ v: "error", s: 3 }, "Tìm lỗi sai", "Chọn từ SAI: I bought a apple yesterday."] },
        { h: 20, cells: [{ v: "spelling", s: 3 }, "Chính tả", "en__ronment (môi trường)"] },
        { h: 20, cells: [{ v: "collocation", s: 3 }, "Ghép cụm từ", "Ghép cụm đúng: make a ___"] },
        { h: 20, cells: [{ v: "dialogue", s: 3 }, "Giao tiếp", "A: \"How much is this shirt?\" — B: ?"] },
        { h: 10, cells: ["", "", ""] },
        { h: 22, cells: [{ v: "3. CÁCH IMPORT VÀO WORDRACE 2D", s: 5 }, { v: "", s: 5 }, { v: "", s: 5 }] },
        { h: 20, cells: [{ v: "Bước 1", s: 3 }, "Điền nội dung", "Điền câu hỏi từ dòng 3 trở xuống ở sheet 'CauHoi' (xóa/sửa 7 dòng mẫu nếu cần)."] },
        { h: 20, cells: [{ v: "Bước 2", s: 3 }, "Lưu file", "Lưu file dưới định dạng Excel Workbook (.xlsx) trong Microsoft Office 365."] },
        { h: 20, cells: [{ v: "Bước 3", s: 3 }, "Import vào game", "Mở WordRace 2D -> Mục khác -> Question Studio -> Import / Chia sẻ -> Chọn file .xlsx -> Lưu."] }
      ],
      merges: ["A1:C1", "A3:C3", "A14:C14", "A24:C24"]
    };

    return [cauHoiSheet, guideSheet];
  }

  function buildCefrReportSheets() {
    const est = estimateCefrLevel();
    const player = currentUsername && accounts[currentUsername] ? accounts[currentUsername].displayName : "Khách";
    const pctStyle = (p) => (p >= 80 ? 6 : p >= 50 ? 7 : 8);

    const overview = {
      name: "TongQuan",
      widths: [28, 42],
      rows: [
        { h: 30, cells: [{ v: "BÁO CÁO NĂNG LỰC TIẾNG ANH CEFR — WORDRACE 2D", s: 4 }, { v: "", s: 4 }] },
        { h: 22, cells: [{ v: "Học sinh / Tài khoản", s: 3 }, player] },
        { h: 22, cells: [{ v: "Ngày xuất báo cáo", s: 3 }, new Date().toLocaleString("vi-VN")] },
        { h: 22, cells: [{ v: "Kết quả Sát hạch gần nhất", s: 3 }, { v: state.stats.placementLevel || "Chưa thi", s: 6 }] },
        { h: 22, cells: [{ v: "Ước lượng luyện tập tích lũy", s: 3 }, { v: est.level, s: 5 }] },
        { h: 22, cells: [{ v: "Mô tả trình độ", s: 3 }, CEFR_DESC[est.level] || ""] },
        { h: 22, cells: [{ v: "Tổng số câu đã trả lời", s: 3 }, est.totalAnswered] },
        { h: 22, cells: [{ v: "Tỉ lệ trả lời đúng chung", s: 3 }, { v: `${est.overallPct}%`, s: pctStyle(est.overallPct) }] },
        { h: 22, cells: [{ v: "Điểm kỷ lục / Tích lũy", s: 3 }, `${state.stats.bestScore} / ${state.stats.totalPoints}`] },
        { h: 22, cells: [{ v: "Chuỗi combo cao nhất", s: 3 }, state.stats.bestStreak] },
        { h: 22, cells: [{ v: "Nhận xét & Đề xuất", s: 3 }, buildCefrRecommendations().replace(/<[^>]+>/g, "")] }
      ],
      merges: ["A1:B1"]
    };

    const cefrSheet = {
      name: "TheoCEFR",
      freezeRows: 1,
      widths: [16, 12, 12, 14, 34],
      rows: [
        { h: 24, cells: ["Mức CEFR", "Đúng", "Tổng", "Tỉ lệ %", "Đánh giá"].map((v) => ({ v, s: 1 })) },
        ...CEFR_LEVELS.map((l) => {
          const s = state.cefrStats[l] || { correct: 0, total: 0 };
          const p = s.total ? Math.round((s.correct / s.total) * 100) : 0;
          const note = !s.total ? "Chưa luyện" : p >= 80 ? "Rất tốt" : p >= 50 ? "Cần ôn thêm" : "Còn yếu — nên ưu tiên luyện";
          return { h: 21, cells: [{ v: l, s: 3 }, s.correct, s.total, { v: s.total ? `${p}%` : "—", s: s.total ? pctStyle(p) : 0 }, note] };
        })
      ]
    };

    const typeSheet = {
      name: "TheoDangBai",
      freezeRows: 1,
      widths: [24, 12, 12, 14],
      rows: [
        { h: 24, cells: ["Dạng bài tập", "Đúng", "Tổng", "Tỉ lệ %"].map((v) => ({ v, s: 1 })) },
        ...Object.entries(state.typeStats).filter(([, s]) => s && s.total > 0).map(([k, s]) => {
          const p = Math.round((s.correct / s.total) * 100);
          return { h: 21, cells: [{ v: TYPE_LABELS[k] || k, s: 3 }, s.correct, s.total, { v: `${p}%`, s: pctStyle(p) }] };
        })
      ]
    };

    const topicSheet = {
      name: "TheoChuDe",
      freezeRows: 1,
      widths: [34, 12, 12, 14],
      rows: [
        { h: 24, cells: ["Chủ đề", "Đúng", "Tổng", "Tỉ lệ %"].map((v) => ({ v, s: 1 })) },
        ...Object.entries(state.topicStats).filter(([, s]) => s && s.total > 0)
          .sort((a, b) => (a[1].correct / a[1].total) - (b[1].correct / b[1].total))
          .map(([k, s]) => {
            const p = Math.round((s.correct / s.total) * 100);
            return { h: 21, cells: [{ v: k, s: 3 }, s.correct, s.total, { v: `${p}%`, s: pctStyle(p) }] };
          })
      ]
    };

    const historySheet = {
      name: "LichSuVan",
      freezeRows: 1,
      widths: [22, 14, 12, 14, 12, 12],
      rows: [
        { h: 24, cells: ["Thời gian", "Chế độ", "Điểm", "Đúng/Tổng", "Tỉ lệ %", "CEFR"].map((v) => ({ v, s: 1 })) },
        ...state.history.map((h) => {
          const p = h.total ? Math.round((h.correct / h.total) * 100) : 0;
          return { h: 20, cells: [h.date, h.mode, h.score, `${h.correct}/${h.total}`, { v: `${p}%`, s: pctStyle(p) }, h.cefr] };
        })
      ]
    };

    return [overview, cefrSheet, typeSheet, topicSheet, historySheet];
  }

  function buildRoundReportSheets() {
    const player = currentUsername && accounts[currentUsername] ? accounts[currentUsername].displayName : "Khách";
    const pct = state.answeredCount ? Math.round((state.correctCount / state.answeredCount) * 100) : 0;
    const est = estimateCefrLevel();
    return [
      {
        name: "KetQuaVan",
        widths: [26, 38],
        rows: [
          { h: 28, cells: [{ v: "PHIẾU KẾT QUẢ VÁN CHƠI — WORDRACE 2D", s: 4 }, { v: "", s: 4 }] },
          { h: 22, cells: [{ v: "Người chơi", s: 3 }, player] },
          { h: 22, cells: [{ v: "Ngày chơi", s: 3 }, new Date().toLocaleString("vi-VN")] },
          { h: 22, cells: [{ v: "Chế độ", s: 3 }, state.gameMode] },
          { h: 22, cells: [{ v: "Tổng điểm", s: 3 }, state.score] },
          { h: 22, cells: [{ v: "Số câu đúng", s: 3 }, `${state.correctCount} / ${state.answeredCount} (${pct}%)`] },
          { h: 22, cells: [{ v: "Chuỗi cao nhất", s: 3 }, state.bestStreak] },
          { h: 22, cells: [{ v: "Ước lượng CEFR", s: 3 }, { v: est.level, s: 6 }] }
        ],
        merges: ["A1:B1"]
      },
      {
        name: "CauLamSai",
        freezeRows: 1,
        widths: [38, 18, 18, 32, 34],
        rows: [
          { h: 24, cells: ["Câu hỏi", "Bạn chọn", "Đáp án đúng", "Dịch nghĩa", "Giải thích"].map((v) => ({ v, s: 1 })) },
          ...state.wrongHistory.map((w, i) => ({
            h: 22,
            cells: [
              { v: w.sentence, s: i % 2 === 0 ? 0 : 3 },
              { v: w.picked, s: 8 },
              { v: w.answer, s: 6 },
              { v: w.translation || "", s: i % 2 === 0 ? 0 : 3 },
              { v: w.explanation || "", s: i % 2 === 0 ? 0 : 3 }
            ]
          }))
        ]
      }
    ];
  }

  function parseRowsToQuestions(rows) {
    const objs = [];
    rows.forEach((cols, idx) => {
      if (!cols || !cols.some((c) => c)) return;
      const first = String(cols[0] || "").trim().toLowerCase();
      if (first === "type" || first === "(drop-down)" || first === "(dropdown)" || first === "sentence") return;
      if (cols.length < 5) { objs.push({ sentence: "", choices: [], answer: "" }); return; }
      if (TYPE_LABELS[String(cols[0] || "").trim()]) {
        objs.push({ type: cols[0], level: cols[1] || "A1", topic: cols[2] || "", sentence: cols[3], choices: [cols[4], cols[5], cols[6]], answer: cols[7], explanation: cols[8] || "", translation: cols[9] || "" });
      } else {
        objs.push({ sentence: cols[0], choices: [cols[1], cols[2], cols[3]], answer: cols[4], level: cols[5] || "Custom", topic: cols[6] || "Tự nhập", explanation: cols[7] || "", translation: cols[8] || "", type: cols[9] || "" });
      }
    });
    return validateQuestionList(objs);
  }

  function dlXlsx(filename, sheets) {
    if (window.WordRaceXlsx) window.WordRaceXlsx.downloadXlsx(filename, sheets);
  }

  // ===== Legacy SpreadsheetML (.xls) Parser fallback =====
  function xmlEsc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");
  }

  function xlsCell(val, styleId = "sCell") {
    return `<Cell ss:StyleID="${styleId}"><Data ss:Type="String">${xmlEsc(val)}</Data></Cell>`;
  }

  function buildExcelTemplateXml(customQuestions = null) {
    const sampleRows = customQuestions && customQuestions.length
      ? customQuestions.map((q) => [
          normalizeQType(q), q.level || "A1", q.topic || "", q.sentence || "",
          (q.choices && q.choices[0]) || "", (q.choices && q.choices[1]) || "", (q.choices && q.choices[2]) || "",
          q.answer || "", q.explanation || "", q.translation || ""
        ])
      : [
          ["fill", "A1", "Thì hiện tại đơn", "She ___ coffee every morning.", "drink", "drinks", "drinking", "drinks", "Chủ ngữ số ít 'She' thêm -s.", "Cô ấy uống cà phê mỗi sáng."],
          ["synonym", "A1", "Đồng / Trái nghĩa", "Từ ĐỒNG nghĩa với 'happy' là:", "joyful", "angry", "tired", "joyful", "Cả hai đều có nghĩa là vui vẻ.", "happy = joyful"],
          ["translate", "A1", "Dịch nghĩa", "Nghĩa tiếng Việt của 'helmet' là:", "Mũ bảo hiểm", "Áo khoác", "Balo", "Mũ bảo hiểm", "'Helmet' là mũ bảo hiểm khi đi xe.", "helmet (n): mũ bảo hiểm"],
          ["error", "A2", "Tìm lỗi sai", "Chọn từ SAI: I bought a apple yesterday.", "bought", "a", "yesterday", "a", "Trước nguyên âm phải dùng 'an'.", "Sửa lại: I bought an apple yesterday."],
          ["spelling", "B1", "Chính tả", "en__ronment (môi trường)", "vi", "ve", "va", "vi", "Viết đúng là 'environment'.", "environment: môi trường"],
          ["collocation", "A2", "Collocations", "Ghép cụm đúng: make a ___", "mistake", "shower", "homework", "mistake", "Cụm chuẩn là 'make a mistake'.", "make a mistake: mắc lỗi"],
          ["dialogue", "A2", "Giao tiếp", "A: \"How much is this shirt?\" — B: ?", "It's $20.", "Yes, I do.", "On Monday.", "It's $20.", "'How much' dùng để hỏi giá tiền.", "Áo này giá bao nhiêu? — 20 đô."]
        ];

    const headers = ["type", "level", "topic", "sentence", "choice1", "choice2", "choice3", "answer", "explanation", "translation"];
    const headerSub = ["(Dropdown)", "(Dropdown)", "(Chủ đề)", "(Câu hỏi)", "(Lựa chọn 1)", "(Lựa chọn 2)", "(Lựa chọn 3)", "(Dropdown 1-3)", "(Giải thích)", "(Dịch nghĩa)"];

    const cauHoiRows = [
      `<Row ss:Height="24">${headers.map((h) => xlsCell(h, "sHeader")).join("")}</Row>`,
      `<Row ss:Height="18">${headerSub.map((h) => xlsCell(h, "sSub")).join("")}</Row>`,
      ...sampleRows.map((r, idx) => `<Row ss:Height="22">${r.map((v) => xlsCell(v, idx % 2 === 0 ? "sCell" : "sAlt")).join("")}</Row>`)
    ];

    const guideRows = [
      ["HƯỚNG DẪN ĐIỀN FILE EXCEL IMPORT CHO WORDRACE 2D", "", ""],
      ["", "", ""],
      ["1. QUY TẮC CHUNG", "", ""],
      ["Cột", "Bắt buộc?", "Cách điền đúng"],
      ["type", "Có", "Chọn từ Drop-down list (fill, synonym, translate, error, spelling, collocation, dialogue)."],
      ["level", "Có", "Chọn trình độ CEFR từ Drop-down list (A1, A2, B1, B2, C1, C2)."],
      ["topic", "Nên có", "Chủ đề ngữ pháp/từ vựng ngắn gọn (VD: Giới từ, Thì hiện tại đơn, Giao tiếp)."],
      ["sentence", "Có", "Nội dung câu hỏi. RIÊNG dạng 'fill' bắt buộc có 3 dấu gạch dưới ___."],
      ["choice1 / choice2 / choice3", "Có", "Điền đủ 3 đáp án khác nhau để hiển thị trên 3 làn đường đua."],
      ["answer", "Có", "Chọn từ Drop-down list (tự động lấy từ choice1..choice3 của cùng dòng)."],
      ["explanation", "Nên có", "Giải thích ngắn gọn bằng tiếng Việt (hiện sau khi trả lời)."],
      ["translation", "Tùy chọn", "Dịch nghĩa tiếng Việt của cả câu hoặc từ vựng."],
      ["", "", ""],
      ["2. GIẢI THÍCH 7 DẠNG BÀI (cột type)", "", ""],
      ["Mã type", "Tên tiếng Việt", "Ví dụ cột sentence"],
      ["fill", "Điền từ chỗ trống", "She ___ to school every day."],
      ["synonym", "Đồng / Trái nghĩa", "Từ ĐỒNG nghĩa với 'happy' là:"],
      ["translate", "Dịch nghĩa từ / cụm", "Nghĩa tiếng Việt của 'helmet' là:"],
      ["error", "Tìm lỗi sai trong câu", "Chọn từ SAI: I bought a apple yesterday."],
      ["spelling", "Chính tả (khuyết chữ)", "en__ronment (môi trường)"],
      ["collocation", "Ghép cụm từ", "Ghép cụm đúng: make a ___"],
      ["dialogue", "Giao tiếp ngắn", "A: \"How much is this shirt?\" — B: ?"],
      ["", "", ""],
      ["3. KHUNG TRÌNH ĐỘ CEFR (cột level)", "", ""],
      ["A1", "Căn bản", "Từ vựng & câu quen thuộc hàng ngày."],
      ["A2", "Sơ cấp", "Tình huống đơn giản, thì cơ bản (quá khứ, tương lai, so sánh)."],
      ["B1", "Trung cấp", "Hiện tại hoàn thành, điều kiện loại 1, bị động, giao tiếp tự tin."],
      ["B2", "Khá", "Điều kiện loại 2, quá khứ hoàn thành, collocations & thành ngữ."],
      ["C1", "Cao cấp", "Đảo ngữ, giả định thức, từ vựng học thuật & sắc thái tinh tế."],
      ["C2", "Thành thạo", "Diễn đạt như người bản xứ, thành ngữ & ngữ pháp phức tạp."],
      ["", "", ""],
      ["4. CÁCH IMPORT VÀO GAME", "", ""],
      ["Bước 1", "Điền câu hỏi", "Điền các dòng câu hỏi từ dòng 3 trở xuống ở sheet 'CauHoi' (có thể xóa/sửa 7 dòng mẫu)."],
      ["Bước 2", "Lưu file", "Nhấn Ctrl+S giữ nguyên định dạng file .xls (XML Spreadsheet 2003)."],
      ["Bước 3", "Nạp vào game", "Mở WordRace 2D -> 🛠️ Studio -> Tab 'Import / Chia sẻ' -> Chọn file .xls -> Lưu & Dùng bộ này."]
    ];

    const huongDanRows = guideRows.map((r, i) => {
      if (i === 0) return `<Row ss:Height="28"><Cell ss:MergeAcross="2" ss:StyleID="sTitle"><Data ss:Type="String">${xmlEsc(r[0])}</Data></Cell></Row>`;
      if (r[0].match(/^[1-4]\./)) return `<Row ss:Height="22"><Cell ss:MergeAcross="2" ss:StyleID="sSection"><Data ss:Type="String">${xmlEsc(r[0])}</Data></Cell></Row>`;
      if (i === 3 || i === 14) return `<Row ss:Height="20">${r.map((v) => xlsCell(v, "sHeader")).join("")}</Row>`;
      return `<Row ss:Height="19">${r.map((v, ci) => xlsCell(v, ci === 0 && v ? "sBoldCell" : "sCell")).join("")}</Row>`;
    });

    return `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
  xmlns:o="urn:schemas-microsoft-com:office:office"
  xmlns:x="urn:schemas-microsoft-com:office:excel"
  xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
  <Styles>
    <Style ss:ID="Default" ss:Name="Normal"><Font ss:FontName="Arial" ss:Size="10"/></Style>
    <Style ss:ID="sHeader">
      <Font ss:FontName="Arial" ss:Size="10" ss:Bold="1" ss:Color="#FFFFFF"/>
      <Interior ss:Color="#1D4ED8" ss:Pattern="Solid"/>
      <Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/>
      <Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#1E3A8A"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#3B82F6"/></Borders>
    </Style>
    <Style ss:ID="sSub">
      <Font ss:FontName="Arial" ss:Size="8" ss:Italic="1" ss:Color="#1E40AF"/>
      <Interior ss:Color="#DBEAFE" ss:Pattern="Solid"/>
      <Alignment ss:Horizontal="Center" ss:Vertical="Center"/>
    </Style>
    <Style ss:ID="sCell">
      <Font ss:FontName="Arial" ss:Size="10"/>
      <Alignment ss:Vertical="Center" ss:WrapText="1"/>
      <Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2E8F0"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2E8F0"/></Borders>
    </Style>
    <Style ss:ID="sAlt">
      <Font ss:FontName="Arial" ss:Size="10"/>
      <Interior ss:Color="#F8FAFC" ss:Pattern="Solid"/>
      <Alignment ss:Vertical="Center" ss:WrapText="1"/>
      <Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2E8F0"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E2E8F0"/></Borders>
    </Style>
    <Style ss:ID="sBoldCell">
      <Font ss:FontName="Arial" ss:Size="10" ss:Bold="1" ss:Color="#0F172A"/>
      <Interior ss:Color="#F1F5F9" ss:Pattern="Solid"/>
      <Alignment ss:Vertical="Center" ss:WrapText="1"/>
      <Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#CBD5E1"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#CBD5E1"/></Borders>
    </Style>
    <Style ss:ID="sTitle">
      <Font ss:FontName="Arial" ss:Size="13" ss:Bold="1" ss:Color="#FFFFFF"/>
      <Interior ss:Color="#0F172A" ss:Pattern="Solid"/>
      <Alignment ss:Horizontal="Center" ss:Vertical="Center"/>
    </Style>
    <Style ss:ID="sSection">
      <Font ss:FontName="Arial" ss:Size="10" ss:Bold="1" ss:Color="#1E3A8A"/>
      <Interior ss:Color="#DBEAFE" ss:Pattern="Solid"/>
      <Alignment ss:Vertical="Center"/>
    </Style>
  </Styles>
  <Worksheet ss:Name="CauHoi">
    <Table ss:DefaultRowHeight="20">
      <Column ss:Width="92"/>
      <Column ss:Width="64"/>
      <Column ss:Width="128"/>
      <Column ss:Width="250"/>
      <Column ss:Width="112"/>
      <Column ss:Width="112"/>
      <Column ss:Width="112"/>
      <Column ss:Width="118"/>
      <Column ss:Width="230"/>
      <Column ss:Width="200"/>
      ${cauHoiRows.join("\n      ")}
    </Table>
    <WorksheetOptions xmlns="urn:schemas-microsoft-com:office:excel">
      <FreezePanes/>
      <FrozenNoSplit/>
      <SplitHorizontal>2</SplitHorizontal>
      <TopRowBottomPane>2</TopRowBottomPane>
      <ActivePane>2</ActivePane>
    </WorksheetOptions>
    <DataValidation xmlns="urn:schemas-microsoft-com:office:excel">
      <Range>R3C1:R200C1</Range>
      <Type>List</Type>
      <CellRangeList/>
      <Value>"fill,synonym,translate,error,spelling,collocation,dialogue"</Value>
      <InputTitle>Chọn dạng bài (type)</InputTitle>
      <InputMessage>Chọn 1 trong 7 dạng bài cố định từ danh sách thả xuống.</InputMessage>
      <ErrorTitle>Giá trị không hợp lệ</ErrorTitle>
      <ErrorMessage>Vui lòng chọn đúng 1 mã trong drop-down list!</ErrorMessage>
    </DataValidation>
    <DataValidation xmlns="urn:schemas-microsoft-com:office:excel">
      <Range>R3C2:R200C2</Range>
      <Type>List</Type>
      <CellRangeList/>
      <Value>"A1,A2,B1,B2,C1,C2"</Value>
      <InputTitle>Chọn trình độ CEFR</InputTitle>
      <InputMessage>Chọn A1, A2, B1, B2, C1 hoặc C2.</InputMessage>
      <ErrorTitle>Giá trị không hợp lệ</ErrorTitle>
      <ErrorMessage>Vui lòng chọn A1, A2, B1, B2, C1 hoặc C2!</ErrorMessage>
    </DataValidation>
    <DataValidation xmlns="urn:schemas-microsoft-com:office:excel">
      <Range>R3C8:R200C8</Range>
      <Type>List</Type>
      <Value>RC[-3]:RC[-1]</Value>
      <InputTitle>Chọn đáp án đúng</InputTitle>
      <InputMessage>Chọn 1 trong 3 đáp án từ cột choice1, choice2, choice3 cùng dòng.</InputMessage>
      <ErrorTitle>Đáp án chưa khớp</ErrorTitle>
      <ErrorMessage>Đáp án đúng phải trùng khớp với 1 trong 3 lựa chọn (E, F, G)!</ErrorMessage>
    </DataValidation>
  </Worksheet>
  <Worksheet ss:Name="HuongDan">
    <Table ss:DefaultRowHeight="19">
      <Column ss:Width="155"/>
      <Column ss:Width="150"/>
      <Column ss:Width="440"/>
      ${huongDanRows.join("\n      ")}
    </Table>
  </Worksheet>
</Workbook>`;
  }

  function parseSpreadsheetMlXml(xmlText) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(xmlText, "application/xml");
    if (doc.querySelector("parsererror")) {
      return { valid: [], errors: ["File XML/Excel (.xls) không đúng định dạng SpreadsheetML."] };
    }
    const sheets = Array.from(doc.getElementsByTagName("Worksheet"));
    let targetSheet = sheets.find((ws) => (ws.getAttribute("ss:Name") || ws.getAttribute("Name") || "").toLowerCase() === "cauhoi") || sheets[0];
    if (!targetSheet) return { valid: [], errors: ["Không tìm thấy sheet câu hỏi trong file Excel."] };

    const rows = Array.from(targetSheet.getElementsByTagName("Row"));
    const objs = [];
    rows.forEach((row) => {
      const cells = [];
      let colIdx = 0;
      Array.from(row.getElementsByTagName("Cell")).forEach((cell) => {
        const explicitIdx = cell.getAttribute("ss:Index");
        if (explicitIdx) colIdx = Math.max(0, Number(explicitIdx) - 1);
        const dataEl = cell.getElementsByTagName("Data")[0];
        cells[colIdx] = dataEl ? (dataEl.textContent || "").trim() : "";
        colIdx += 1;
      });
      // Bỏ qua dòng trống, dòng tiêu đề và dòng phụ ghi chú (Dropdown)
      const first = (cells[0] || "").toLowerCase();
      if (!cells.some((c) => c)) return;
      if (first === "type" || first === "(dropdown)" || first === "sentence") return;
      objs.push({
        type: cells[0] || "fill",
        level: cells[1] || "A1",
        topic: cells[2] || "",
        sentence: cells[3] || "",
        choices: [cells[4] || "", cells[5] || "", cells[6] || ""],
        answer: cells[7] || "",
        explanation: cells[8] || "",
        translation: cells[9] || ""
      });
    });
    return validateQuestionList(objs);
  }

  function parseQuestionsText(text) {
    const trimmed = text.trim();
    if (!trimmed) return { valid: [], errors: ["Vui lòng nhập hoặc chọn file câu hỏi."] };
    if (trimmed.startsWith("<?xml") || trimmed.includes("<Workbook")) {
      return parseSpreadsheetMlXml(trimmed);
    }
    if (trimmed.startsWith("[")) {
      try {
        const parsed = JSON.parse(trimmed);
        return Array.isArray(parsed) ? validateQuestionList(parsed) : { valid: [], errors: ["JSON phải là mảng [...]."] };
      } catch (err) { return { valid: [], errors: [`Lỗi JSON: ${err.message}`] }; }
    }
    const lines = trimmed.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const objs = [];
    lines.forEach((line, idx) => {
      const cols = line.includes("\t") ? line.split("\t").map((s) => s.trim()) : parseCsvLine(line);
      if (idx === 0 && (cols[0].toLowerCase() === "sentence" || cols[0].toLowerCase() === "type")) return;
      if (cols.length < 5) { objs.push({ sentence: "", choices: [], answer: "" }); return; }
      if (TYPE_LABELS[cols[0]]) {
        objs.push({ type: cols[0], level: cols[1] || "A1", topic: cols[2] || "", sentence: cols[3], choices: [cols[4], cols[5], cols[6]], answer: cols[7], explanation: cols[8] || "", translation: cols[9] || "" });
      } else {
        objs.push({ sentence: cols[0], choices: [cols[1], cols[2], cols[3]], answer: cols[4], level: cols[5] || "Custom", topic: cols[6] || "Tự nhập", explanation: cols[7] || "", translation: cols[8] || "", type: cols[9] || "" });
      }
    });
    return validateQuestionList(objs);
  }

  // ===== Gameplay Helpers =====
  function getCurrentBiome() {
    const idx = ["classic", "daily", "listening", "2p"].includes(state.gameMode) ? state.currentIndex : state.answeredCount;
    const total = ["classic", "daily", "listening", "2p"].includes(state.gameMode) ? Math.max(1, state.deck.length || 1) : 20;
    const ratio = (idx % total) / total;
    return ratio >= 0.75 ? BIOMES[3] : ratio >= 0.5 ? BIOMES[2] : ratio >= 0.25 ? BIOMES[1] : BIOMES[0];
  }
  function buildShortHint(q) {
    if (!q || !q.answer) return "";
    const ans = q.answer.trim();
    const t = normalizeQType(q);
    if (t === "error") return `💡 Gợi ý: Chú ý thì / mạo từ / giới từ quanh "${ans[0]}..."`;
    if (t === "dialogue") return `💡 Gợi ý: Chọn câu phản hồi tự nhiên phù hợp ngữ cảnh câu hỏi.`;
    if (t === "spelling") return `💡 Gợi ý: Nghe phát âm và nhớ quy tắc ghép chữ (${ans.length} ký tự).`;
    return `💡 Gợi ý: "${ans[0] ? ans[0].toUpperCase() : ""}..." (${ans.length} ký tự) • ${q.topic}`;
  }

  function drawBoostBrakeFx(rearY, pipeHalfX, scale = 1) {
    if (state.gameMode === "2p" || !["playing", "feedback"].includes(state.mode)) return;
    const eff = state.speedInput !== 0 ? state.speedInput : (state.swipePulseTimer > 0 ? state.swipePulseDir : 0);
    const now = performance.now();
    if (eff > 0) {
      // Hiệu ứng lửa phụt đuôi xe khi tăng tốc (Nitro Boost)
      [-pipeHalfX, pipeHalfX].forEach((px, idx) => {
        const flicker = 0.85 + Math.sin(now * 0.045 + idx * 2.1) * 0.25;
        const lenOuter = (26 + Math.random() * 6) * flicker * scale;
        const lenInner = (15 + Math.random() * 4) * flicker * scale;
        const wOuter = 8.5 * scale;
        const wInner = 4.5 * scale;
        ctx.save();
        ctx.globalAlpha = 0.92;
        ctx.fillStyle = "#f97316";
        ctx.beginPath();
        ctx.moveTo(px - wOuter, rearY);
        ctx.lineTo(px + wOuter, rearY);
        ctx.lineTo(px, rearY + lenOuter);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#facc15";
        ctx.beginPath();
        ctx.moveTo(px - wOuter * 0.65, rearY);
        ctx.lineTo(px + wOuter * 0.65, rearY);
        ctx.lineTo(px, rearY + lenOuter * 0.72);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#fef9c3";
        ctx.beginPath();
        ctx.moveTo(px - wInner, rearY);
        ctx.lineTo(px + wInner, rearY);
        ctx.lineTo(px, rearY + lenInner);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      });
    } else if (eff < 0 || state.oilSlowTimer > 0) {
      // Hiệu ứng đèn phanh đỏ rực & vầng sáng khi giảm tốc
      [-pipeHalfX, pipeHalfX].forEach((px) => {
        const g = ctx.createRadialGradient(px, rearY - 2 * scale, 1, px, rearY - 2 * scale, 22 * scale);
        g.addColorStop(0, "rgba(239, 68, 68, 0.95)");
        g.addColorStop(0.45, "rgba(220, 38, 38, 0.45)");
        g.addColorStop(1, "rgba(220, 38, 38, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, rearY - 2 * scale, 22 * scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ff1e42";
        roundRect(px - 7 * scale, rearY - 5 * scale, 14 * scale, 5.5 * scale, 2.5 * scale);
        ctx.fill();
      });
    }
  }

  function updateHud() {
    const appShell = document.querySelector(".app-shell");
    if (appShell) appShell.classList.toggle("is-playing-focus", ["playing", "countdown", "feedback"].includes(state.mode));
    if (state.gameMode === "2p") {
      scoreVal.textContent = `P1:${state.p1.score} | P2:${state.p2.score}`;
      streakVal.textContent = "VS";
      livesBox.classList.remove("hidden");
      livesBox.textContent = `P1:${"❤️".repeat(Math.max(0, state.p1.lives))} P2:${"❤️".repeat(Math.max(0, state.p2.lives))}`;
      shieldPill.classList.add("hidden");
    } else if (state.mode === "menu") {
      scoreVal.textContent = "0";
      streakVal.textContent = "x1";
      progressVal.textContent = "Menu";
      timerBadge.classList.add("hidden");
      if (examModeBadge) examModeBadge.classList.add("hidden");
      if (bookmarkQBtn) bookmarkQBtn.classList.add("hidden");
      livesBox.classList.remove("hidden");
      livesBox.textContent = "❤️".repeat(MAX_LIVES);
      shieldPill.classList.add("hidden");
    } else if (state.gameMode === "placement" || state.isLevelTest) {
      scoreVal.textContent = state.score;
      streakVal.textContent = `x${getMultiplier()}`;
      livesBox.classList.add("hidden");
      shieldPill.classList.add("hidden");
    } else {
      const maxH = state.gameMode === "hardcore" ? 1 : MAX_LIVES;
      const clampedLives = Math.min(maxH, Math.max(0, state.lives));
      scoreVal.textContent = state.score;
      streakVal.textContent = `x${getMultiplier()}`;
      livesBox.classList.remove("hidden");
      livesBox.textContent = state.gameMode === "hardcore"
        ? (clampedLives > 0 ? "🔥1" : "💀0")
        : ("❤️".repeat(clampedLives) + "🤍".repeat(Math.max(0, MAX_LIVES - clampedLives)));
      shieldPill.classList.toggle("hidden", !state.hasShield);
    }

    if (state.mode === "menu") {
      progressVal.textContent = "Sẵn sàng";
      timerBadge.classList.add("hidden");
    } else if (["classic", "daily", "listening", "exam", "placement", "2p"].includes(state.gameMode)) {
      const total = state.gameMode === "placement" ? (state.deck.length || 60) : (state.deck.length || Number(countSelect.value) || 10);
      progressVal.textContent = `${Math.min(state.currentIndex + (state.currentQ ? 1 : 0), total)} / ${total}`;
      timerBadge.classList.add("hidden");
    } else if (state.gameMode === "endless" || state.gameMode === "hardcore") {
      progressVal.textContent = `Câu ${state.answeredCount + 1}`;
      timerBadge.classList.add("hidden");
    } else {
      progressVal.textContent = `Câu ${state.answeredCount + 1}`;
      timerBadge.classList.remove("hidden");
      timerBadge.textContent = `${Math.ceil(Math.max(0, state.timeLeft))}s`;
    }

    const isStrictExam = state.gameMode === "exam" || state.gameMode === "placement" || state.isLevelTest;
    if (examModeBadge) {
      examModeBadge.classList.toggle("hidden", !isStrictExam || state.mode === "menu");
      examModeBadge.textContent = state.gameMode === "placement"
        ? "SÁT HẠCH (60 CÂU)"
        : state.isLevelTest
          ? `THI CẤP ${RACE_STAGES[state.campaignStageIdx].level}: ${state.correctCount}/${state.answeredCount} (cần 23/30)`
          : "KHÔNG TRỢ GIÚP";
    }
    if (btnSlow) btnSlow.disabled = isStrictExam || state.speedInput !== 0;
    if (btnFast) btnFast.disabled = isStrictExam || state.speedInput !== 0;

    btnLeft.disabled = state.gameMode !== "2p" && state.targetLane <= 0;
    btnRight.disabled = state.gameMode !== "2p" && state.targetLane >= 2;

    const eff = state.speedInput !== 0 ? state.speedInput : (state.swipePulseTimer > 0 ? state.swipePulseDir : 0);
    btnFast.classList.toggle("active", eff > 0);
    btnSlow.classList.toggle("active", eff < 0);
    const mult = state.oilSlowTimer > 0 ? 0.6 : eff > 0 ? 1.9 : eff < 0 ? 0.55 : 1.0;
    speedBadge.textContent = `${mult.toFixed(1)}x`;
    speedBadge.className = "speed-badge" + (eff > 0 ? " fast" : eff < 0 || state.oilSlowTimer > 0 ? " slow" : "");

    if (readingReadyBtn) readingReadyBtn.classList.toggle("hidden", !(state.mode === "playing" && state.readingPauseTimer > 0));
    if (questionBanner) questionBanner.classList.toggle("reading-paused", state.mode === "playing" && state.readingPauseTimer > 0);
    if (state.mode === "playing" && state.gameMode !== "2p" && state.gameMode !== "exam" && state.gameMode !== "placement" && (eff < 0 || state.hintRevealed) && state.currentQ) {
      qHint.textContent = state.hintRevealed
        ? `💡 Chữ cái đầu: "${String(state.currentQ.answer || "").slice(0, 2)}..."`
        : buildShortHint(state.currentQ);
      qHint.classList.remove("hidden");
    } else qHint.classList.add("hidden");
  }

  function renderQuestionBanner(status = "normal", pickedWord = "") {
    if (!state.currentQ) return;
    const t = normalizeQType(state.currentQ);
    qTypeBadge.textContent = TYPE_LABELS[t] || "Câu hỏi";
    qLevel.textContent = state.currentQ.level;
    qTopic.textContent = state.gameMode === "listening" ? "🎧 Nghe chọn đáp án" : state.currentQ.topic;
    replayTtsBtn.classList.toggle("hidden", state.gameMode !== "listening" && !state.ttsOn);
    if (ttsSpeedCycleBtn) {
      ttsSpeedCycleBtn.classList.toggle("hidden", state.gameMode !== "listening");
      ttsSpeedCycleBtn.textContent = `${Number(state.ttsRate).toFixed(2).replace(/\.00$/, ".0")}×`;
    }
    if (hintBtn) {
      hintBtn.classList.toggle("hidden", state.mode === "menu" || ["exam", "placement", "2p"].includes(state.gameMode) || status !== "normal");
    }
    if (bookmarkQBtn) {
      bookmarkQBtn.classList.toggle("hidden", state.mode === "menu" || !state.currentQ);
      const saved = state.currentQ && state.bookmarks.includes(state.currentQ.sentence);
      bookmarkQBtn.textContent = saved ? "⭐ Đã lưu" : "☆ Lưu";
    }

    qSentence.classList.toggle("reading-mode", t === "reading");
    if (state.gameMode === "listening" && status === "normal") {
      if (t === "dialogue") qSentence.innerHTML = `🎧 <em>Nghe câu nói và chọn lời đáp phù hợp!</em>`;
      else if (t === "collocation") qSentence.innerHTML = `🎧 <em>Nghe cụm từ và chọn từ ghép đúng!</em>`;
      else if (t === "synonym") qSentence.innerHTML = `🎧 <em>Nghe từ và chọn từ đồng/trái nghĩa phù hợp!</em>`;
      else if (t === "translate") {
        const isDictation = /từ tiếng anh|cụm tiếng anh/i.test(state.currentQ.sentence || "");
        qSentence.innerHTML = isDictation
          ? `🎧 <em>Nghe phát âm và chọn đúng TỪ tiếng Anh!</em>`
          : `🎧 <em>Nghe từ tiếng Anh và chọn NGHĨA đúng!</em>`;
      }
      else qSentence.innerHTML = `🎧 <em>Nghe câu và chọn từ còn thiếu vào chỗ trống!</em>`;
    } else if (t === "fill" && state.currentQ.sentence.includes("___")) {
      const parts = state.currentQ.sentence.split("___");
      let slot = `<span class="blank-slot">___</span>`;
      if (status === "correct") slot = `<span class="blank-slot correct">${escapeHtml(state.currentQ.answer)}</span>`;
      else if (status === "wrong") slot = `<span class="blank-slot wrong">${escapeHtml(state.currentQ.answer)}</span>`;
      qSentence.innerHTML = escapeHtml(parts[0] || "") + slot + escapeHtml(parts[1] || "");
    } else if (t === "error" && status !== "normal") {
      qSentence.innerHTML = highlightErrorInSentence(state.currentQ.sentence, state.currentQ.answer);
    } else {
      qSentence.textContent = state.currentQ.sentence;
    }

    // Hiệu ứng chuyển câu mượt (fade + trượt nhẹ) khi hiện câu mới
    if (status === "normal") {
      qSentence.classList.add("switching");
      requestAnimationFrame(() => {
        requestAnimationFrame(() => qSentence.classList.remove("switching"));
      });
    }

    if (status === "normal") {
      qFeedback.className = "question-feedback hidden"; qTranslation.className = "question-translation hidden";
    } else {
      if (status === "correct") {
        qFeedback.className = "question-feedback ok";
        qFeedback.textContent = state.gameMode === "2p" ? `Đáp án đúng: "${state.currentQ.answer}"` : `Chính xác! (${state.currentQ.explanation})`;
      } else {
        qFeedback.className = "question-feedback err";
        qFeedback.textContent = `Chọn "${pickedWord}" — Đúng: "${state.currentQ.answer}".`;
      }
      if (state.currentQ.translation) { qTranslation.textContent = `🇻🇳 ${state.currentQ.translation}`; qTranslation.classList.remove("hidden"); }
      else qTranslation.classList.add("hidden");
    }
  }

  function buildDeck() {
    if (state.gameMode === "daily") {
      // Thử thách ngày bám sát level hiện tại (+ tối đa 1 bậc để thử sức nhẹ, KHÔNG nhảy vọt lên B1/C1/C2 khi đang ở A1!)
      const bank = Array.isArray(window.QUESTIONS_DATA) && window.QUESTIONS_DATA.length ? window.QUESTIONS_DATA : getActiveQuestionBank();
      const seed = todayStr().split("-").reduce((acc, n) => acc * 100 + Number(n), 0);
      const rng = seededRandom(seed);
      const curIdx = Math.max(0, Math.min(CEFR_LEVELS.length - 1, getPassedTestLevelIdx() + 1));
      const curLvl = CEFR_LEVELS[curIdx];
      const nextLvl = CEFR_LEVELS[Math.min(CEFR_LEVELS.length - 1, curIdx + 1)];
      const curPool = shuffle(bank.filter((q) => q.level === curLvl), rng);
      if (nextLvl === curLvl) return curPool.slice(0, Math.min(10, curPool.length));
      const nextPool = shuffle(bank.filter((q) => q.level === nextLvl), rng);
      return shuffle(curPool.slice(0, 7).concat(nextPool.slice(0, 3)), rng);
    }
    let pool = getFilteredPool();
    if (pool.length === 0) pool = getActiveQuestionBank();
    // Chế độ Listening dùng các dạng nghe thực tế (fill, dialogue, collocation, translate/dictation — KHÔNG dùng spelling ga__en!)
    if (state.gameMode === "listening") {
      const listenFriendly = pool.filter((q) => ["fill", "dialogue", "collocation", "translate"].includes(normalizeQType(q)));
      if (listenFriendly.length >= 3) pool = listenFriendly;
    }
    const weak = [], reg = [];
    pool.forEach((q) => ((state.weakMap[q.sentence] || 0) > 0 ? weak : reg).push(q));
    const ordered = shuffle(weak).concat(shuffle(reg));
    if (["classic", "listening", "exam", "2p"].includes(state.gameMode)) return ordered.slice(0, Math.min(Number(countSelect.value) || 10, ordered.length));
    return ordered;
  }

  function maybeSpawnObjects(qIdx) {
    state.powerup = null; state.hazard = null;
    if (qIdx === 0 || state.gameMode === "2p" || state.gameMode === "exam" || state.gameMode === "placement" || state.isLevelTest) return;
    const isReadingNext = state.deck[qIdx] && normalizeQType(state.deck[qIdx]) === "reading";
    if (isReadingNext) return;

    // Vị trí Y linh hoạt (tránh đè lên cổng đáp án và không xuất hiện cố định 1 chỗ)
    const randY = (min, max) => Math.round(min + Math.random() * (max - min));
    let pLane = -1;
    let pY = 0;

    if (Math.random() <= 0.6) {
      const pool = ["star", "star", "shield"];
      if (state.lives < MAX_LIVES) pool.push("heart", "heart");
      // Ưu tiên làn khác làn hiện tại của xe để tạo thử thách đánh lái ăn thưởng
      const altLanes = [0, 1, 2].filter((l) => l !== state.targetLane);
      pLane = Math.random() < 0.7 && altLanes.length
        ? altLanes[Math.floor(Math.random() * altLanes.length)]
        : Math.floor(Math.random() * 3);
      pY = randY(65, 165);
      state.powerup = { type: pool[Math.floor(Math.random() * pool.length)], lane: pLane, y: pY, taken: false };
    }

    if (Math.random() <= 0.48) {
      // Đảm bảo chướng ngại vật KHÔNG chung làn với vật phẩm thưởng và luôn chừa ít nhất 2 làn thoáng
      const avail = [0, 1, 2].filter((l) => l !== pLane);
      const hLane = avail[Math.floor(Math.random() * avail.length)];
      let hY = randY(25, 145);
      if (pLane >= 0 && Math.abs(hY - pY) < 48) {
        hY = pY > 100 ? Math.max(20, pY - 68) : Math.min(175, pY + 68);
      }
      state.hazard = { type: Math.random() < 0.55 ? "barrier" : "oil", lane: hLane, y: hY, hit: false };
    }
  }

  function startCampaignStage(stageIdx, missionIdx = 0) {
    const tKey = state.campaignTheme || "ALL";
    const prog = getThemeProgressObj(tKey);
    const maxUnlocked = Math.max(0, Math.min(RACE_STAGES.length - 1, Number(prog.maxUnlockedStage) || 0));
    const si = Math.max(0, Math.min(maxUnlocked, stageIdx));
    const mi = isMissionUnlocked(si, missionIdx, tKey) ? missionIdx : 0;
    state.campaignStageIdx = si;
    state.campaignMissionIdx = mi;
    const st = RACE_STAGES[si];
    const m = LEVEL_MISSIONS[mi];
    // Chiến dịch Đua chuẩn CEFR luôn lấy từ ngân hàng chuẩn mặc định để đảm bảo 100% đúng level & đúng dạng bài
    const bank = Array.isArray(window.QUESTIONS_DATA) && window.QUESTIONS_DATA.length ? window.QUESTIONS_DATA : getActiveQuestionBank();
    const allowAll = m.types[0] === "ALL";
    const exactLevelAndType = bank.filter((q) => q.level === st.level && (allowAll || m.types.includes(normalizeQType(q))));
    const themeFiltered = tKey === "ALL" ? exactLevelAndType : exactLevelAndType.filter((q) => q.theme === tKey);
    // Ở chuyên đề mở rộng: ưu tiên giữ ĐÚNG chủ đề + ĐÚNG level (nếu thiếu dạng thì bù cùng chủ đề + cùng level trước!)
    let pool = themeFiltered.slice();
    const qCount = m.isLevelTest ? 30 : st.count;
    if (tKey !== "ALL" && pool.length < qCount) {
      const sameThemeLevel = bank.filter((q) => q.theme === tKey && q.level === st.level);
      const seenSet = new Set(pool.map((q) => q.sentence));
      pool = pool.concat(shuffle(sameThemeLevel.filter((q) => !seenSet.has(q.sentence))).slice(0, qCount - pool.length));
    }
    if (pool.length < qCount) {
      const seenSet = new Set(pool.map((q) => q.sentence));
      const extras = shuffle(exactLevelAndType.filter((q) => !seenSet.has(q.sentence)));
      pool = pool.concat(extras.slice(0, qCount - pool.length));
    }
    if (!pool.length) pool = bank.filter((q) => q.level === st.level);
    if (!state.stats.recentMissionSentences || typeof state.stats.recentMissionSentences !== "object") {
      state.stats.recentMissionSentences = {};
    }
    const mKey = `${st.level}-${mi}`;
    const recentArr = Array.isArray(state.stats.recentMissionSentences[mKey]) ? state.stats.recentMissionSentences[mKey] : [];
    const recentSet = new Set(recentArr);
    let deck;
    let nextRecent;
    if (m.isLevelTest) {
      // Bài 5: TEST tổng hợp 30 câu cân bằng đủ 8 dạng của level hiện tại
      const lvlPool = bank.filter((q) => q.level === st.level);
      const allPool = lvlPool.length >= 30 ? lvlPool : bank;
      const byType = {};
      Object.keys(TYPE_LABELS).forEach((t) => {
        byType[t] = shuffle(allPool.filter((q) => normalizeQType(q) === t));
      });
      // Đưa câu chưa gặp gần đây lên trước trong từng dạng
      Object.keys(byType).forEach((t) => {
        const u = byType[t].filter((q) => !recentSet.has(q.sentence));
        const s = byType[t].filter((q) => recentSet.has(q.sentence));
        byType[t] = shuffle(u).concat(shuffle(s));
      });
      const picked = [];
      const pickedSet = new Set();
      let round = 0;
      while (picked.length < Math.min(30, allPool.length) && round < 10) {
        for (const t of Object.keys(TYPE_LABELS)) {
          if (picked.length >= 30) break;
          const q = byType[t][round];
          if (q && !pickedSet.has(q.sentence)) {
            picked.push(q);
            pickedSet.add(q.sentence);
          }
        }
        round++;
      }
      deck = shuffle(picked);
      nextRecent = deck.map((q) => q.sentence);
    } else {
      const unseen = pool.filter((q) => !recentSet.has(q.sentence));
      const seen = pool.filter((q) => recentSet.has(q.sentence));
      if (unseen.length >= qCount) {
        deck = shuffle(unseen).slice(0, qCount);
        nextRecent = recentArr.concat(deck.map((q) => q.sentence));
      } else {
        deck = shuffle(unseen).concat(shuffle(seen)).slice(0, Math.min(qCount, pool.length));
        nextRecent = deck.map((q) => q.sentence);
      }
    }
    state.stats.recentMissionSentences[mKey] = nextRecent.slice(-Math.max(qCount, pool.length - qCount));
    persistActiveProfile();
    startGame(deck, { mode: m.isListeningMission ? "listening" : "classic", isCampaign: true, isLevelTest: !!m.isLevelTest });
  }

  function buildPlacementDeck() {
    // Bài Đánh giá tổng hợp 60 câu: 10 câu mỗi trình độ A1 -> C2, phủ đủ cả 8 dạng bài
    const bank = Array.isArray(window.QUESTIONS_DATA) && window.QUESTIONS_DATA.length ? window.QUESTIONS_DATA : getActiveQuestionBank();
    const allTypes = Object.keys(TYPE_LABELS);
    const deck = [];
    CEFR_LEVELS.forEach((lvl) => {
      const pool = shuffle(bank.filter((q) => q.level === lvl));
      const picked = [];
      const usedSet = new Set();
      // Vòng 1: lấy đủ 1 câu cho mỗi dạng trong 8 dạng
      for (const qt of shuffle(allTypes)) {
        const match = pool.find((q) => normalizeQType(q) === qt && !usedSet.has(q.sentence));
        if (match && picked.length < 10) {
          picked.push(match);
          usedSet.add(match.sentence);
        }
      }
      // Vòng 2: bù thêm 2 câu đa dạng còn lại để đủ 10 câu / level
      for (const q of pool) {
        if (picked.length >= 10) break;
        if (!usedSet.has(q.sentence)) {
          picked.push(q);
          usedSet.add(q.sentence);
        }
      }
      deck.push(...picked);
    });
    return deck;
  }

  function startGame(customDeck = null, opts = {}) {
    ensureAudio(); savePrefs();
    const preset = SPEED_PRESETS[opts.speedKey || speedSelect.value] || SPEED_PRESETS.normal;
    state.isCampaignRace = !!opts.isCampaign;
    state.isLevelTest = !!opts.isLevelTest;
    state.isRetryMode = !opts.isCampaign && Array.isArray(customDeck) && customDeck.length > 0;
    state.gameMode = opts.mode || (state.isRetryMode ? "classic" : gameModeSelect.value);
    if (state.gameMode === "placement") {
      state.deck = buildPlacementDeck();
    } else {
      state.deck = (Array.isArray(customDeck) && customDeck.length > 0) ? shuffle(customDeck) : buildDeck();
    }

    state.currentIndex = 0; state.answeredCount = 0; state.score = 0; state.lives = (state.gameMode === "placement" || state.isLevelTest) ? 99 : state.gameMode === "hardcore" ? 1 : MAX_LIVES;
    state.hasShield = false; state.doubleCoinActive = false; state.speedBonusCount = 0; state.powerupsCollected = 0; state.shieldSaveCount = 0; state.newlyUnlockedBadges = [];
    // Tự động kích hoạt vật phẩm tiêu hao đã mua khi bắt đầu ván thường/đua
    const isStrictStart = state.gameMode === "2p" || state.gameMode === "exam" || state.gameMode === "placement" || state.isLevelTest;
    if (!isStrictStart && state.stats.inventory) {
      if (getItemQty("startShield") > 0) {
        state.stats.inventory.startShield -= 1;
        state.hasShield = true;
        persistActiveProfile();
      }
      if (getItemQty("doubleCoin") > 0) {
        state.stats.inventory.doubleCoin -= 1;
        state.doubleCoinActive = true;
        persistActiveProfile();
      }
    }
    state.adaptiveRightStreak = 0; state.adaptiveWrongStreak = 0; state.usedSentenceSet = new Set();
    state.placementLevelResults = { A1: { c: 0, t: 0 }, A2: { c: 0, t: 0 }, B1: { c: 0, t: 0 }, B2: { c: 0, t: 0 }, C1: { c: 0, t: 0 }, C2: { c: 0, t: 0 } };
    state.placementSkills = { grammar: { c: 0, t: 0 }, vocab: { c: 0, t: 0 }, comm: { c: 0, t: 0 } };
    state.streak = 0; state.bestStreak = 0; state.correctCount = 0;
    state.timeLeft = state.gameMode === "warmup" ? 120 : TIMED_SECONDS;
    state.finalLapTriggered = false; state.finishLineY = -40; state.oilSlowTimer = 0; state.scoreSavedThisRound = false;
    state.wrongHistory = []; state.wrongQuestions = [];
    state.speed = preset.base; state.speedStep = state.gameMode === "hardcore" ? preset.step + 6 : preset.step; state.maxSpeed = state.gameMode === "hardcore" ? preset.max + 44 : preset.max;
    state.speedInput = 0; state.speedMult = 1; state.roadSpeedCur = preset.base * 1.9; state.swipePulseTimer = 0; state.swipePulseDir = 0;
    state.targetLane = 1; state.carX = getLaneCenter(1); state.carAngle = 0;
    state.p1 = { lane: 1, x: getDualLaneCenter(0, 1), angle: 0, score: 0, lives: MAX_LIVES, correct: 0 };
    state.p2 = { lane: 1, x: getDualLaneCenter(1, 1), angle: 0, score: 0, lives: MAX_LIVES, correct: 0 };
    state.popups = []; state.particles = []; state.skidMarks = []; state.shakeTimer = 0; state.readingPauseTimer = 0;

    [menuOverlay, accountOverlay, garageOverlay, setup2pOverlay, studioOverlay, flashcardOverlay, bookmarksOverlay, settingsOverlay, weakOverlay, statsOverlay, boardOverlay, pauseOverlay, resultOverlay].forEach((el) => el && el.classList.add("hidden"));
    if (questionBanner) questionBanner.classList.remove("is-paused");
    pauseBtn.disabled = false; pauseBtn.textContent = "⏸";

    controls1p.classList.toggle("hidden", state.gameMode === "2p");
    controls2p.classList.toggle("hidden", state.gameMode !== "2p");

    loadQuestion(0);
    state.mode = "countdown"; state.countdownTimer = 1.6;
    syncBgmLoop(); updateHud();
  }

  function pickAdaptiveQuestion() {
    const maxCap = state.isCampaignRace ? (CEFR_LEVELS.length - 1) : getMaxUnlockedPracticeLevelIdx();
    const targetLvl = CEFR_LEVELS[Math.max(0, Math.min(maxCap, Number(state.stats.adaptiveLevel) || 0))];
    const basePool = getFilteredPool();
    const pool = basePool.length ? basePool : getActiveQuestionBank();
    let cand = pool.filter((q) => q.level === targetLvl && !state.usedSentenceSet.has(q.sentence));
    if (!cand.length) cand = pool.filter((q) => q.level === targetLvl);
    if (!cand.length) cand = pool.filter((q) => !state.usedSentenceSet.has(q.sentence));
    if (!cand.length) { state.usedSentenceSet.clear(); cand = pool; }
    return cand[Math.floor(Math.random() * cand.length)];
  }

  function pickPlacementQuestion() {
    const lvl = CEFR_LEVELS[Math.max(0, Math.min(5, state.placementCatLevel))];
    const pool = getActiveQuestionBank();
    let cand = pool.filter((q) => q.level === lvl && !state.usedSentenceSet.has(q.sentence));
    if (!cand.length) cand = pool.filter((q) => q.level === lvl);
    if (!cand.length) cand = pool;
    return cand[Math.floor(Math.random() * cand.length)];
  }

  function loadQuestion(idx) {
    state.currentIndex = idx;
    state.usedBrakeThisQ = false;
    resetSpeedInput();
    if (!state.isCampaignRace && !state.isRetryMode && levelSelect.value === "adaptive" && state.gameMode !== "daily" && state.gameMode !== "placement") {
      state.currentQ = pickAdaptiveQuestion();
    } else {
      state.currentQ = state.deck[idx % state.deck.length];
    }
    state.usedSentenceSet.add(state.currentQ.sentence);
    state.choices = shuffle(state.currentQ.choices);
    state.correctLane = state.choices.indexOf(state.currentQ.answer);
    state.gateY = -state.gateHeight - 16; state.gateAlpha = 1; state.gateScale = 0.98; state.gateResolved = false; state.chosenLane = -1;
    state.hintRevealed = false;
    state.readingPauseTimer = normalizeQType(state.currentQ) === "reading" ? 5.0 : 0;
    state.isBossGate = state.gameMode !== "2p" && state.gameMode !== "exam" && state.gameMode !== "placement" && !state.isRetryMode && state.answeredCount > 0 && (state.answeredCount + 1) % 5 === 0;
    if (state.isBossGate) spawnPopup("👑 CỔNG BOSS!", state.width / 2, state.height * 0.28, "#facc15");
    maybeSpawnObjects(state.answeredCount);
    if (["classic", "daily", "listening", "2p"].includes(state.gameMode) && !state.finalLapTriggered && state.deck.length >= 4 && state.deck.length - idx <= 2) {
      state.finalLapTriggered = true; syncBgmLoop(); spawnPopup("🏁 NƯỚC RÚT!", state.width / 2, state.height * 0.36, "#fde047");
    }
    renderQuestionBanner("normal"); updateHud();
    if (state.gameMode === "listening") speakEnglish(getQuestionSpeech(state.currentQ, true), true);
  }

  function moveLane(delta) {
    if (!["playing", "countdown"].includes(state.mode)) return;
    if (state.gameMode === "2p") { state.p2.lane = Math.max(0, Math.min(2, state.p2.lane + delta)); sfxSteer(); return; }
    const next = Math.max(0, Math.min(2, state.targetLane + delta));
    if (next !== state.targetLane) { state.targetLane = next; sfxSteer(); updateHud(); }
  }
  function setTargetLane(i) {
    if (i < 0 || i > 2 || !["playing", "countdown"].includes(state.mode)) return;
    if (state.targetLane !== i) { state.targetLane = i; sfxSteer(); updateHud(); }
  }
  const speedKeys = { up: false, down: false };
  const BRAKE_PENALTY = 3;
  function setSpeedLatch(dir) {
    if (!["playing", "countdown"].includes(state.mode) || ["exam", "placement"].includes(state.gameMode) || state.isLevelTest) return;
    // Đã chọn Tăng tốc hoặc Giảm tốc trong câu này thì khóa cố định đến khi chạm từ
    if (state.speedInput !== 0) return;
    if (dir > 0 && state.mode === "playing") sfxBoost();
    if (dir < 0) state.usedBrakeThisQ = true;
    state.speedInput = dir;
    state.swipePulseTimer = 0;
    state.swipePulseDir = 0;
    updateHud();
  }
  function syncSpeedInput() {
    updateHud();
  }
  function resetSpeedInput() { speedKeys.up = false; speedKeys.down = false; state.speedInput = 0; state.swipePulseTimer = 0; state.swipePulseDir = 0; }
  function spawnPopup(text, x, y, color) { state.popups.push({ text, x, y, color, life: 0.98, maxLife: 0.98 }); }
  function spawnBurst(x, y, color, count = 14) {
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + Math.random() * 0.4, s = 60 + Math.random() * 140;
      state.particles.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: 3 + Math.random() * 4, color, life: 0.55 + Math.random() * 0.25, maxLife: 0.8 });
    }
  }

  function recordTopicAndWeak(q, ok) {
    const t = q.topic || "Chung";
    if (!state.topicStats[t]) state.topicStats[t] = { correct: 0, total: 0 };
    state.topicStats[t].total += 1; if (ok) state.topicStats[t].correct += 1;

    const lvl = CEFR_LEVELS.includes(q.level) ? q.level : "A1";
    if (!state.cefrStats[lvl]) state.cefrStats[lvl] = { correct: 0, total: 0 };
    state.cefrStats[lvl].total += 1; if (ok) state.cefrStats[lvl].correct += 1;

    const qType = normalizeQType(q);
    if (!state.typeStats[qType]) state.typeStats[qType] = { correct: 0, total: 0 };
    state.typeStats[qType].total += 1; if (ok) state.typeStats[qType].correct += 1;

    if (!state.qStats) state.qStats = {};
    if (!state.qStats[q.sentence]) state.qStats[q.sentence] = { c: 0, t: 0 };
    state.qStats[q.sentence].t += 1; if (ok) state.qStats[q.sentence].c += 1;

    // Daily answered goal counter (chỉ tính ở chế độ có điểm tích lũy để thưởng nhất quán)
    const today = todayStr();
    if (state.stats.dailyAnsweredDate !== today) {
      state.stats.dailyAnsweredDate = today;
      state.stats.dailyAnswered = 0;
    }
    if (isPointEarningMode()) {
      state.stats.dailyAnswered += 1;
      const dGoal = Number(state.stats.dailyGoal) || 20;
      if (state.stats.dailyAnswered >= dGoal && state.stats.dailyGoalRewardedDate !== today) {
        state.stats.dailyGoalRewardedDate = today;
        addEarnedCoinsAndXp(50);
        spawnPopup("🎯 MỤC TIÊU NGÀY +50!", state.width / 2, state.carY - 112, "#4ade80");
        sfxUnlock();
      }
    }

    // Placement Exam tracking: 5 câu mỗi mức A1 -> C2 + 3 nhóm kỹ năng
    if (state.gameMode === "placement") {
      if (!state.placementLevelResults[lvl]) state.placementLevelResults[lvl] = { c: 0, t: 0 };
      state.placementLevelResults[lvl].t += 1;
      if (ok) state.placementLevelResults[lvl].c += 1;
      const bucket = ["fill", "error"].includes(qType) ? "grammar" : qType === "dialogue" ? "comm" : "vocab";
      state.placementSkills[bucket].t += 1;
      if (ok) state.placementSkills[bucket].c += 1;
    }

    // Cá nhân hóa độ khó (Adaptive Difficulty)
    if (!state.isRetryMode && levelSelect.value === "adaptive" && state.gameMode !== "daily") {
      let curIdx = Math.max(0, Math.min(CEFR_LEVELS.length - 1, Number(state.stats.adaptiveLevel) || 0));
      if (ok) {
        state.adaptiveRightStreak += 1; state.adaptiveWrongStreak = 0;
        if (state.adaptiveRightStreak >= 3 && curIdx < CEFR_LEVELS.length - 1) {
          curIdx += 1; state.stats.adaptiveLevel = curIdx; state.adaptiveRightStreak = 0;
          spawnPopup(`⬆️ Lên trình ${CEFR_LEVELS[curIdx]}!`, state.width / 2, state.carY - 88, "#38bdf8");
        }
      } else {
        state.adaptiveWrongStreak += 1; state.adaptiveRightStreak = 0;
        if (state.adaptiveWrongStreak >= 2 && curIdx > 0) {
          curIdx -= 1; state.stats.adaptiveLevel = curIdx; state.adaptiveWrongStreak = 0;
          spawnPopup(`⬇️ Điều chỉnh về ${CEFR_LEVELS[curIdx]}`, state.width / 2, state.carY - 88, "#fbbf24");
        }
      }
    }

    const cur = state.weakMap[q.sentence] || 0;
    const DAY_MS = 86400000;
    if (ok) {
      if (cur <= 1) delete state.weakMap[q.sentence]; else state.weakMap[q.sentence] = cur - 1;
      const sch = state.reviewSchedule[q.sentence];
      if (sch) {
        if (sch.intervalDays >= 7) delete state.reviewSchedule[q.sentence];
        else {
          const nextDays = sch.intervalDays >= 3 ? 7 : 3;
          state.reviewSchedule[q.sentence] = { intervalDays: nextDays, dueAt: Date.now() + nextDays * DAY_MS };
        }
      }
    } else {
      state.weakMap[q.sentence] = Math.min(5, cur + 2);
      state.reviewSchedule[q.sentence] = { intervalDays: 1, dueAt: Date.now() + DAY_MS };
    }
    persistActiveProfile();
  }

  function resolveGate() {
    state.gateResolved = true; state.answeredCount += 1;
    if (state.gameMode === "2p") {
      const p1Ok = state.p1.lane === state.correctLane, p2Ok = state.p2.lane === state.correctLane;
      if (p1Ok) { state.p1.score += 10; state.p1.correct = (state.p1.correct || 0) + 1; spawnPopup("P1 +10!", getDualLaneCenter(0, state.p1.lane), state.carY - 38, "#4ade80"); }
      else { state.p1.lives -= 1; spawnPopup("P1 💔", getDualLaneCenter(0, state.p1.lane), state.carY - 38, "#f87171"); }
      if (p2Ok) { state.p2.score += 10; state.p2.correct = (state.p2.correct || 0) + 1; spawnPopup("P2 +10!", getDualLaneCenter(1, state.p2.lane), state.carY - 38, "#4ade80"); }
      else { state.p2.lives -= 1; spawnPopup("P2 💔", getDualLaneCenter(1, state.p2.lane), state.carY - 38, "#f87171"); }
      state.score = Math.max(state.p1.score, state.p2.score);
      state.correctCount += (p1Ok || p2Ok) ? 1 : 0;
      (p1Ok || p2Ok ? sfxCorrect : sfxWrong)();
      speakEnglish(getQuestionSpeech(state.currentQ, false));
      renderQuestionBanner(p1Ok || p2Ok ? "correct" : "wrong", state.currentQ.answer);
      state.mode = "feedback"; state.feedbackTimer = FEEDBACK_DURATION; updateHud(); return;
    }

    state.chosenLane = state.targetLane;
    const picked = state.choices[state.chosenLane];
    const ok = state.chosenLane === state.correctLane;
    const cx = getLaneCenter(state.chosenLane);

    if (ok) {
      state.streak += 1; if (state.streak > state.bestStreak) state.bestStreak = state.streak;
      if (state.streak >= 10) unlockBadge("streak5");
      if (state.streak >= 20) unlockBadge("streak20");
      const mult = getMultiplier();
      const bonus = (!state.usedBrakeThisQ && (state.speedInput > 0 || (state.swipePulseTimer > 0 && state.swipePulseDir > 0))) ? SPEED_BONUS : 0;
      let brakePen = state.usedBrakeThisQ ? BRAKE_PENALTY : 0;
      let usedFreeBrakeItem = false;
      if (brakePen > 0 && state.stats.inventory && getItemQty("freeBrake") > 0) {
        state.stats.inventory.freeBrake -= 1;
        brakePen = 0;
        usedFreeBrakeItem = true;
        persistActiveProfile();
      }
      if (bonus > 0) { state.speedBonusCount += 1; if (state.speedBonusCount >= 10) unlockBadge("speedster"); }
      const bossBonus = state.isBossGate ? 30 : 0;
      const hardcoreBonus = state.gameMode === "hardcore" ? 5 : 0;
      if (state.isBossGate && state.gameMode !== "hardcore" && state.lives < MAX_LIVES) state.lives += 1;
      const gained = Math.max(1, BASE_POINTS * mult + bonus + bossBonus + hardcoreBonus - brakePen);
      state.score += gained; state.correctCount += 1;
      state.speed = Math.min(state.maxSpeed, state.speed + state.speedStep);
      recordTopicAndWeak(state.currentQ, true);
      sfxCorrect(); speakEnglish(getQuestionSpeech(state.currentQ, false));
      spawnPopup(`+${gained}${mult > 1 ? ` (x${mult})` : ""}${bonus > 0 ? " ⚡" : brakePen > 0 ? " 🛑" : ""}`, cx, state.carY - 36, state.isBossGate || bonus > 0 ? "#fde047" : "#4ade80");
      if (state.isBossGate) spawnPopup("👑 THẮNG BOSS +30!", cx, state.carY - 62, "#facc15");
      else if (bonus > 0) spawnPopup("SPEED BONUS +5!", cx, state.carY - 62, "#fbbf24");
      else if (brakePen > 0) spawnPopup("PHANH GỢI Ý -3", cx, state.carY - 62, "#f87171");
      else if (usedFreeBrakeItem) spawnPopup("🛑 PHANH MIỄN PHÍ", cx, state.carY - 62, "#38bdf8");
      spawnBurst(cx, state.carY - 12, bonus > 0 ? "#f59e0b" : "#22c55e", 18);
      renderQuestionBanner("correct", picked);
    } else if (state.hasShield) {
      state.hasShield = false; state.shieldSaveCount = (state.shieldSaveCount || 0) + 1;
      if (state.shieldSaveCount >= 3) unlockBadge("shield_save");
      recordTopicAndWeak(state.currentQ, false);
      state.wrongQuestions.push(state.currentQ);
      state.wrongHistory.push({ sentence: state.currentQ.sentence, picked, answer: state.currentQ.answer, explanation: state.currentQ.explanation, translation: state.currentQ.translation || "" });
      sfxSteer(); speakEnglish(getQuestionSpeech(state.currentQ, false));
      spawnPopup("🛡️ ĐÃ CHẶN LỖI!", cx, state.carY - 36, "#38bdf8");
      renderQuestionBanner("wrong", picked);
    } else {
      state.streak = 0;
      if (state.gameMode !== "placement" && !state.isLevelTest) {
        state.lives -= 1;
        state.score = Math.max(0, state.score - WRONG_PENALTY);
      }
      state.shakeTimer = 0.28;
      recordTopicAndWeak(state.currentQ, false);
      state.wrongQuestions.push(state.currentQ);
      state.wrongHistory.push({ sentence: state.currentQ.sentence, picked, answer: state.currentQ.answer, explanation: state.currentQ.explanation, translation: state.currentQ.translation || "" });
      sfxWrong(); speakEnglish(getQuestionSpeech(state.currentQ, false));
      spawnPopup((state.gameMode === "placement" || state.isLevelTest) ? "✗ Chưa đúng" : `-${WRONG_PENALTY}  💔`, cx, state.carY - 36, "#f87171");
      spawnBurst(cx, state.carY - 12, "#ef4444", 16);
      renderQuestionBanner("wrong", picked);
    }
    state.mode = "feedback"; state.feedbackTimer = FEEDBACK_DURATION; updateHud();
  }

  function triggerFinishLine(win) { state.finishWin = win; state.finishLineY = -36; state.mode = "finishing"; spawnBurst(state.width / 2, state.carY - 20, "#facc15", 24); }
  function advanceAfterFeedback() {
    if (state.gameMode === "2p") {
      if (state.p1.lives <= 0 || state.p2.lives <= 0 || state.currentIndex + 1 >= state.deck.length) { triggerFinishLine(true); return; }
      loadQuestion(state.currentIndex + 1); state.mode = "playing"; return;
    }
    if (state.gameMode === "placement") {
      if (state.currentIndex + 1 >= state.deck.length) { triggerFinishLine(true); return; }
      loadQuestion(state.currentIndex + 1); state.mode = "playing"; return;
    }
    if (state.lives <= 0) { endGame(false); return; }
    if ((state.gameMode === "timed" || state.gameMode === "warmup") && state.timeLeft <= 0) { endGame(true); return; }
    if (["classic", "daily", "listening", "exam"].includes(state.gameMode)) {
      if (state.currentIndex + 1 >= state.deck.length) { triggerFinishLine(true); return; }
      loadQuestion(state.currentIndex + 1);
    } else {
      let nextIdx = state.currentIndex + 1;
      if (nextIdx >= state.deck.length) { state.deck = buildDeck(); nextIdx = 0; }
      loadQuestion(nextIdx);
    }
    state.mode = "playing";
  }

  function endGame(win) {
    state.mode = win ? "victory" : "gameover";
    pauseBtn.disabled = true; resetSpeedInput(); syncBgmLoop(); sfxFinish(win);

    let isNewRecord = false, autoSaved = false, bonusCoinNote = "", coinEarnNote = "";
    if (state.gameMode !== "2p") {
      state.stats.gamesPlayed += 1;
      const earnRes = computeEarnedPoints();
      if (earnRes.points > 0) {
        const coinBonus = state.doubleCoinActive ? earnRes.points : 0;
        addEarnedCoinsAndXp(earnRes.points);
        if (coinBonus > 0) {
          state.stats.totalPoints = (Number(state.stats.totalPoints) || 0) + coinBonus;
          coinEarnNote = `${earnRes.note} + Bùa x2 Xu (+${coinBonus}💰)`;
        } else {
          coinEarnNote = earnRes.note;
        }
      }
      if (!state.isRetryMode && state.score > state.stats.bestScore) { state.stats.bestScore = state.score; isNewRecord = true; }
      if (state.gameMode === "hardcore" && state.score > (Number(state.stats.hardcoreBest) || 0)) {
        state.stats.hardcoreBest = state.score;
        isNewRecord = true;
      }
      if (state.bestStreak > state.stats.bestStreak) state.stats.bestStreak = state.bestStreak;
      if (state.gameMode === "hardcore" && state.score >= 500) unlockBadge("hardcore500");
      if (state.gameMode === "daily" && win && state.stats.lastDailyDate !== todayStr()) {
        state.stats.dailyStreak += 1;
        state.stats.lastDailyDate = todayStr();
        if (state.stats.dailyStreak >= 7) unlockBadge("daily7");
        state.stats.totalPoints += 150;
        state.stats.lifetimePoints = getLifetimePoints() + 150;
        bonusCoinNote = "🎁 Thưởng Hôm nay: +150 XP & 💰!";
      }
      if (win && state.isCampaignRace) {
        unlockBadge("first_win");
        const tProg = getThemeProgressObj(state.campaignTheme);
        const cmMap = tProg.completedMissions;
        const lvlName = RACE_STAGES[state.campaignStageIdx].level;
        const mKey = `${lvlName}-${state.campaignMissionIdx}`;
        const pct = state.answeredCount ? (state.correctCount / state.answeredCount) * 100 : 0;
        if (state.isLevelTest) {
          // Bài 6 TEST 30 câu: chỉ PASS và mở level tiếp theo khi đạt >= 75%!
          if (pct >= 75) {
            const wasFirstPass = !cmMap[mKey];
            cmMap[mKey] = true;
            if (wasFirstPass) {
              const reward = LEVEL_TEST_REWARDS[lvlName] || 200;
              addEarnedCoinsAndXp(reward);
              bonusCoinNote = `🎁 Thưởng qua Thi cấp ${lvlName}: +${reward} XP & 💰!`;
            }
            const earnedStars = pct >= 95 ? 3 : pct >= 85 ? 2 : 1;
            const stMap = tProg.missionStars;
            if (earnedStars > (Number(stMap[mKey]) || 0)) stMap[mKey] = earnedStars;
            if (earnedStars === 3) unlockBadge("star3");
            if (state.campaignStageIdx >= 2) unlockBadge("all_a1_b1");
            if (state.campaignStageIdx >= 4 && isLevelCompleted(4, state.campaignTheme)) unlockBadge("level_b2");
            const curMax = Number(tProg.maxUnlockedStage) || 0;
            if (state.campaignStageIdx >= curMax && curMax < RACE_STAGES.length - 1) {
              tProg.maxUnlockedStage = curMax + 1;
              sfxUnlock();
            }
          }
        } else {
          cmMap[mKey] = true;
          const earnedStars = pct >= 100 ? 3 : pct >= 80 ? 2 : 1;
          const stMap = tProg.missionStars;
          if (earnedStars > (Number(stMap[mKey]) || 0)) stMap[mKey] = earnedStars;
          if (earnedStars === 3 && state.answeredCount >= 10) unlockBadge("star3");
        }
      }
      if (win && !state.isRetryMode && state.answeredCount >= 10 && state.wrongQuestions.length === 0) unlockBadge("perfect");
      state.history.unshift({
        date: new Date().toLocaleString("vi-VN"),
        mode: state.gameMode,
        score: state.score,
        correct: state.correctCount,
        total: state.answeredCount,
        cefr: estimateCefrLevel().level
      });
      state.history = state.history.slice(0, 20);
      persistActiveProfile(true);

      // Tự động cập nhật bảng xếp hạng nếu đã đăng nhập tài khoản!
      if (!state.isRetryMode && currentUsername && accounts[currentUsername] && qualifiesForBoard(state.score)) {
        autoSaved = pushToLeaderboard(accounts[currentUsername].displayName, state.score);
        state.scoreSavedThisRound = true;
      }
    }
    updateRecordsUi();

    if (state.newlyUnlockedBadges.length > 0 && state.gameMode !== "2p") {
      resultBadges.innerHTML = renderBadgesHtml(BADGE_DEFS.filter((b) => state.newlyUnlockedBadges.includes(b.id)), state.badges);
      resultBadgesWrap.classList.remove("hidden");
    } else resultBadgesWrap.classList.add("hidden");

    const noteParts = [];
    if (autoSaved) noteParts.push(`✅ Đã ghi danh "${accounts[currentUsername].displayName}" vào Top 5!`);
    if (coinEarnNote) noteParts.push(coinEarnNote);
    if (bonusCoinNote) noteParts.push(bonusCoinNote);
    autoSavedNote.classList.toggle("hidden", noteParts.length === 0);
    if (noteParts.length > 0) autoSavedNote.textContent = noteParts.join(" • ");

    const showManualSave = !autoSaved && state.gameMode !== "2p" && !state.isRetryMode && qualifiesForBoard(state.score);
    saveScoreBox.classList.toggle("hidden", !showManualSave);
    playerNameInput.value = "";

    if (state.gameMode === "placement") {
      // Đánh giá chuẩn theo từng bậc CEFR (A1 -> C2): đạt >= 60% (3/5 câu) liên tiếp từ dễ lên khó
      let highestPassed = -1;
      for (let i = 0; i < CEFR_LEVELS.length; i++) {
        const res = state.placementLevelResults[CEFR_LEVELS[i]] || { c: 0, t: 0 };
        const pct = res.t ? res.c / res.t : 0;
        if (res.t > 0 && pct >= 0.6) {
          highestPassed = i;
        } else {
          break; // Dừng tại bậc đầu tiên chưa đạt chuẩn để phản ánh đúng nền tảng
        }
      }
      const achievedIdx = Math.max(0, highestPassed);
      const achieved = CEFR_LEVELS[achievedIdx];
      state.stats.placementLevel = achieved;
      if (!Array.isArray(state.stats.placementHistory)) state.stats.placementHistory = [];
      state.stats.placementHistory.unshift({
        date: new Date().toLocaleString("vi-VN"),
        level: achieved,
        correct: state.correctCount,
        total: state.answeredCount
      });
      state.stats.placementHistory = state.stats.placementHistory.slice(0, 10);
      // Không tự mở khóa level Đua — người chơi phải đi từ đầu qua từng bài & TEST level
      if (achievedIdx >= 5) unlockBadge("placement_c1");
      persistActiveProfile();
      placementCard.classList.remove("hidden");
      placementScale.innerHTML = CEFR_LEVELS.map((l, i) => {
        const res = state.placementLevelResults[l] || { c: 0, t: 0 };
        return `<div class="scale-step ${i < achievedIdx ? "reached" : i === achievedIdx ? "active" : ""}">${l}<div style="font-size:0.62rem;font-weight:600;opacity:0.9;">${res.c}/${res.t}</div></div>`;
      }).join("");
      const skillRow = (label, s) => {
        const p = s.t ? Math.round((s.c / s.t) * 100) : 0;
        const col = p >= 80 ? "#16a34a" : p >= 50 ? "#f59e0b" : "#dc2626";
        return `<div class="chart-row"><div class="chart-head"><span>${label}</span><span>${p}% (${s.c}/${s.t})</span></div><div class="chart-track"><div class="chart-fill" style="width:${p}%;background:${col}"></div></div></div>`;
      };
      placementSkills.innerHTML =
        skillRow("Ngữ pháp", state.placementSkills.grammar) +
        skillRow("Từ vựng", state.placementSkills.vocab) +
        skillRow("Giao tiếp", state.placementSkills.comm);
      placementAdvice.innerHTML = `🎯 <strong>Kết quả Sát hạch:</strong> Năng lực hiện tại ước lượng mức <strong>${achieved}</strong> (đạt ≥ 6/10 liên tiếp từ A1 → ${achieved}). Hãy đua từ đầu để rèn vững và mở khóa từng cấp độ!`;
      resultBadge.textContent = "KẾT QUẢ SÁT HẠCH (60 CÂU)";
      resultBadge.className = "logo-chip win";
      resultTitle.textContent = `Trình độ của bạn: ${achieved}`;
      finalScore.textContent = achieved;
      if (finalScoreLbl) finalScoreLbl.textContent = "Mức CEFR";
    } else {
      placementCard.classList.add("hidden");
      if (finalScoreLbl) finalScoreLbl.textContent = state.gameMode === "2p" ? "Tỉ số" : "Tổng điểm";
    }

    if (state.gameMode === "2p") {
      const w = state.p1.score > state.p2.score ? "Người chơi 1 thắng!" : state.p2.score > state.p1.score ? "Người chơi 2 thắng!" : "Hòa nhau!";
      resultBadge.textContent = "ĐUA 2 NGƯỜI"; resultBadge.className = "logo-chip win";
      resultTitle.textContent = `🏆 ${w}`; finalScore.textContent = `${state.p1.score} - ${state.p2.score}`;
      autoSavedNote.classList.remove("hidden");
      autoSavedNote.textContent = `P1: ${state.p1.score}đ (${state.p1.correct || 0} câu đúng)  •  P2: ${state.p2.score}đ (${state.p2.correct || 0} câu đúng)`;
    } else if (state.gameMode !== "placement") {
      if (state.isLevelTest) {
        const pct = state.answeredCount ? Math.round((state.correctCount / state.answeredCount) * 100) : 0;
        const passed = pct >= 75;
        const lvl = RACE_STAGES[state.campaignStageIdx].level;
        resultBadge.textContent = passed ? `ĐẠT THI CẤP ${lvl} — ${pct}%` : `CHƯA ĐẠT (${pct}% < 75%)`;
        resultBadge.className = `logo-chip ${passed ? "win" : "fail"}`;
        resultTitle.textContent = passed
          ? `🎉 Chúc mừng bạn đã vượt qua trình độ ${lvl}!`
          : `Cần đạt ≥75% (23/30 câu) để mở khóa level tiếp theo!`;
        finalScore.textContent = state.score;
      } else {
        resultBadge.textContent = state.gameMode === "exam" ? "KHÔNG TRỢ GIÚP" : state.gameMode === "hardcore" ? "🔥 SINH TỒN" : state.gameMode === "warmup" ? "ÔN NHANH" : state.isRetryMode ? (win ? "ĐÃ ÔN XONG" : "CẦN ÔN THÊM") : state.gameMode === "timed" ? "HẾT GIỜ!" : (win ? "CHIẾN THẮNG" : "HẾT MẠNG");
        resultBadge.className = `logo-chip ${win ? "win" : "fail"}`;
        resultTitle.textContent = state.gameMode === "exam"
          ? `Ước lượng năng lực: ${estimateCefrLevel().level}`
          : (win ? "Chúc mừng bạn đã về đích!" : "Cố gắng thêm một chút nhé!");
        finalScore.textContent = state.score;
      }
    }
    newRecordBanner.classList.toggle("hidden", !isNewRecord);
    finalCorrect.textContent = `${state.correctCount}/${state.answeredCount}`;
    finalBestStreak.textContent = state.bestStreak;
    resultBestScore.textContent = state.stats.bestScore;
    resultBestStreak.textContent = state.stats.bestStreak;

    if (state.gameMode === "placement") {
      const remCredits = getComprehensiveCredits();
      playAgainBtn.textContent = remCredits > 0 ? `🔄 Thi lại (${remCredits})` : `🛒 Mua lượt`;
      playAgainBtn.title = remCredits > 0
        ? `Còn ${remCredits} lượt Đánh giá tổng hợp`
        : `Hết lượt miễn phí — mở Garage → Vật phẩm để mua (${COMPREHENSIVE_TEST_COST.toLocaleString("vi-VN")} Xu)`;
    } else {
      playAgainBtn.textContent = "🔄 Chơi lại";
      playAgainBtn.title = "";
    }
    retryWrongBtn.classList.toggle("hidden", state.gameMode === "2p" || state.wrongQuestions.length === 0);
    if (flashWrongBtn) flashWrongBtn.classList.toggle("hidden", state.gameMode === "2p" || state.wrongQuestions.length === 0);
    if (state.wrongQuestions.length > 0) {
      retryWrongBtn.textContent = `↺ Ôn lỗi (${state.wrongQuestions.length})`;
      retryWrongBtn.title = `Ôn lại ${state.wrongQuestions.length} câu vừa sai`;
    }

    // Nút Chơi tiếp sang bài kế tiếp trong level, hoặc lên level CEFR mới khi PASS Bài 5 TEST (>=75%)
    const testPassedPct = state.answeredCount ? (state.correctCount / state.answeredCount) * 100 : 0;
    const canAdvanceFromTest = !state.isLevelTest || testPassedPct >= 75;
    const hasNextMission = win && state.isCampaignRace && !state.isLevelTest && state.campaignMissionIdx < LEVEL_MISSIONS.length - 1;
    const hasNextLevel = win && state.isCampaignRace && state.isLevelTest && canAdvanceFromTest && state.campaignStageIdx < RACE_STAGES.length - 1;
    nextStageBtn.classList.toggle("hidden", !(hasNextMission || hasNextLevel));
    if (hasNextMission) {
      const nextM = LEVEL_MISSIONS[state.campaignMissionIdx + 1];
      nextStageBtn.textContent = "▶ Chơi tiếp";
      nextStageBtn.title = `Chơi tiếp — ${nextM.name}`;
      nextStageBtn.dataset.nextStage = String(state.campaignStageIdx);
      nextStageBtn.dataset.nextMission = String(state.campaignMissionIdx + 1);
    } else if (hasNextLevel) {
      const nextS = RACE_STAGES[state.campaignStageIdx + 1];
      nextStageBtn.textContent = "▶ Lên cấp";
      nextStageBtn.title = `Lên level mới — ${nextS.level} (Bài 1)`;
      nextStageBtn.dataset.nextStage = String(state.campaignStageIdx + 1);
      nextStageBtn.dataset.nextMission = "0";
    }

    if (state.wrongHistory.length > 0) {
      reviewWrap.classList.remove("hidden");
      reviewList.innerHTML = state.wrongHistory.map((it) => `<li>
        <div>${highlightErrorInSentence(it.sentence, it.answer)}</div>
        <div>Chọn: <span class="ans-wrong">${escapeHtml(it.picked)}</span> → Đúng: <span class="ans-right">${escapeHtml(it.answer)}</span></div>
        ${it.translation ? `<span class="exp">🇻🇳 ${escapeHtml(it.translation)}</span>` : ""}
        <span class="exp">${escapeHtml(it.explanation)}</span>
      </li>`).join("");
    } else reviewWrap.classList.add("hidden");

    resultOverlay.classList.remove("hidden");
  }

  function syncPauseBookmarkBtn() {
    if (!bookmarkFromPauseBtn) return;
    if (!state.currentQ) {
      bookmarkFromPauseBtn.classList.add("hidden");
      return;
    }
    bookmarkFromPauseBtn.classList.remove("hidden");
    const saved = state.bookmarks.includes(state.currentQ.sentence);
    bookmarkFromPauseBtn.textContent = saved ? "⭐ Đã lưu câu này" : "☆ Lưu câu này";
  }

  function togglePause() {
    if (["playing", "countdown", "feedback"].includes(state.mode)) {
      state.previousMode = state.mode; state.mode = "paused"; resetSpeedInput(); syncBgmLoop();
      syncPauseBookmarkBtn();
      pauseOverlay.classList.remove("hidden"); pauseBtn.textContent = "▶";
      if (questionBanner) questionBanner.classList.add("is-paused");
    } else if (state.mode === "paused") {
      state.mode = state.previousMode; syncBgmLoop(); pauseOverlay.classList.add("hidden"); pauseBtn.textContent = "⏸";
      if (questionBanner) questionBanner.classList.remove("is-paused");
    }
  }

  // ===== Update & Render Loop =====
  function update(dt) {
    if (state.shakeTimer > 0) state.shakeTimer = Math.max(0, state.shakeTimer - dt);
    if (state.oilSlowTimer > 0) { state.oilSlowTimer = Math.max(0, state.oilSlowTimer - dt); if (state.oilSlowTimer === 0) updateHud(); }
    for (let i = state.popups.length - 1; i >= 0; i--) { const p = state.popups[i]; p.life -= dt; p.y -= 48 * dt; if (p.life <= 0) state.popups.splice(i, 1); }
    for (let i = state.particles.length - 1; i >= 0; i--) { const pt = state.particles[i]; pt.life -= dt; pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.vx *= 0.94; pt.vy *= 0.94; if (pt.life <= 0) state.particles.splice(i, 1); }
    if (["paused", "menu", "victory", "gameover"].includes(state.mode)) { if (state.mode === "menu") state.scrollOffset = (state.scrollOffset + 90 * dt) % 64; return; }
    if (state.mode === "finishing") { state.scrollOffset = (state.scrollOffset + 220 * dt) % 64; state.finishLineY += 260 * dt; if (state.finishLineY >= state.carY + 30) endGame(state.finishWin); return; }
    if ((state.gameMode === "timed" || state.gameMode === "warmup") && ((state.mode === "playing" && state.readingPauseTimer <= 0) || state.mode === "feedback")) {
      state.timeLeft -= dt; timerBadge.textContent = `${Math.ceil(Math.max(0, state.timeLeft))}s`;
      if (state.timeLeft <= 0 && state.mode === "playing") { endGame(true); return; }
    }
    if (state.gameMode === "2p") {
      const t1 = getDualLaneCenter(0, state.p1.lane), t2 = getDualLaneCenter(1, state.p2.lane);
      state.p1.x += (t1 - state.p1.x) * Math.min(1, dt * 11); state.p2.x += (t2 - state.p2.x) * Math.min(1, dt * 11);
      state.p1.angle += (Math.max(-0.3, Math.min(0.3, (t1 - state.p1.x) * 0.005)) - state.p1.angle) * Math.min(1, dt * 12);
      state.p2.angle += (Math.max(-0.3, Math.min(0.3, (t2 - state.p2.x) * 0.005)) - state.p2.angle) * Math.min(1, dt * 12);
    } else {
      const tx = getLaneCenter(state.targetLane), dx = tx - state.carX;
      state.carX += dx * Math.min(1, dt * 11);
      state.carAngle += (Math.max(-0.32, Math.min(0.32, dx * 0.0045)) - state.carAngle) * Math.min(1, dt * 12);
      // Vệt bánh xe nhẹ khi chuyển làn
      if (Math.abs(dx) > 12 && state.mode === "playing") {
        state.skidMarks.push({ x: state.carX - 16, y: state.carY + 24, life: 0.45, maxLife: 0.45 });
        state.skidMarks.push({ x: state.carX + 16, y: state.carY + 24, life: 0.45, maxLife: 0.45 });
        if (state.skidMarks.length > 60) state.skidMarks.splice(0, 2);
      }
    }
    for (let i = state.skidMarks.length - 1; i >= 0; i--) {
      const sk = state.skidMarks[i];
      sk.life -= dt;
      sk.y += Math.max(90, state.speed * 1.9) * dt;
      if (sk.life <= 0) state.skidMarks.splice(i, 1);
    }
    if (state.swipePulseTimer > 0) { state.swipePulseTimer = Math.max(0, state.swipePulseTimer - dt); if (state.swipePulseTimer === 0 && state.speedInput === 0) { state.swipePulseDir = 0; updateHud(); } }
    const eff = state.speedInput !== 0 ? state.speedInput : (state.swipePulseTimer > 0 ? state.swipePulseDir : 0);
    state.speedMult += ((state.oilSlowTimer > 0 ? 0.6 : eff > 0 ? 1.9 : eff < 0 ? 0.55 : 1.0) - state.speedMult) * Math.min(1, dt * 8);
    const effSpeed = state.speed * (state.gameMode === "2p" ? 1.0 : state.speedMult);
    if (state.mode === "playing" && state.readingPauseTimer > 0) {
      state.readingPauseTimer = Math.max(0, state.readingPauseTimer - dt);
      if (state.readingPauseTimer === 0) updateHud();
      return;
    }

    const targetRoadSpeed = state.mode === "feedback" ? effSpeed * 0.78 : Math.max(85, effSpeed * 2.1);
    if (state.roadSpeedCur === undefined) state.roadSpeedCur = targetRoadSpeed;
    state.roadSpeedCur += (targetRoadSpeed - state.roadSpeedCur) * Math.min(1, dt * 6);
    const distStep = state.roadSpeedCur * dt;
    state.worldDist += distStep;
    state.scrollOffset = state.worldDist % 64;

    if (state.mode === "countdown") { state.countdownTimer -= dt; if (state.countdownTimer <= 0) state.mode = "playing"; return; }
    if (state.mode === "playing") {
      if (state.gameMode !== "2p" && state.powerup && !state.powerup.taken) {
        state.powerup.y += effSpeed * 1.18 * dt;
        const px = getLaneCenter(state.powerup.lane), py = state.powerup.y;
        if (Math.abs(py - state.carY) < 38 && Math.abs(px - state.carX) < 34) {
          state.powerup.taken = true; state.powerupsCollected += 1;
          if (state.powerupsCollected >= 10) unlockBadge("collector");
          if (state.powerup.type === "shield") {
            state.hasShield = true;
            spawnPopup("🛡️ KHIÊN (ĐỠ 1 LỖI)", px, py - 24, "#38bdf8");
            spawnBurst(px, py, "#38bdf8", 12);
          } else if (state.powerup.type === "heart") {
            if (state.lives < MAX_LIVES) {
              state.lives += 1;
              spawnPopup("❤️ +1 TIM", px, py - 24, "#fb7185");
              spawnBurst(px, py, "#f43f5e", 12);
            } else {
              state.score += 10;
              spawnPopup("❤️ ĐẦY TIM (+10Đ)", px, py - 24, "#fde047");
              spawnBurst(px, py, "#facc15", 10);
            }
          } else {
            state.score += 15;
            spawnPopup("⭐ +15 ĐIỂM", px, py - 24, "#fde047");
            spawnBurst(px, py, "#facc15", 12);
          }
          playTone(659.2, 0.1, "triangle", 0.08, 0); playTone(987.8, 0.18, "triangle", 0.08, 0.08);
          updateHud();
        } else if (py > state.height + 40) state.powerup.taken = true;
      }
      if (state.gameMode !== "2p" && state.hazard && !state.hazard.hit) {
        state.hazard.y += effSpeed * 1.12 * dt;
        const hx = getLaneCenter(state.hazard.lane), hy = state.hazard.y;
        if (Math.abs(hy - state.carY) < 34 && Math.abs(hx - state.carX) < 32) {
          state.hazard.hit = true;
          if (state.hasShield) {
            state.hasShield = false;
            state.shieldSaveCount = (state.shieldSaveCount || 0) + 1;
            if (state.shieldSaveCount >= 3) unlockBadge("shield_save");
            spawnPopup("🛡️ KHIÊN ĐỠ (-0Đ)", hx, hy - 22, "#38bdf8");
            spawnBurst(hx, hy, "#38bdf8", 12);
            sfxSteer();
          } else if (state.hazard.type === "barrier") {
            state.score = Math.max(0, state.score - HAZARD_PENALTY);
            state.shakeTimer = 0.25;
            spawnPopup(`🚧 -${HAZARD_PENALTY} ĐIỂM`, hx, hy - 22, "#fb923c");
            spawnBurst(hx, hy, "#f97316", 12);
            sfxHazard();
          } else {
            state.oilSlowTimer = 1.6;
            spawnPopup("🛢️ CHẬM 1.6s", hx, hy - 22, "#cbd5e1");
            spawnBurst(hx, hy, "#64748b", 10);
            sfxHazard();
          }
          updateHud();
        } else if (hy > state.height + 40) state.hazard.hit = true;
      }
      const isReading = state.currentQ && normalizeQType(state.currentQ) === "reading";
      state.gateY += effSpeed * (state.isBossGate ? 1.15 : isReading ? 0.82 : 1.0) * dt;
      // Fade-in & scale mượt khi cổng mới trượt từ trên xuống
      state.gateAlpha = Math.min(1, state.gateAlpha + dt * 3.8);
      state.gateScale += (1 - state.gateScale) * Math.min(1, dt * 8);
      if (!state.gateResolved && state.gateY + state.gateHeight >= state.carY - 28) resolveGate();
      return;
    }
    if (state.mode === "feedback") {
      // Cổng cũ trôi tiếp nhẹ nhàng và mờ dần mượt mà thay vì biến mất đột ngột
      state.gateY += Math.max(state.speed * 0.95, effSpeed * 0.9) * dt;
      state.feedbackTimer -= dt;
      state.gateAlpha = Math.max(0, Math.min(1, state.feedbackTimer / (FEEDBACK_DURATION * 0.72)));
      if (state.feedbackTimer <= 0) advanceAfterFeedback();
    }
  }

  function roundRect(x, y, w, h, r) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r); ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h); ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r); ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
  }
  function drawCar(x, y, angle, skin, shieldOn) {
    const bodyType = state.gameMode === "2p" ? "sedan" : (state.stats.selectedBody || "sedan");
    ctx.save(); ctx.translate(x, y); ctx.rotate(angle);
    if (bodyType === "f1") {
      ctx.fillStyle = "rgba(0,0,0,0.35)"; roundRect(-20, -34, 42, 72, 10); ctx.fill();
      ctx.fillStyle = "#0f172a";
      roundRect(-27, -26, 9, 16, 3); ctx.fill(); roundRect(18, -26, 9, 16, 3); ctx.fill();
      roundRect(-28, 12, 10, 18, 3); ctx.fill(); roundRect(18, 12, 10, 18, 3); ctx.fill();
      // Cánh trước & cánh sau bản to
      ctx.fillStyle = skin.roof; roundRect(-22, -37, 44, 6, 2); ctx.fill(); roundRect(-20, 29, 40, 8, 2); ctx.fill();
      // Thân F1 thuôn nhọn
      ctx.fillStyle = skin.body; ctx.strokeStyle = skin.border; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-6, -34); ctx.lineTo(6, -34); ctx.lineTo(15, 2); ctx.lineTo(11, 30); ctx.lineTo(-11, 30); ctx.lineTo(-15, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.ellipse(0, 4, 7, 10, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.ellipse(0, 2, 4.5, 6, 0, 0, Math.PI * 2); ctx.fill();
    } else if (bodyType === "cyber") {
      ctx.fillStyle = "rgba(0,0,0,0.4)"; roundRect(-24, -34, 48, 72, 6); ctx.fill();
      ctx.fillStyle = skin.body; ctx.strokeStyle = skin.stripe; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, -37); ctx.lineTo(22, -20); ctx.lineTo(22, 30); ctx.lineTo(14, 36); ctx.lineTo(-14, 36); ctx.lineTo(-22, 30); ctx.lineTo(-22, -20); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = skin.roof; ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(14, -10); ctx.lineTo(12, 18); ctx.lineTo(-12, 18); ctx.lineTo(-14, -10); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#22d3ee"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(0, -32); ctx.lineTo(0, 32); ctx.stroke();
      ctx.fillStyle = "#38bdf8"; ctx.fillRect(-14, -27, 28, 3);
    } else if (bodyType === "suv") {
      ctx.fillStyle = "rgba(0,0,0,0.38)"; roundRect(-25, -34, 52, 72, 8); ctx.fill();
      ctx.fillStyle = "#0f172a"; roundRect(-27, -26, 8, 17, 3); ctx.fill(); roundRect(19, -26, 8, 17, 3); ctx.fill(); roundRect(-27, 10, 8, 17, 3); ctx.fill(); roundRect(19, 10, 8, 17, 3); ctx.fill();
      ctx.fillStyle = skin.body; roundRect(-23, -36, 46, 72, 8); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = skin.border; ctx.stroke();
      ctx.fillStyle = skin.roof; roundRect(-17, -14, 34, 38, 5); ctx.fill();
      ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-15, -6); ctx.lineTo(15, -6); ctx.moveTo(-15, 12); ctx.lineTo(15, 12); ctx.stroke();
      ctx.fillStyle = "#fef08a"; ctx.fillRect(-18, -36, 9, 4); ctx.fillRect(9, -36, 9, 4);
      ctx.fillStyle = "#fca5a5"; ctx.fillRect(-18, 32, 9, 4); ctx.fillRect(9, 32, 9, 4);
    } else if (bodyType === "sport") {
      ctx.fillStyle = "rgba(0,0,0,0.36)"; roundRect(-23, -34, 48, 72, 14); ctx.fill();
      ctx.fillStyle = "#0f172a"; roundRect(-25, -24, 7, 17, 3); ctx.fill(); roundRect(18, -24, 7, 17, 3); ctx.fill(); roundRect(-26, 10, 8, 18, 3); ctx.fill(); roundRect(18, 10, 8, 18, 3); ctx.fill();
      ctx.fillStyle = skin.body; roundRect(-21, -36, 42, 70, 14); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = skin.border; ctx.stroke();
      ctx.fillStyle = skin.stripe; ctx.fillRect(-4, -35, 8, 68);
      ctx.fillStyle = "#38bdf8"; roundRect(-15, -16, 30, 15, 6); ctx.fill();
      ctx.fillStyle = skin.roof; roundRect(-14, -2, 28, 18, 5); ctx.fill();
      // Cánh gió thể thao lớn
      ctx.fillStyle = skin.border; roundRect(-23, 27, 46, 6, 2); ctx.fill();
      ctx.fillStyle = "#fef08a"; ctx.fillRect(-16, -36, 8, 4); ctx.fillRect(8, -36, 8, 4);
    } else {
      ctx.fillStyle = "rgba(0,0,0,0.35)"; roundRect(-22, -32, 48, 70, 12); ctx.fill();
      ctx.fillStyle = "#0f172a"; roundRect(-25, -24, 7, 16, 3); ctx.fill(); roundRect(18, -24, 7, 16, 3); ctx.fill(); roundRect(-25, 10, 7, 16, 3); ctx.fill(); roundRect(18, 10, 7, 16, 3); ctx.fill();
      ctx.fillStyle = skin.body; roundRect(-21, -34, 42, 68, 11); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = skin.border; ctx.stroke();
      ctx.fillStyle = skin.stripe; ctx.fillRect(-4, -32, 8, 64);
      ctx.fillStyle = "#38bdf8"; roundRect(-15, -16, 30, 16, 5); ctx.fill();
      ctx.fillStyle = skin.roof; roundRect(-14, -1, 28, 18, 5); ctx.fill();
      ctx.fillStyle = "#fef08a"; ctx.fillRect(-16, -34, 8, 4); ctx.fillRect(8, -34, 8, 4);
      ctx.fillStyle = "#fca5a5"; ctx.fillRect(-16, 30, 8, 4); ctx.fillRect(8, 30, 8, 4);
    }
    if (skin.police) { const f = Math.floor(performance.now() / 160) % 2 === 0; ctx.fillStyle = f ? "#ef4444" : "#3b82f6"; roundRect(-12, 3, 10, 6, 2); ctx.fill(); ctx.fillStyle = f ? "#3b82f6" : "#ef4444"; roundRect(2, 3, 10, 6, 2); ctx.fill(); }
    drawBoostBrakeFx(34, 11, 1);
    if (shieldOn) { ctx.strokeStyle = "rgba(56,189,248,0.85)"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 44, 0, Math.PI * 2); ctx.stroke(); ctx.fillStyle = "rgba(56,189,248,0.14)"; ctx.fill(); }
    // Hào quang Combo (x2 xanh ngọc / x3 vàng lửa)
    const cm = getMultiplier();
    if (cm >= 2 && state.gameMode !== "2p") {
      const pulse = 1 + Math.sin(performance.now() * 0.012) * 0.08;
      ctx.save(); ctx.scale(pulse, pulse);
      ctx.strokeStyle = cm >= 3 ? "rgba(250, 204, 21, 0.78)" : "rgba(56, 189, 248, 0.65)";
      ctx.lineWidth = cm >= 3 ? 4 : 3;
      ctx.beginPath(); ctx.arc(0, 0, shieldOn ? 50 : 42, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }
  function drawFinishLine(left, width) {
    if (state.mode !== "finishing") return;
    const sq = 16;
    for (let r = 0; r < 2; r++) for (let x = left; x < left + width; x += sq) {
      ctx.fillStyle = ((Math.floor((x - left) / sq) + r) % 2) === 0 ? "#0f172a" : "#f8fafc";
      ctx.fillRect(x, state.finishLineY + r * sq, Math.min(sq, left + width - x), sq);
    }
  }
  function drawWrappedGateText(text, maxW, baseFs) {
    const words = String(text || "").split(/\s+/);
    if (words.length <= 2 || text.length <= 14) {
      const fs = Math.max(11, Math.min(baseFs, Math.floor(maxW / Math.max(text.length * 0.58, 4.2))));
      ctx.font = `800 ${fs}px system-ui, sans-serif`;
      ctx.fillText(text, 0, 2, maxW);
      return;
    }
    const mid = Math.ceil(words.length / 2);
    const l1 = words.slice(0, mid).join(" ");
    const l2 = words.slice(mid).join(" ");
    const longest = Math.max(l1.length, l2.length);
    const fs = Math.max(10, Math.min(14, Math.floor(maxW / Math.max(longest * 0.56, 4.6))));
    ctx.font = `800 ${fs}px system-ui, sans-serif`;
    ctx.fillText(l1, 0, -fs * 0.48, maxW);
    ctx.fillText(l2, 0, fs * 0.65, maxW);
  }

  function drawGates(left, width, hl) {
    if (!state.currentQ || ["menu", "countdown", "finishing"].includes(state.mode)) return;
    if (state.gateAlpha <= 0.01) return;
    const lw = width / 3, pad = 6;
    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, state.gateAlpha));
    for (let i = 0; i < 3; i++) {
      const x = left + i * lw + pad, w = lw - pad * 2, y = state.gateY, h = state.gateHeight;
      const cx = x + w / 2, cy = y + h / 2;
      let fill = state.isBossGate ? "#fef9c3" : "#ffffff";
      let border = state.isBossGate ? "#eab308" : "#cbd5e1";
      let tc = "#0f172a";
      let badgeBg = state.isBossGate ? "#f59e0b" : "#e2e8f0";
      let badgeFg = state.isBossGate ? "#ffffff" : "#475569";
      if (state.gateResolved) {
        if (i === state.correctLane) { fill = "#ecfdf5"; border = "#10b981"; tc = "#064e3b"; badgeBg = "#10b981"; badgeFg = "#ffffff"; }
        else if (i === hl && i !== state.correctLane) { fill = "#fef2f2"; border = "#ef4444"; tc = "#7f1d1d"; badgeBg = "#ef4444"; badgeFg = "#ffffff"; }
        else { fill = "rgba(241,245,249,0.72)"; border = "#cbd5e1"; tc = "#64748b"; }
      } else if (i === hl) {
        fill = state.isBossGate ? "#fef08a" : "#eef2ff";
        border = state.isBossGate ? "#d97706" : "#4f46e5";
        tc = state.isBossGate ? "#78350f" : "#312e81";
        badgeBg = border; badgeFg = "#ffffff";
      }
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(state.gateScale, state.gateScale);
      // Soft ambient drop shadow
      ctx.fillStyle = "rgba(2,6,23,0.32)"; roundRect(-w / 2 + 1, -h / 2 + 6, w, h, 14); ctx.fill();
      // Main tile
      ctx.fillStyle = fill; roundRect(-w / 2, -h / 2, w, h, 14); ctx.fill();
      // Subtle top gloss highlight
      ctx.fillStyle = "rgba(255,255,255,0.45)"; roundRect(-w / 2 + 2, -h / 2 + 2, w - 4, h * 0.34, 12); ctx.fill();
      // Border ring
      ctx.lineWidth = i === hl || state.gateResolved || state.isBossGate ? 3 : 1.75; ctx.strokeStyle = border;
      roundRect(-w / 2, -h / 2, w, h, 14); ctx.stroke();
      // Crisp pill hotkey badge (1 / 2 / 3)
      ctx.fillStyle = badgeBg;
      ctx.beginPath(); ctx.arc(-w / 2 + 13, -h / 2 + 13, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = badgeFg; ctx.font = "800 9px system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(String(i + 1), -w / 2 + 13, -h / 2 + 13.5);
      // Answer label
      ctx.fillStyle = tc; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      drawWrappedGateText(state.choices[i] || "", w - 16, 19);
      ctx.restore();
    }
    ctx.restore();
  }
  // ===== 2.5D Pseudo-3D Perspective Renderer =====
  function render25D() {
    const w = state.width, h = state.height;
    const horizonY = h * 0.28;
    const biome = getCurrentBiome();
    const skin = getSelectedCarSkin();

    // Bầu trời theo bối cảnh (Biome)
    const skyPal = {
      "Đồng cỏ": ["#38bdf8", "#bae6fd"],
      "Bãi biển": ["#0ea5e9", "#fde68a"],
      "Sa mạc": ["#ea580c", "#fde68a"],
      "Phố đêm": ["#020617", "#1e1b4b"]
    }[biome.name] || ["#38bdf8", "#bae6fd"];

    const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
    skyGrad.addColorStop(0, skyPal[0]); skyGrad.addColorStop(1, skyPal[1]);
    ctx.fillStyle = skyGrad; ctx.fillRect(0, 0, w, horizonY);

    // Mặt đất nền dưới chân trời
    ctx.fillStyle = biome.bg; ctx.fillRect(0, horizonY, w, h - horizonY);

    // Đồi xa / skyline đơn giản ở chân trời
    ctx.fillStyle = biome.name === "Phố đêm" ? "#0f172a" : biome.stripe;
    for (let i = 0; i < 6; i++) {
      const hx = (i * w) / 5 - 30;
      ctx.beginPath(); ctx.arc(hx, horizonY + 8, 52 + (i % 2) * 20, Math.PI, 0); ctx.fill();
    }

    // Dải cỏ/nền xen kẽ theo phối cảnh — dùng worldDist liên tục để KHÔNG bị giật/đảo màu khi wrap
    const roadTopW = w * 0.28;
    const roadBotW = w * 0.94;
    const roadCx = w / 2;
    const bandStep = 64;
    const bandFloat = state.worldDist / bandStep;
    const baseIndex = Math.floor(bandFloat);
    const phase = bandFloat - baseIndex;
    const proj = (t) => {
      // t = 0 tại chân trời, t = 1 tại đáy màn hình (hàm mũ dịu hơn để chữ dễ đọc ngay từ trên)
      const p = Math.pow(Math.max(0, Math.min(1.25, t)), 1.45);
      return {
        y: horizonY + (h - horizonY) * p,
        rw: roadTopW + (roadBotW - roadTopW) * p,
        s: 0.48 + 0.52 * p
      };
    };

    const bands = 10;
    for (let i = -1; i <= bands; i++) {
      const t0 = Math.max(0, (i + phase) / bands);
      const t1 = Math.min(1.08, (i + 1 + phase) / bands);
      if (t1 <= t0) continue;
      const a = proj(t0), b = proj(t1);
      const parity = Math.abs(baseIndex - i) % 2;
      if (parity === 0) {
        ctx.fillStyle = biome.stripe;
        ctx.fillRect(0, a.y, w, b.y - a.y + 1.5);
      }
      // Lề đường phối cảnh (giữ đúng màu theo parity, không nhấp nháy)
      const curbTop = a.rw * 0.045, curbBot = b.rw * 0.045;
      ctx.fillStyle = state.finalLapTriggered ? (parity === 0 ? "#facc15" : "#fff") : (parity === 0 ? biome.curbA : biome.curbB);
      ctx.beginPath();
      ctx.moveTo(roadCx - a.rw / 2 - curbTop, a.y);
      ctx.lineTo(roadCx - a.rw / 2, a.y);
      ctx.lineTo(roadCx - b.rw / 2, b.y + 1.5);
      ctx.lineTo(roadCx - b.rw / 2 - curbBot, b.y + 1.5);
      ctx.closePath(); ctx.fill();

      ctx.beginPath();
      ctx.moveTo(roadCx + a.rw / 2, a.y);
      ctx.lineTo(roadCx + a.rw / 2 + curbTop, a.y);
      ctx.lineTo(roadCx + b.rw / 2 + curbBot, b.y + 1.5);
      ctx.lineTo(roadCx + b.rw / 2, b.y + 1.5);
      ctx.closePath(); ctx.fill();
    }

    // Mặt đường hình thang phối cảnh
    ctx.fillStyle = biome.road;
    ctx.beginPath();
    ctx.moveTo(roadCx - roadTopW / 2, horizonY);
    ctx.lineTo(roadCx + roadTopW / 2, horizonY);
    ctx.lineTo(roadCx + roadBotW / 2, h);
    ctx.lineTo(roadCx - roadBotW / 2, h);
    ctx.closePath(); ctx.fill();

    // Tô sáng làn đang nhắm trong 2.5D
    if (["playing", "countdown"].includes(state.mode)) {
      const l = state.targetLane;
      const x1t = roadCx - roadTopW / 2 + (roadTopW / 3) * l;
      const x2t = x1t + roadTopW / 3;
      const x1b = roadCx - roadBotW / 2 + (roadBotW / 3) * l;
      const x2b = x1b + roadBotW / 3;
      ctx.fillStyle = "rgba(96, 165, 250, 0.2)";
      ctx.beginPath(); ctx.moveTo(x1t, horizonY); ctx.lineTo(x2t, horizonY); ctx.lineTo(x2b, h); ctx.lineTo(x1b, h); ctx.closePath(); ctx.fill();
    }

    // Vạch phân 3 làn phối cảnh
    ctx.strokeStyle = biome.dash; ctx.lineWidth = 3; ctx.setLineDash([20, 22]); ctx.lineDashOffset = -state.scrollOffset;
    for (let i = 1; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(roadCx - roadTopW / 2 + (roadTopW / 3) * i, horizonY);
      ctx.lineTo(roadCx - roadBotW / 2 + (roadBotW / 3) * i, h);
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // Vạch đích ca-rô trong 2.5D
    if (state.mode === "finishing") {
      const tf = Math.max(0.05, Math.min(1.08, state.finishLineY / state.carY));
      const pf = proj(tf);
      const sqW = pf.rw / 12;
      for (let r = 0; r < 2; r++) for (let c = 0; c < 12; c++) {
        ctx.fillStyle = (r + c) % 2 === 0 ? "#0f172a" : "#f8fafc";
        ctx.fillRect(roadCx - pf.rw / 2 + c * sqW, pf.y + r * (10 * pf.s), sqW + 1, 10 * pf.s);
      }
    }

    // Chướng ngại vật (TRÁNH) & Vật phẩm (BOOST) phân biệt rõ hình dáng & nhãn trong 2.5D
    const drawObj25 = (lane, rawY, emoji, ringColor, bgFill, isHazard, tagText) => {
      const t = Math.max(0.05, Math.min(1.05, (rawY + 30) / (state.carY + 30)));
      const p = proj(t);
      const lw = p.rw / 3;
      const ox = roadCx - p.rw / 2 + lw * (lane + 0.5);
      const r = Math.max(10, 23 * p.s);
      ctx.save(); ctx.translate(ox, p.y);
      ctx.fillStyle = bgFill;
      if (isHazard) {
        ctx.beginPath(); ctx.moveTo(0, -r * 1.15); ctx.lineTo(r * 1.15, r * 0.85); ctx.lineTo(-r * 1.15, r * 0.85); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = ringColor; ctx.lineWidth = Math.max(2, 3 * p.s); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = ringColor; ctx.lineWidth = Math.max(2, 3 * p.s); ctx.stroke();
      }
      ctx.font = `${Math.max(11, Math.round(20 * p.s))}px "Segoe UI Emoji", system-ui`;
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(emoji, 0, isHazard ? 4 * p.s : 1);
      if (tagText) {
        ctx.font = `900 ${Math.max(8, Math.round(10 * p.s))}px system-ui`;
        ctx.fillStyle = isHazard ? "#fecaca" : "#fef08a";
        ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 3;
        ctx.strokeText(tagText, 0, r + 9 * p.s);
        ctx.fillText(tagText, 0, r + 9 * p.s);
      }
      ctx.restore();
    };
    if (state.hazard && !state.hazard.hit && state.mode === "playing") {
      const isBar = state.hazard.type === "barrier";
      drawObj25(state.hazard.lane, state.hazard.y, isBar ? "🚧" : "🛢️", isBar ? "#ef4444" : "#f97316", "rgba(127,29,29,0.55)", true, isBar ? "TRÁNH -5" : "CHẬM");
    }
    if (state.powerup && !state.powerup.taken && state.mode === "playing") {
      const pMap = { shield: ["🛡️", "#38bdf8", "KHIÊN"], heart: ["❤️", "#fb7185", "+1 TIM"], star: ["⭐", "#facc15", "+15Đ"] }[state.powerup.type] || ["⭐", "#facc15", "+15Đ"];
      drawObj25(state.powerup.lane, state.powerup.y, pMap[0], pMap[1], "rgba(255,255,255,0.28)", false, pMap[2]);
    }

    // 3 Cổng đáp án phối cảnh 2.5D
    if (state.currentQ && !["menu", "countdown", "finishing"].includes(state.mode) && state.gateAlpha > 0.01) {
      const t = Math.max(0.06, Math.min(1.06, (state.gateY + state.gateHeight) / (state.carY + state.gateHeight * 0.6)));
      const p = proj(t);
      const lw = p.rw / 3;
      const gh = Math.max(24, 64 * p.s);
      ctx.save(); ctx.globalAlpha = Math.max(0, Math.min(1, state.gateAlpha));
      for (let i = 0; i < 3; i++) {
        const gw = lw * 0.9;
        const ghVis = Math.max(38, gh);
        const cx = roadCx - p.rw / 2 + lw * (i + 0.5);
        const cy = p.y - ghVis * 0.5;
        let fill = state.isBossGate ? "#fef9c3" : "#ffffff";
        let border = state.isBossGate ? "#eab308" : "#cbd5e1";
        let tc = "#0f172a";
        if (state.gateResolved) {
          if (i === state.correctLane) { fill = "#dcfce7"; border = "#16a34a"; tc = "#14532d"; }
          else if (i === state.targetLane && i !== state.correctLane) { fill = "#fee2e2"; border = "#dc2626"; tc = "#7f1d1d"; }
          else { fill = "rgba(241,245,249,0.7)"; border = "#94a3b8"; tc = "#64748b"; }
        } else if (i === state.targetLane) {
          fill = state.isBossGate ? "#fef08a" : "#eff6ff"; border = state.isBossGate ? "#d97706" : "#2563eb"; tc = "#1e3a8a";
        }
        ctx.save(); ctx.translate(cx, cy);
        ctx.fillStyle = "rgba(0,0,0,0.28)"; roundRect(-gw / 2 + 2, -ghVis / 2 + 4, gw, ghVis, Math.max(6, 11 * p.s)); ctx.fill();
        ctx.fillStyle = fill; roundRect(-gw / 2, -ghVis / 2, gw, ghVis, Math.max(6, 11 * p.s)); ctx.fill();
        ctx.lineWidth = Math.max(1.8, 3.2 * p.s); ctx.strokeStyle = border; ctx.stroke();
        // Hiển thị đáp án RÕ RÀNG NGAY TỪ ĐẦU (không chờ fade dần)
        ctx.fillStyle = border; ctx.font = `800 ${Math.max(9, Math.round(10 * p.s))}px system-ui`;
        ctx.textAlign = "left"; ctx.textBaseline = "top";
        ctx.fillText(String(i + 1), -gw / 2 + 5, -ghVis / 2 + 3);
        ctx.fillStyle = tc; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        drawWrappedGateText(state.choices[i] || "", gw - 10, Math.max(12, Math.round(19 * p.s)));
        ctx.restore();
      }
      ctx.restore();
    }

    // Nhãn chặng (biome) góc trên phải
    if (state.mode !== "menu") {
      const lbl = state.finalLapTriggered ? "🏁 NƯỚC RÚT!" : `${biome.icon} ${biome.name} • 2.5D`;
      ctx.font = "700 12px system-ui"; const tw = ctx.measureText(lbl).width + 16;
      ctx.fillStyle = state.finalLapTriggered ? "rgba(217,119,6,0.9)" : "rgba(15,23,42,0.62)";
      roundRect(w - tw - 10, 10, tw, 24, 12); ctx.fill();
      ctx.fillStyle = "#f8fafc"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(lbl, w - tw / 2 - 10, 22);
    }

    // Xe đua nhìn từ phía sau (Rear-view 2.5D Car)
    const carNorm = (state.carX - (state.roadLeft + state.roadWidth / 2)) / (state.roadWidth / 2);
    const car25X = roadCx + carNorm * (roadBotW * 0.34);
    const car25Y = h - 54;
    ctx.save(); ctx.translate(car25X, car25Y); ctx.rotate(state.carAngle * 0.75);
    // Bóng xe
    ctx.fillStyle = "rgba(0,0,0,0.42)";
    ctx.beginPath(); ctx.ellipse(0, 24, 46, 12, 0, 0, Math.PI * 2); ctx.fill();
    // Bánh sau
    ctx.fillStyle = "#0f172a";
    roundRect(-38, 6, 14, 22, 4); ctx.fill(); roundRect(24, 6, 14, 22, 4); ctx.fill();
    // Thân xe sau
    ctx.fillStyle = skin.body;
    roundRect(-34, -14, 68, 34, 9); ctx.fill();
    ctx.strokeStyle = skin.border; ctx.lineWidth = 2.5; ctx.stroke();
    // Kính hậu nghiêng hình thang
    ctx.fillStyle = "#38bdf8";
    ctx.beginPath(); ctx.moveTo(-22, -32); ctx.lineTo(22, -32); ctx.lineTo(28, -12); ctx.lineTo(-28, -12); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = skin.roof; ctx.lineWidth = 2; ctx.stroke();
    // Cánh gió sau (Spoiler)
    ctx.fillStyle = skin.roof;
    roundRect(-36, -18, 72, 7, 3); ctx.fill();
    // Sọc thể thao
    ctx.fillStyle = skin.stripe; ctx.fillRect(-5, -13, 10, 32);
    // Đèn hậu đỏ
    ctx.fillStyle = "#ff4d4d";
    roundRect(-29, 0, 14, 8, 3); ctx.fill(); roundRect(15, 0, 14, 8, 3); ctx.fill();
    drawBoostBrakeFx(16, 21, 1.15);
    if (skin.police) {
      const f = Math.floor(performance.now() / 160) % 2 === 0;
      ctx.fillStyle = f ? "#ef4444" : "#3b82f6"; roundRect(-14, -38, 12, 6, 2); ctx.fill();
      ctx.fillStyle = f ? "#3b82f6" : "#ef4444"; roundRect(2, -38, 12, 6, 2); ctx.fill();
    }
    if (state.hasShield) {
      ctx.strokeStyle = "rgba(56,189,248,0.88)"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(0, -4, 52, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "rgba(56,189,248,0.14)"; ctx.fill();
    }
    const cm25 = getMultiplier();
    if (cm25 >= 2 && state.gameMode !== "2p") {
      const pulse = 1 + Math.sin(performance.now() * 0.012) * 0.07;
      ctx.save(); ctx.scale(pulse, pulse);
      ctx.strokeStyle = cm25 >= 3 ? "rgba(250, 204, 21, 0.8)" : "rgba(56, 189, 248, 0.65)";
      ctx.lineWidth = cm25 >= 3 ? 4 : 3;
      ctx.beginPath(); ctx.arc(0, -4, state.hasShield ? 58 : 48, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  function render() {
    ctx.save();
    if (state.shakeTimer > 0) { const m = 7 * (state.shakeTimer / 0.28); ctx.translate((Math.random() - 0.5) * m * 2, (Math.random() - 0.5) * m * 2); }
    const biome = getCurrentBiome();
    if (state.gameMode === "2p" && state.mode !== "menu") {
      ctx.fillStyle = biome.bg; ctx.fillRect(0, 0, state.width, state.height);
      const gap = 14, rw = (state.width - gap * 3) / 2;
      [0, 1].forEach((pi) => {
        const left = gap + pi * (rw + gap), lane = pi === 0 ? state.p1.lane : state.p2.lane;
        ctx.fillStyle = biome.road; ctx.fillRect(left, 0, rw, state.height);
        ctx.fillStyle = "rgba(96,165,250,0.14)"; ctx.fillRect(left + lane * (rw / 3), 0, rw / 3, state.height);
        ctx.strokeStyle = biome.dash; ctx.lineWidth = 3; ctx.setLineDash([24, 30]); ctx.lineDashOffset = -state.scrollOffset;
        for (let i = 1; i <= 2; i++) { const lx = left + (rw / 3) * i; ctx.beginPath(); ctx.moveTo(lx, 0); ctx.lineTo(lx, state.height); ctx.stroke(); }
        ctx.setLineDash([]); drawFinishLine(left, rw); drawGates(left, rw, lane);
        ctx.fillStyle = "rgba(15,23,42,0.72)"; roundRect(left + 6, 8, 92, 22, 10); ctx.fill();
        ctx.fillStyle = "#f8fafc"; ctx.font = "700 11px system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(pi === 0 ? "P1 (A / D)" : "P2 (← / →)", left + 52, 19);
      });
      drawCar(state.p1.x, state.carY, state.p1.angle, CAR_SKINS[0], false);
      drawCar(state.p2.x, state.carY, state.p2.angle, CAR_SKINS[1], false);
    } else if (state.viewMode === "2.5d") {
      render25D();
    } else {
      ctx.fillStyle = biome.bg; ctx.fillRect(0, 0, state.width, state.height);
      ctx.fillStyle = biome.stripe;
      for (let y = -64 + state.scrollOffset; y < state.height + 64; y += 128) { ctx.fillRect(0, y, state.roadLeft, 64); ctx.fillRect(state.roadLeft + state.roadWidth, y, state.width, 64); }
      ctx.fillStyle = biome.road; ctx.fillRect(state.roadLeft, 0, state.roadWidth, state.height);
      if (["playing", "countdown"].includes(state.mode)) { ctx.fillStyle = "rgba(96,165,250,0.14)"; ctx.fillRect(state.roadLeft + state.targetLane * state.laneWidth, 0, state.laneWidth, state.height); }
      for (let y = -64 + state.scrollOffset; y < state.height + 64; y += 64) {
        ctx.fillStyle = state.finalLapTriggered ? "#facc15" : biome.curbA; ctx.fillRect(state.roadLeft - 8, y, 8, 32); ctx.fillRect(state.roadLeft + state.roadWidth, y, 8, 32);
        ctx.fillStyle = biome.curbB; ctx.fillRect(state.roadLeft - 8, y + 32, 8, 32); ctx.fillRect(state.roadLeft + state.roadWidth, y + 32, 8, 32);
      }
      ctx.strokeStyle = biome.dash; ctx.lineWidth = 4; ctx.setLineDash([28, 36]); ctx.lineDashOffset = -state.scrollOffset;
      for (let i = 1; i <= 2; i++) { const x = state.roadLeft + state.laneWidth * i; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, state.height); ctx.stroke(); }
      ctx.setLineDash([]);
      if (state.mode !== "menu") {
        const lbl = state.finalLapTriggered ? "🏁 NƯỚC RÚT!" : `${biome.icon} ${biome.name}`;
        ctx.font = "700 12px system-ui"; const tw = ctx.measureText(lbl).width + 16;
        ctx.fillStyle = state.finalLapTriggered ? "rgba(217,119,6,0.9)" : "rgba(15,23,42,0.62)"; roundRect(state.width - tw - 10, 10, tw, 24, 12); ctx.fill();
        ctx.fillStyle = "#f8fafc"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(lbl, state.width - tw / 2 - 10, 22);
      }
      drawFinishLine(state.roadLeft, state.roadWidth);
      // Vệt bánh xe (8 hiệu ứng mở khóa trong Garage)
      const selTrail = state.stats.selectedTrail || "default";
      const rainbowCols = ["#ef4444", "#f59e0b", "#22c55e", "#3b82f6", "#a855f7"];
      const neonCols = ["#22d3ee", "#818cf8", "#e879f9"];
      state.skidMarks.forEach((sk, idx) => {
        ctx.globalAlpha = Math.max(0, (sk.life / sk.maxLife) * (selTrail === "default" ? 0.35 : 0.78));
        if (selTrail === "smoke") ctx.fillStyle = "#e2e8f0";
        else if (selTrail === "fire") ctx.fillStyle = idx % 2 === 0 ? "#f97316" : "#facc15";
        else if (selTrail === "ice") ctx.fillStyle = idx % 2 === 0 ? "#38bdf8" : "#bae6fd";
        else if (selTrail === "neon") ctx.fillStyle = neonCols[idx % neonCols.length];
        else if (selTrail === "star") ctx.fillStyle = "#fde047";
        else if (selTrail === "sakura") ctx.fillStyle = idx % 2 === 0 ? "#f472b6" : "#fbcfe8";
        else if (selTrail === "rainbow") ctx.fillStyle = rainbowCols[idx % rainbowCols.length];
        else ctx.fillStyle = "#0f172a";
        ctx.fillRect(sk.x - 3, sk.y, selTrail === "default" ? 5 : 6, selTrail === "default" ? 14 : 20);
      });
      ctx.globalAlpha = 1;
      if (state.hazard && !state.hazard.hit && state.mode === "playing") {
        const hx = getLaneCenter(state.hazard.lane), hy = state.hazard.y;
        const isBar = state.hazard.type === "barrier";
        ctx.save(); ctx.translate(hx, hy);
        ctx.fillStyle = "rgba(127,29,29,0.55)";
        ctx.beginPath(); ctx.moveTo(0, -25); ctx.lineTo(25, 19); ctx.lineTo(-25, 19); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = isBar ? "#ef4444" : "#f97316"; ctx.lineWidth = 2.5; ctx.stroke();
        ctx.font = '18px "Segoe UI Emoji", system-ui'; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(isBar ? "🚧" : "🛢️", 0, 5);
        ctx.font = "900 10px system-ui"; ctx.fillStyle = "#fecaca"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 3;
        ctx.strokeText(isBar ? "TRÁNH -5" : "CHẬM", 0, 30); ctx.fillText(isBar ? "TRÁNH -5" : "CHẬM", 0, 30);
        ctx.restore();
      }
      if (state.powerup && !state.powerup.taken && state.mode === "playing") {
        const px = getLaneCenter(state.powerup.lane), py = state.powerup.y;
        const map = { shield: ["#38bdf8", "🛡️", "KHIÊN"], heart: ["#fb7185", "❤️", "+1 TIM"], star: ["#facc15", "⭐", "+15Đ"] };
        const [r, ic, tag] = map[state.powerup.type] || map.star;
        ctx.save(); ctx.translate(px, py);
        ctx.fillStyle = "rgba(255,255,255,0.28)"; ctx.beginPath(); ctx.arc(0, 0, 23, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = r; ctx.lineWidth = 3; ctx.stroke();
        ctx.font = '20px "Segoe UI Emoji", system-ui'; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(ic, 0, 1);
        ctx.font = "900 10px system-ui"; ctx.fillStyle = "#fef08a"; ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 3;
        ctx.strokeText(tag, 0, 32); ctx.fillText(tag, 0, 32);
        ctx.restore();
      }
      const bob = Math.sin(performance.now() * 0.006) * 4;
      drawGates(state.roadLeft, state.roadWidth, state.targetLane);
      // Cảnh vật tối giản hai bên lề đường (không gây rối mắt khi đọc đáp án)
      const scStep = 140;
      const scOff = state.worldDist % scStep;
      const scLeftX = Math.max(22, state.roadLeft * 0.5);
      const scRightX = Math.min(state.width - 22, state.roadLeft + state.roadWidth + (state.width - state.roadLeft - state.roadWidth) * 0.5);
      for (let sy = -scStep + scOff; sy < state.height + scStep; sy += scStep) {
        [scLeftX, scRightX].forEach((sx) => {
          ctx.save(); ctx.translate(sx, sy); ctx.globalAlpha = 0.55;
          if (biome.name === "Phố đêm") {
            ctx.fillStyle = "#334155"; ctx.fillRect(-2, -2, 4, 18);
            const lg = ctx.createRadialGradient(0, -4, 1, 0, -4, 20);
            lg.addColorStop(0, "rgba(254, 240, 138, 0.85)"); lg.addColorStop(1, "rgba(254, 240, 138, 0)");
            ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(0, -4, 20, 0, Math.PI * 2); ctx.fill();
          } else if (biome.name === "Sa mạc") {
            ctx.fillStyle = "#166534"; ctx.fillRect(-4, -10, 8, 22); ctx.fillRect(-10, -4, 6, 4); ctx.fillRect(4, -7, 6, 4);
          } else if (biome.name === "Bãi biển") {
            ctx.fillStyle = "#0ea5e9"; ctx.beginPath(); ctx.arc(0, 0, 13, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 13, 0, Math.PI * 0.5); ctx.fill();
          } else {
            ctx.fillStyle = "#14532d"; ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "#166534"; ctx.beginPath(); ctx.arc(-4, -3, 8, 0, Math.PI * 2); ctx.fill();
          }
          ctx.restore();
        });
      }
      // Đèn pha dịu ở Phố đêm
      if (biome.name === "Phố đêm" && state.mode !== "menu") {
        ctx.save(); ctx.translate(state.carX, state.carY - 30);
        const hg = ctx.createLinearGradient(0, 0, 0, -170);
        hg.addColorStop(0, "rgba(254, 249, 195, 0.24)"); hg.addColorStop(1, "rgba(254, 249, 195, 0)");
        ctx.fillStyle = hg;
        ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(-56, -170); ctx.lineTo(56, -170); ctx.lineTo(18, 0); ctx.closePath(); ctx.fill();
        ctx.restore();
      }
      drawCar(state.carX, state.carY + (state.powerup && !state.powerup.taken ? 0 : bob * 0), state.carAngle, getSelectedCarSkin(), state.hasShield);
    }
    for (const pt of state.particles) { ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife); ctx.fillStyle = pt.color; ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2); ctx.fill(); }
    ctx.globalAlpha = 1;
    for (const p of state.popups) {
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife); ctx.font = "900 21px system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.lineWidth = 4; ctx.strokeStyle = "#0f172a"; ctx.strokeText(p.text, p.x, p.y); ctx.fillStyle = p.color; ctx.fillText(p.text, p.x, p.y);
    }
    ctx.globalAlpha = 1;
    // Speed lines khi Tăng tốc hoặc đạt Combo x2+
    const effInput = state.speedInput !== 0 ? state.speedInput : (state.swipePulseTimer > 0 ? state.swipePulseDir : 0);
    if ((effInput > 0 || getMultiplier() >= 2) && state.mode === "playing") {
      ctx.save();
      ctx.strokeStyle = effInput > 0 ? "rgba(255, 255, 255, 0.28)" : "rgba(165, 180, 252, 0.22)";
      ctx.lineWidth = 2;
      const t = (performance.now() * 0.9) % state.height;
      for (let i = 0; i < 6; i++) {
        const sx = (i < 3 ? 14 + i * 16 : state.width - 14 - (i - 3) * 16);
        const sy = (t + i * 110) % state.height;
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx, sy + 42); ctx.stroke();
      }
      ctx.restore();
    }

    if (state.mode === "countdown") {
      const lbl = state.countdownTimer > 1.0 ? "2" : state.countdownTimer > 0.25 ? "1" : "GO!";
      ctx.fillStyle = "rgba(15,23,42,0.4)"; ctx.fillRect(0, 0, state.width, state.height);
      ctx.font = "900 68px system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.lineWidth = 8; ctx.strokeStyle = "#0f172a"; ctx.strokeText(lbl, state.width / 2, state.height / 2);
      ctx.fillStyle = lbl === "GO!" ? "#4ade80" : "#fde047"; ctx.fillText(lbl, state.width / 2, state.height / 2);
    }
    ctx.restore();
  }
  function loop(ts) { if (!state.lastTime) state.lastTime = ts; update(Math.min(0.05, (ts - state.lastTime) / 1000)); state.lastTime = ts; render(); requestAnimationFrame(loop); }

  // ===== Event Bindings =====
  window.addEventListener("resize", resizeCanvas);
  window.addEventListener("blur", resetSpeedInput);
  function closeOpenModalOnEscape() {
    const modals = [accountOverlay, garageOverlay, setup2pOverlay, studioOverlay, flashcardOverlay, bookmarksOverlay, settingsOverlay, weakOverlay, statsOverlay, boardOverlay];
    for (const m of modals) {
      if (!m.classList.contains("hidden")) { m.classList.add("hidden"); return true; }
    }
    return false;
  }

  window.addEventListener("keydown", (e) => {
    const k = e.key.toLowerCase();
    if (k === "escape") {
      if (closeOpenModalOnEscape()) { e.preventDefault(); return; }
      if (["playing", "countdown", "feedback", "paused"].includes(state.mode)) {
        e.preventDefault(); togglePause(); return;
      }
      return;
    }
    if (document.activeElement && ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;
    if (state.gameMode === "2p" && ["playing", "countdown"].includes(state.mode)) {
      if (k === "a" && !e.repeat) { state.p1.lane = Math.max(0, state.p1.lane - 1); sfxSteer(); }
      else if (k === "d" && !e.repeat) { state.p1.lane = Math.min(2, state.p1.lane + 1); sfxSteer(); }
      else if (k === "arrowleft" && !e.repeat) { e.preventDefault(); state.p2.lane = Math.max(0, state.p2.lane - 1); sfxSteer(); }
      else if (k === "arrowright" && !e.repeat) { e.preventDefault(); state.p2.lane = Math.min(2, state.p2.lane + 1); sfxSteer(); }
      else if (k === " ") { e.preventDefault(); togglePause(); }
      return;
    }
    if (k === "arrowleft" || k === "a") { e.preventDefault(); if (!e.repeat) moveLane(-1); }
    else if (k === "arrowright" || k === "d") { e.preventDefault(); if (!e.repeat) moveLane(1); }
    else if (k === "1" || k === "2" || k === "3") { e.preventDefault(); setTargetLane(Number(k) - 1); }
    else if (k === "arrowup" || k === "w") { e.preventDefault(); if (!e.repeat) setSpeedLatch(1); }
    else if (k === "arrowdown" || k === "s") { e.preventDefault(); if (!e.repeat) setSpeedLatch(-1); }
    else if (k === "r" && state.currentQ && ["playing", "countdown", "feedback"].includes(state.mode)) {
      e.preventDefault(); speakEnglish(getQuestionSpeech(state.currentQ, state.gameMode === "listening" && state.mode === "playing"), true);
    } else if (k === "b" && state.currentQ && ["playing", "countdown", "feedback"].includes(state.mode)) {
      e.preventDefault();
      const added = toggleBookmark(state.currentQ.sentence);
      if (bookmarkQBtn) bookmarkQBtn.textContent = added ? "⭐ Đã lưu" : "☆ Lưu";
    } else if (k === "enter") {
      if (state.mode === "feedback") {
        e.preventDefault(); state.feedbackTimer = 0; advanceAfterFeedback();
      } else if (!resultOverlay.classList.contains("hidden")) {
        e.preventDefault();
        if (!nextStageBtn.classList.contains("hidden")) nextStageBtn.click();
        else playAgainBtn.click();
      } else if (!menuOverlay.classList.contains("hidden") && [accountOverlay, garageOverlay, studioOverlay, flashcardOverlay, bookmarksOverlay, settingsOverlay, weakOverlay, statsOverlay, boardOverlay].every((m) => m.classList.contains("hidden"))) {
        e.preventDefault();
        if (!menuPaneRace.classList.contains("hidden")) startRaceBtn.click();
        else if (!menuPaneStudy.classList.contains("hidden")) startPracticeBtn.click();
      }
    } else if (k === " " && ["playing", "countdown", "feedback", "paused"].includes(state.mode)) {
      e.preventDefault();
      if (state.mode === "playing" && state.readingPauseTimer > 0) {
        state.readingPauseTimer = 0; updateHud(); sfxSteer();
      } else if (state.mode === "feedback") {
        state.feedbackTimer = 0; advanceAfterFeedback();
      } else {
        togglePause();
      }
    }
  });
  window.addEventListener("keyup", () => {});

  let swipeStart = null;
  canvas.addEventListener("pointerdown", (e) => { if (["playing", "countdown"].includes(state.mode)) swipeStart = { x: e.clientX, y: e.clientY }; });
  canvas.addEventListener("pointerup", (e) => {
    if (!swipeStart) return;
    const dx = e.clientX - swipeStart.x, dy = e.clientY - swipeStart.y; swipeStart = null;
    if (!["playing", "countdown"].includes(state.mode)) return;
    if (Math.abs(dx) > 28 && Math.abs(dx) > Math.abs(dy)) { moveLane(dx > 0 ? 1 : -1); return; }
    if (Math.abs(dy) > 28 && Math.abs(dy) > Math.abs(dx)) { setSpeedLatch(dy < 0 ? 1 : -1); return; }
    if (state.gameMode !== "2p") { const rel = e.clientX - canvas.getBoundingClientRect().left - state.roadLeft; setTargetLane(rel < state.laneWidth ? 0 : rel < state.laneWidth * 2 ? 1 : 2); }
  });
  canvas.addEventListener("pointercancel", () => { swipeStart = null; });
  btnLeft.addEventListener("pointerdown", (e) => { e.preventDefault(); moveLane(-1); });
  btnRight.addEventListener("pointerdown", (e) => { e.preventDefault(); moveLane(1); });
  btnFast.addEventListener("pointerdown", (e) => { e.preventDefault(); setSpeedLatch(1); });
  btnSlow.addEventListener("pointerdown", (e) => { e.preventDefault(); setSpeedLatch(-1); });
  btnP1Left.addEventListener("pointerdown", (e) => { e.preventDefault(); if (state.gameMode === "2p") { state.p1.lane = Math.max(0, state.p1.lane - 1); sfxSteer(); } });
  btnP1Right.addEventListener("pointerdown", (e) => { e.preventDefault(); if (state.gameMode === "2p") { state.p1.lane = Math.min(2, state.p1.lane + 1); sfxSteer(); } });
  btnP2Left.addEventListener("pointerdown", (e) => { e.preventDefault(); if (state.gameMode === "2p") { state.p2.lane = Math.max(0, state.p2.lane - 1); sfxSteer(); } });
  btnP2Right.addEventListener("pointerdown", (e) => { e.preventDefault(); if (state.gameMode === "2p") { state.p2.lane = Math.min(2, state.p2.lane + 1); sfxSteer(); } });

  function setViewMode(mode) {
    state.viewMode = mode === "2.5d" ? "2.5d" : "2d";
    syncViewModeUi(); savePrefs();
  }
  viewToggleBtn.addEventListener("click", () => setViewMode(state.viewMode === "2.5d" ? "2d" : "2.5d"));
  raceSpeedSelect.addEventListener("change", () => { speedSelect.value = raceSpeedSelect.value; savePrefs(); });
  if (raceThemeSelect) raceThemeSelect.addEventListener("change", () => {
    state.campaignTheme = raceThemeSelect.value || "ALL";
    state.campaignStageIdx = 0;
    state.campaignMissionIdx = 0;
    renderStageRoadmap();
    savePrefs();
    sfxSteer();
  });
  speedSelect.addEventListener("change", () => { raceSpeedSelect.value = speedSelect.value; savePrefs(); });

  replayTtsBtn.addEventListener("click", () => { if (state.currentQ) speakEnglish(getQuestionSpeech(state.currentQ, state.gameMode === "listening" && state.mode === "playing"), true); });
  if (readingReadyBtn) readingReadyBtn.addEventListener("click", () => { if (state.mode === "playing" && state.readingPauseTimer > 0) { state.readingPauseTimer = 0; updateHud(); sfxSteer(); } });
  if (hintBtn) hintBtn.addEventListener("click", () => { if (state.currentQ && state.mode === "playing") { state.hintRevealed = true; updateHud(); sfxSteer(); } });
  if (ttsSpeedCycleBtn) ttsSpeedCycleBtn.addEventListener("click", () => {
    const speeds = [0.75, 1.0, 1.25];
    const idx = speeds.findIndex((s) => Math.abs(s - state.ttsRate) < 0.08);
    state.ttsRate = speeds[(idx + 1) % speeds.length];
    ttsRateRange.value = state.ttsRate;
    ttsRateLabel.textContent = `${state.ttsRate.toFixed(2).replace(/\.00$/, ".0")}x`;
    ttsSpeedCycleBtn.textContent = `${state.ttsRate.toFixed(2).replace(/\.00$/, ".0")}×`;
    savePrefs();
    if (state.currentQ) speakEnglish(getQuestionSpeech(state.currentQ, state.gameMode === "listening" && state.mode === "playing"), true);
  });
  if (qFontSizeSelect) qFontSizeSelect.addEventListener("change", () => { applyFontSize(qFontSizeSelect.value); savePrefs(); });
  if (weakFilterType) weakFilterType.addEventListener("change", renderWeakList);
  if (weakFilterLevel) weakFilterLevel.addEventListener("change", renderWeakList);
  settingsBtn.addEventListener("click", () => { if (bgmStyleSelect) bgmStyleSelect.value = state.bgmStyle; settingsOverlay.classList.remove("hidden"); });
  bgmStyleSelect.addEventListener("change", () => { state.bgmStyle = bgmStyleSelect.value; syncBgmLoop(); savePrefs(); });
  closeSettingsBtn.addEventListener("click", () => settingsOverlay.classList.add("hidden"));
  sfxVolRange.addEventListener("input", () => { state.sfxVol = Number(sfxVolRange.value) / 100; sfxVolLabel.textContent = `${sfxVolRange.value}%`; savePrefs(); });
  bgmVolRange.addEventListener("input", () => { state.bgmVol = Number(bgmVolRange.value) / 100; bgmVolLabel.textContent = `${bgmVolRange.value}%`; savePrefs(); });
  ttsRateRange.addEventListener("input", () => { state.ttsRate = Number(ttsRateRange.value); ttsRateLabel.textContent = `${state.ttsRate.toFixed(2).replace(/\.00$/, ".0")}x`; savePrefs(); });
  testTtsBtn.addEventListener("click", () => speakEnglish("She goes to school every day.", true));
  bgmBtn.addEventListener("click", () => { state.bgmOn = !state.bgmOn; syncAudioButtons(); savePrefs(); });
  ttsBtn.addEventListener("click", () => { state.ttsOn = !state.ttsOn; if (!state.ttsOn && "speechSynthesis" in window) window.speechSynthesis.cancel(); syncAudioButtons(); savePrefs(); });
  soundBtn.addEventListener("click", () => { state.soundOn = !state.soundOn; syncAudioButtons(); savePrefs(); });

  // Account modal bindings
  openAccountBtn.addEventListener("click", () => { refreshAccountModal(); accountOverlay.classList.remove("hidden"); });
  closeAccountBtn.addEventListener("click", () => accountOverlay.classList.add("hidden"));
  closeProfileBtn.addEventListener("click", () => accountOverlay.classList.add("hidden"));
  tabLoginBtn.addEventListener("click", () => { state.authMode = "login"; refreshAccountModal(); });
  tabRegisterBtn.addEventListener("click", () => { state.authMode = "register"; refreshAccountModal(); });
  authSubmitBtn.addEventListener("click", () => {
    const u = accUsername.value.trim().toLowerCase(), pw = accPassword.value;
    if (u.length < 3) { showAccStatus("Tên đăng nhập tối thiểu 3 ký tự.", false); return; }
    if (pw.length < 4) { showAccStatus("Mật khẩu tối thiểu 4 ký tự.", false); return; }
    if (state.authMode === "register") {
      if (accounts[u]) { showAccStatus("Tên đăng nhập này đã tồn tại.", false); return; }
      const dName = accDisplayName.value.trim() || u;
      accounts[u] = { displayName: dName, passwordHash: hashPw(pw), data: emptyProfile() };
      writeJson(STORAGE_ACCOUNTS_KEY, accounts);
      currentUsername = u; localStorage.setItem(STORAGE_CURRENT_USER_KEY, u);
      applyLoadedAccount(); refreshAccountModal(); sfxCorrect();
    } else {
      if (!accounts[u] || accounts[u].passwordHash !== hashPw(pw)) { showAccStatus("Sai tên đăng nhập hoặc mật khẩu.", false); return; }
      currentUsername = u; localStorage.setItem(STORAGE_CURRENT_USER_KEY, u);
      applyLoadedAccount(); refreshAccountModal(); sfxCorrect();
    }
    accPassword.value = "";
  });
  logoutBtn.addEventListener("click", () => {
    currentUsername = ""; localStorage.removeItem(STORAGE_CURRENT_USER_KEY);
    applyLoadedAccount(); refreshAccountModal();
  });
  saveDisplayNameBtn.addEventListener("click", () => {
    if (!currentUsername || !accounts[currentUsername]) return;
    const next = editDisplayNameInput.value.trim();
    if (next.length < 2) { profileStatus.textContent = "Tên hiển thị tối thiểu 2 ký tự."; profileStatus.className = "import-status err"; return; }
    accounts[currentUsername].displayName = next;
    writeJson(STORAGE_ACCOUNTS_KEY, accounts);
    editDisplayNameInput.value = "";
    profileStatus.textContent = `Đã đổi tên thành "${next}"!`; profileStatus.className = "import-status ok";
    profDisplayName.textContent = next; updateRecordsUi();
  });
  exportProfileBtn.addEventListener("click", () => {
    const data = { name: currentUsername ? accounts[currentUsername].displayName : "Khách", stats: state.stats, badges: state.badges, weakMap: state.weakMap, topicStats: state.topicStats, cefrStats: state.cefrStats, typeStats: state.typeStats, history: state.history };
    downloadFile(`wordrace-backup-${currentUsername || "guest"}.json`, JSON.stringify(data, null, 2), "application/json;charset=utf-8");
  });
  importProfileInput.addEventListener("change", (e) => {
    const f = e.target.files && e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const p = JSON.parse(String(r.result || "{}"));
        if (!p.stats) throw new Error("Thiếu dữ liệu stats.");
        state.stats = Object.assign(emptyProfile().stats, p.stats);
        state.badges = p.badges || {}; state.weakMap = p.weakMap || {};
        state.topicStats = p.topicStats || {}; state.cefrStats = p.cefrStats || {};
        state.typeStats = p.typeStats || {}; state.history = Array.isArray(p.history) ? p.history : [];
        persistActiveProfile(); refreshAccountModal(); updateRecordsUi();
        profileStatus.textContent = "Đã khôi phục dữ liệu thành công!"; profileStatus.className = "import-status ok";
      } catch (err) {
        profileStatus.textContent = "File sao lưu không hợp lệ."; profileStatus.className = "import-status err";
      }
    };
    r.readAsText(f, "utf-8"); importProfileInput.value = "";
  });

  // Garage modal bindings
  if (closeGarageXBtn) closeGarageXBtn.addEventListener("click", () => garageOverlay.classList.add("hidden"));
  if (garageTabBody) garageTabBody.addEventListener("click", () => setGarageTab("body"));
  if (garageTabColor) garageTabColor.addEventListener("click", () => setGarageTab("color"));
  if (garageTabTrail) garageTabTrail.addEventListener("click", () => setGarageTab("trail"));
  if (garageTabItems) garageTabItems.addEventListener("click", () => setGarageTab("items"));
  if (garageTabBadge) garageTabBadge.addEventListener("click", () => setGarageTab("badge"));
  if (openGarageBtn) openGarageBtn.addEventListener("click", () => { renderCarSelector(); menuBadges.innerHTML = renderBadgesHtml(BADGE_DEFS, state.badges); setGarageTab("body"); garageOverlay.classList.remove("hidden"); });
  if (openGarageFromCoinBtn) openGarageFromCoinBtn.addEventListener("click", () => { renderCarSelector(); menuBadges.innerHTML = renderBadgesHtml(BADGE_DEFS, state.badges); setGarageTab("body"); garageOverlay.classList.remove("hidden"); });
  if (startHardcoreBtn) startHardcoreBtn.addEventListener("click", () => startGame(null, { mode: "hardcore" }));
  closeGarageBtn.addEventListener("click", () => garageOverlay.classList.add("hidden"));

  // Studio modal bindings
  openStudioBtn.addEventListener("click", () => {
    const pw = window.prompt("Nhập mật khẩu để mở Studio:");
    if (pw === null) return;
    if (pw !== "admin123") {
      sfxWrong();
      alert("Mật khẩu Studio không đúng!");
      return;
    }
    studioStatus.className = "import-status hidden"; importStatus.className = "import-status hidden";
    renderDeckLibrarySelect(); resetStudioForm(); renderStudioQuestionList();
    const cur = getActiveDeckObj(); deckNameInput.value = cur.id === "default" ? "" : cur.name;
    importTextarea.value = cur.id === "default" ? "" : JSON.stringify(cur.questions, null, 2);
    studioOverlay.classList.remove("hidden");
  });
  closeStudioBtn.addEventListener("click", () => studioOverlay.classList.add("hidden"));
  studioTabEdit.addEventListener("click", () => { studioTabEdit.classList.add("active"); studioTabImport.classList.remove("active"); studioEditPane.classList.remove("hidden"); studioImportPane.classList.add("hidden"); });
  studioTabImport.addEventListener("click", () => { studioTabImport.classList.add("active"); studioTabEdit.classList.remove("active"); studioImportPane.classList.remove("hidden"); studioEditPane.classList.add("hidden"); });

  deckLibrarySelect.addEventListener("change", () => {
    state.activeDeckId = deckLibrarySelect.value; localStorage.setItem(STORAGE_ACTIVE_DECK_KEY, state.activeDeckId);
    const cur = getActiveDeckObj(); deckNameInput.value = cur.id === "default" ? "" : cur.name;
    importTextarea.value = cur.id === "default" ? "" : JSON.stringify(cur.questions, null, 2);
    resetStudioForm(); renderStudioQuestionList(); updateRecordsUi();
  });
  newDeckBtn.addEventListener("click", () => {
    const id = "deck_" + Date.now();
    state.decks.push({ id, name: `Bộ mới ${state.decks.length + 1}`, questions: [] });
    state.activeDeckId = id; writeJson(STORAGE_DECKS_KEY, state.decks); localStorage.setItem(STORAGE_ACTIVE_DECK_KEY, id);
    renderDeckLibrarySelect(); resetStudioForm(); renderStudioQuestionList(); updateRecordsUi();
    showStudioStatus("Đã tạo bộ mới — hãy thêm câu hỏi bên trên!", true);
  });
  deleteDeckBtn.addEventListener("click", () => {
    if (state.activeDeckId === "default" || state.activeDeckId.startsWith("preset_")) return;
    state.decks = state.decks.filter((d) => d.id !== state.activeDeckId);
    state.activeDeckId = "default"; writeJson(STORAGE_DECKS_KEY, state.decks); localStorage.setItem(STORAGE_ACTIVE_DECK_KEY, "default");
    resetStudioForm(); renderStudioQuestionList(); updateRecordsUi(); showStudioStatus("Đã xóa bộ đề.", true);
  });
  resetCampaignBtn.addEventListener("click", () => {
    state.stats.maxUnlockedStage = 0;
    state.stats.completedMissions = {};
    state.stats.missionStars = {};
    state.campaignStageIdx = 0;
    state.campaignMissionIdx = 0;
    persistActiveProfile();
    renderStageRoadmap();
    profileStatus.textContent = "Đã đặt lại tiến độ Đua về Màn 1 (A1).";
    profileStatus.className = "import-status ok";
  });
  stSearchInput.addEventListener("input", renderStudioQuestionList);
  stFilterType.addEventListener("change", renderStudioQuestionList);
  stFilterLevel.addEventListener("change", renderStudioQuestionList);
  stCancelEditBtn.addEventListener("click", resetStudioForm);
  stSaveQBtn.addEventListener("click", () => {
    const type = stType.value, sentence = stSentence.value.trim();
    const choices = stChoices.map((el) => el.value.trim());
    const rad = document.querySelector('input[name="stAns"]:checked');
    const ansIdx = rad ? Number(rad.value) : 0;
    const answer = choices[ansIdx] || "";
    if (!sentence) { showStudioStatus("Vui lòng nhập nội dung câu hỏi.", false); return; }
    if (type === "fill" && !sentence.includes("___")) { showStudioStatus("Dạng Điền từ cần có chỗ trống '___'.", false); return; }
    if (choices.some((c) => !c)) { showStudioStatus("Vui lòng nhập đủ 3 lựa chọn.", false); return; }

    const qObj = {
      id: Date.now(), type, level: stLevel.value,
      topic: stTopic.value.trim() || TYPE_LABELS[type], sentence, choices, answer,
      explanation: stExplanation.value.trim() || `Đáp án đúng là '${answer}'.`,
      translation: stTranslation.value.trim()
    };
    const deck = ensureEditableDeck();
    if (state.editingQIndex >= 0 && deck.questions[state.editingQIndex]) {
      deck.questions[state.editingQIndex] = qObj; showStudioStatus("Đã cập nhật câu hỏi!", true);
    } else {
      deck.questions.push(qObj); showStudioStatus("Đã thêm câu hỏi mới vào bộ!", true);
    }
    writeJson(STORAGE_DECKS_KEY, state.decks);
    resetStudioForm(); renderStudioQuestionList(); updateRecordsUi();
  });

  dlXlsTplBtn.addEventListener("click", () => dlXlsx("wordrace-mau-cau-hoi.xlsx", buildDeckXlsxSheets()));
  exportDeckXlsBtn.addEventListener("click", () => {
    const deck = getActiveDeckObj();
    const safeName = (deck.name || "bo-de").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "bo-de";
    dlXlsx(`wordrace-${safeName}.xlsx`, buildDeckXlsxSheets(deck.questions));
    showImportStatus(`Đã xuất ${deck.questions.length} câu ra file Excel (.xlsx)!`, true);
  });
  exportQuizXlsBtn.addEventListener("click", () => {
    const deck = getActiveDeckObj();
    const qs = deck.questions.length ? deck.questions : (window.QUESTIONS_DATA || []);
    dlXlsx("wordrace-de-kiem-tra.xlsx", buildQuizSheetXlsx(qs));
    showImportStatus(`Đã xuất phiếu đề kiểm tra 20 câu (Sheet DeKiemTra + DapAn)!`, true);
  });
  themeSelect.addEventListener("change", () => { applyTheme(themeSelect.value); savePrefs(); });
  openFlashcardBtn.addEventListener("click", () => {
    let pool = getFilteredPool();
    if (!pool.length) pool = getActiveQuestionBank();
    state.fcDeck = shuffle(pool).slice(0, Math.min(10, pool.length));
    state.fcIdx = 0; state.fcFlipped = false;
    renderFlashcard(); flashcardOverlay.classList.remove("hidden");
  });
  closeFlashcardBtn.addEventListener("click", () => flashcardOverlay.classList.add("hidden"));
  fcCard.addEventListener("click", () => { state.fcFlipped = !state.fcFlipped; renderFlashcard(); sfxSteer(); });
  fcPrevBtn.addEventListener("click", () => { if (!state.fcDeck.length) return; state.fcIdx = (state.fcIdx - 1 + state.fcDeck.length) % state.fcDeck.length; state.fcFlipped = false; renderFlashcard(); if (fcAutoReadChk && fcAutoReadChk.checked) speakEnglish(getQuestionSpeech(state.fcDeck[state.fcIdx], false), true); });
  fcNextBtn.addEventListener("click", () => { if (!state.fcDeck.length) return; state.fcIdx = (state.fcIdx + 1) % state.fcDeck.length; state.fcFlipped = false; renderFlashcard(); if (fcAutoReadChk && fcAutoReadChk.checked) speakEnglish(getQuestionSpeech(state.fcDeck[state.fcIdx], false), true); });
  fcMasteredBtn.addEventListener("click", () => {
    if (!state.fcDeck.length) return;
    const q = state.fcDeck[state.fcIdx];
    delete state.weakMap[q.sentence];
    delete state.reviewSchedule[q.sentence];
    persistActiveProfile();
    state.fcDeck.splice(state.fcIdx, 1);
    if (!state.fcDeck.length) { flashcardOverlay.classList.add("hidden"); updateRecordsUi(); return; }
    state.fcIdx = state.fcIdx % state.fcDeck.length;
    state.fcFlipped = false; renderFlashcard(); updateRecordsUi(); sfxCorrect();
  });
  fcSpeakBtn.addEventListener("click", () => { if (state.fcDeck.length) speakEnglish(getQuestionSpeech(state.fcDeck[state.fcIdx], false), true); });
  fcStartRaceBtn.addEventListener("click", () => { if (state.fcDeck.length) startGame(state.fcDeck.slice()); });
  dlJsonTplBtn.addEventListener("click", () => downloadFile("wordrace-mau.json", JSON.stringify([{ type: "fill", sentence: "She ___ coffee every morning.", choices: ["drink", "drinks", "drinking"], answer: "drinks", level: "A1", topic: "Thì hiện tại đơn", explanation: "Chủ ngữ số ít thêm -s.", translation: "Cô ấy uống cà phê mỗi sáng." }], null, 2), "application/json;charset=utf-8"));
  shareDeckBtn.addEventListener("click", () => {
    const url = `${window.location.origin}${window.location.pathname}?deck=${encodeDeckForUrl(getActiveQuestionBank())}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(() => showImportStatus("Đã copy link chia sẻ bộ đề!", true)).catch(() => showImportStatus(`Link: ${url.slice(0, 75)}...`, true));
    } else showImportStatus(`Link: ${url.slice(0, 75)}...`, true);
  });
  importFileInput.addEventListener("change", async (e) => {
    const file = e.target.files && e.target.files[0]; if (!file) return;
    if (file.name.toLowerCase().endsWith(".xlsx")) {
      try {
        const buf = await file.arrayBuffer();
        const rows = await window.WordRaceXlsx.parseXlsxFile(buf);
        const r = parseRowsToQuestions(rows);
        if (r.valid.length) {
          importTextarea.value = JSON.stringify(r.valid, null, 2);
          showImportStatus(`Đã đọc ${r.valid.length} câu từ Excel (.xlsx) "${file.name}". Nhấn "Lưu & Dùng bộ này"!`, true);
        } else {
          showImportStatus(r.errors[0] || "Không tìm thấy câu hợp lệ trong file .xlsx.", false);
        }
      } catch (err) {
        showImportStatus(`Không đọc được file .xlsx: ${err.message}`, false);
      }
      importFileInput.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => { importTextarea.value = String(reader.result || ""); const r = parseQuestionsText(importTextarea.value); showImportStatus(r.valid.length ? `Đã đọc ${r.valid.length} câu từ "${file.name}".` : (r.errors[0] || "Lỗi file"), r.valid.length > 0); };
    reader.readAsText(file, "utf-8"); importFileInput.value = "";
  });
  saveImportBtn.addEventListener("click", () => {
    const r = parseQuestionsText(importTextarea.value);
    if (!r.valid.length) { showImportStatus(r.errors[0] || "Không tìm thấy câu hỏi hợp lệ.", false); return; }
    const name = deckNameInput.value.trim() || `Bộ đề ${state.decks.length + 1}`, id = "deck_" + Date.now();
    state.decks.push({ id, name, questions: r.valid }); state.activeDeckId = id;
    writeJson(STORAGE_DECKS_KEY, state.decks); localStorage.setItem(STORAGE_ACTIVE_DECK_KEY, id);
    renderStudioQuestionList(); updateRecordsUi(); showImportStatus(`Đã lưu "${name}" (${r.valid.length} câu)!`, true);
  });
  resetDeckBtn.addEventListener("click", () => {
    state.activeDeckId = "default"; localStorage.setItem(STORAGE_ACTIVE_DECK_KEY, "default");
    deckNameInput.value = ""; importTextarea.value = ""; renderStudioQuestionList(); updateRecordsUi(); showImportStatus("Đã về bộ câu hỏi mặc định.", true);
  });

  // Weak / Stats / Board / Result / Menu
  openWeakBtn.addEventListener("click", () => { renderWeakList(); weakOverlay.classList.remove("hidden"); });
  closeWeakBtn.addEventListener("click", () => weakOverlay.classList.add("hidden"));
  clearWeakBtn.addEventListener("click", () => { state.weakMap = {}; persistActiveProfile(); renderWeakList(); updateRecordsUi(); });
  practiceWeakBtn.addEventListener("click", () => {
    const qs = getFilteredWeakQuestions().map((x) => x.q).filter(Boolean);
    if (qs.length) startGame(qs);
  });
  openStatsBtn.addEventListener("click", () => { renderTopicChart(); statsOverlay.classList.remove("hidden"); });
  closeStatsBtn.addEventListener("click", () => statsOverlay.classList.add("hidden"));
  tabCefrLevels.addEventListener("click", () => { state.cefrTab = "levels"; renderTopicChart(); });
  tabCefrTypes.addEventListener("click", () => { state.cefrTab = "types"; renderTopicChart(); });
  tabCefrTopics.addEventListener("click", () => { state.cefrTab = "topics"; renderTopicChart(); });
  tabCefrHistory.addEventListener("click", () => { state.cefrTab = "history"; renderTopicChart(); });
  exportCefrReportBtn.addEventListener("click", () => {
    const who = currentUsername ? currentUsername : "hoc-sinh";
    dlXlsx(`wordrace-bao-cao-cefr-${who}.xlsx`, buildCefrReportSheets());
  });
  clearTopicStatsBtn.addEventListener("click", () => {
    state.topicStats = {}; state.cefrStats = {}; state.typeStats = {};
    persistActiveProfile(); renderTopicChart();
  });
  openBoardBtn.addEventListener("click", () => { renderLeaderboard(); boardOverlay.classList.remove("hidden"); });
  closeBoardBtn.addEventListener("click", () => boardOverlay.classList.add("hidden"));
  if (closeBoardXBtn) closeBoardXBtn.addEventListener("click", () => boardOverlay.classList.add("hidden"));
  if (menuHeaderBadgesBtn) menuHeaderBadgesBtn.addEventListener("click", () => { renderCarSelector(); menuBadges.innerHTML = renderBadgesHtml(BADGE_DEFS, state.badges); setGarageTab("badge"); garageOverlay.classList.remove("hidden"); });
  saveScoreBtn.addEventListener("click", () => {
    if (state.scoreSavedThisRound) return;
    pushToLeaderboard(playerNameInput.value.trim() || "Khách", state.score);
    state.scoreSavedThisRound = true; saveScoreBox.classList.add("hidden"); renderLeaderboard(); boardOverlay.classList.remove("hidden");
  });
  exportCardPngBtn.addEventListener("click", () => {
    if (!window.WordRaceCard) return;
    const est = estimateCefrLevel();
    const clearedLevel = state.isCampaignRace && isLevelCompleted(state.campaignStageIdx) ? RACE_STAGES[state.campaignStageIdx].level : "";
    const placementLvl = state.stats.placementLevel || est.level;
    const displayCefr = state.gameMode === "placement" ? placementLvl : (clearedLevel || placementLvl);
    window.WordRaceCard.downloadCardPng({
      badge: clearedLevel ? `CEFR ${clearedLevel} COMPLETED` : (state.gameMode === "placement" ? "SÁT HẠCH CEFR (60 CÂU)" : "WORDRACE 2D ACHIEVEMENT"),
      title: clearedLevel ? `Hoàn Thành Trình Độ ${clearedLevel}` : (state.gameMode === "placement" ? `Chứng Nhận Trình Độ ${placementLvl}` : "Thành Tích Đua Xe Tiếng Anh"),
      playerName: currentUsername && accounts[currentUsername] ? accounts[currentUsername].displayName : "Khách",
      mainLabel: clearedLevel || state.gameMode === "placement" ? "MỨC CEFR" : "ĐIỂM SỐ",
      mainValue: clearedLevel || (state.gameMode === "placement" ? placementLvl : state.score),
      accuracy: `${state.correctCount}/${state.answeredCount}`,
      stars: getTotalCampaignStars(),
      cefr: displayCefr,
      levelBreakdown: state.gameMode === "placement" ? state.placementLevelResults : null,
      mode: state.gameMode,
      date: new Date().toLocaleDateString("vi-VN")
    });
  });
  exportReportBtn.addEventListener("click", () => {
    dlXlsx("wordrace-ket-qua-van.xlsx", buildRoundReportSheets());
  });

  [gameModeSelect, exerciseTypeSelect, levelSelect, topicSelect, speedSelect, countSelect].forEach((sel) => {
    sel.addEventListener("change", () => {
      updateFilterPreview(); savePrefs();
    });
  });

  function setMenuTab(tab) {
    menuTabStudy.classList.toggle("active", tab === "study");
    menuTabRace.classList.toggle("active", tab === "race");
    menuTabOther.classList.toggle("active", tab === "other");
    menuPaneStudy.classList.toggle("hidden", tab !== "study");
    menuPaneRace.classList.toggle("hidden", tab !== "race");
    menuPaneOther.classList.toggle("hidden", tab !== "other");
    renderStageRoadmap();
  }
  menuTabStudy.addEventListener("click", () => setMenuTab("study"));
  menuTabRace.addEventListener("click", () => setMenuTab("race"));
  menuTabOther.addEventListener("click", () => setMenuTab("other"));

  recommendedActionBtn.addEventListener("click", () => {
    const act = state.recAction || { kind: "placement" };
    if (act.kind === "due") {
      const bank = getActiveQuestionBank().concat(window.QUESTIONS_DATA || []);
      const due = getDueReviewSentences().map((s) => bank.find((q) => q.sentence === s)).filter(Boolean);
      if (due.length) startGame(due);
    } else if (act.kind === "placement") tryStartComprehensiveTest();
    else if (act.kind === "weak") {
      const bank = getActiveQuestionBank().concat(window.QUESTIONS_DATA || []);
      const qs = Object.keys(state.weakMap).map((s) => bank.find((q) => q.sentence === s)).filter(Boolean);
      if (qs.length) startGame(qs);
    } else if (act.kind === "type") {
      exerciseTypeSelect.value = act.type; startGame(null, { mode: "classic" });
    } else {
      startWarmupBtn.click();
    }
  });

  bookmarkQBtn.addEventListener("click", () => {
    if (!state.currentQ) return;
    const added = toggleBookmark(state.currentQ.sentence);
    bookmarkQBtn.textContent = added ? "⭐ Đã lưu" : "☆ Lưu";
  });
  fcBookmarkBtn.addEventListener("click", () => {
    if (!state.fcDeck.length) return;
    toggleBookmark(state.fcDeck[state.fcIdx].sentence);
    renderFlashcard();
  });
  openBookmarksBtn.addEventListener("click", () => { renderBookmarksList(); bookmarksOverlay.classList.remove("hidden"); });
  closeBookmarksBtn.addEventListener("click", () => bookmarksOverlay.classList.add("hidden"));
  clearBookmarksBtn.addEventListener("click", () => { state.bookmarks = []; persistActiveProfile(); renderBookmarksList(); updateRecordsUi(); });
  practiceBookmarksBtn.addEventListener("click", () => {
    const bank = getActiveQuestionBank().concat(window.QUESTIONS_DATA || []);
    const qs = state.bookmarks.map((s) => bank.find((q) => q.sentence === s)).filter(Boolean);
    if (qs.length) startGame(qs);
  });
  dailyGoalSelect.addEventListener("change", () => {
    state.stats.dailyGoal = Number(dailyGoalSelect.value) || 20;
    persistActiveProfile(); updateRecordsUi();
  });

  function returnToMenu() {
    resultOverlay.classList.add("hidden"); pauseOverlay.classList.add("hidden"); menuOverlay.classList.remove("hidden");
    if (questionBanner) questionBanner.classList.remove("is-paused");
    controls1p.classList.remove("hidden"); controls2p.classList.add("hidden");
    state.mode = "menu"; state.gameMode = gameModeSelect.value;
    state.lives = MAX_LIVES; state.score = 0; state.streak = 0; state.hasShield = false;
    state.currentQ = null; state.isCampaignRace = false; state.isLevelTest = false; state.isRetryMode = false;
    state.isBossGate = false; state.finalLapTriggered = false;
    pauseBtn.disabled = true; pauseBtn.textContent = "⏸";
    resetSpeedInput(); syncBgmLoop();
    qTypeBadge.textContent = "Điền từ"; qLevel.textContent = "A1"; qTopic.textContent = "Sẵn sàng xuất phát!";
    replayTtsBtn.classList.add("hidden"); qSentence.innerHTML = 'Chọn chế độ và nhấn <strong>Bắt đầu</strong> để đua xe luyện tiếng Anh.';
    qHint.classList.add("hidden"); qFeedback.className = "question-feedback hidden"; qTranslation.className = "question-translation hidden";
    updateRecordsUi(); updateHud(); resizeCanvas();
  }

  pauseBtn.addEventListener("click", togglePause);
  startPracticeBtn.addEventListener("click", () => {
    if (getPassedTestLevelIdx() < 0) return;
    startGame();
  });
  startRaceBtn.addEventListener("click", () => startCampaignStage(state.campaignStageIdx, state.campaignMissionIdx));
  function startFair2pMatch() {
    const t = p2TypeSelect ? p2TypeSelect.value : "ALL";
    const lvl = p2LevelSelect ? p2LevelSelect.value : "ALL";
    const cnt = Number(p2CountSelect ? p2CountSelect.value : 10) || 10;
    const spd = p2SpeedSelect ? p2SpeedSelect.value : "normal";
    let pool = getActiveQuestionBank().slice();
    if (t !== "ALL") pool = pool.filter((q) => normalizeQType(q) === t);
    if (lvl !== "ALL") pool = pool.filter((q) => q.level === lvl);
    if (!pool.length) pool = getActiveQuestionBank().slice();
    // Trộn ngẫu nhiên hoàn toàn công bằng (KHÔNG ưu tiên weakMap của P1)
    const deck = shuffle(pool).slice(0, Math.min(cnt, pool.length));
    if (setup2pOverlay) setup2pOverlay.classList.add("hidden");
    startGame(deck, { mode: "2p", speedKey: spd });
  }
  start2pBtn.addEventListener("click", () => {
    if (setup2pOverlay) setup2pOverlay.classList.remove("hidden");
    else startFair2pMatch();
  });
  if (closeSetup2pBtn) closeSetup2pBtn.addEventListener("click", () => setup2pOverlay.classList.add("hidden"));
  if (cancelSetup2pBtn) cancelSetup2pBtn.addEventListener("click", () => setup2pOverlay.classList.add("hidden"));
  if (confirmStart2pBtn) confirmStart2pBtn.addEventListener("click", startFair2pMatch);
  startDailyBtn.addEventListener("click", () => startGame(null, { mode: "daily" }));
  function tryStartComprehensiveTest() {
    const credits = getComprehensiveCredits();
    if (credits <= 0) {
      sfxWrong();
      renderCarSelector();
      renderShopItems();
      menuBadges.innerHTML = renderBadgesHtml(BADGE_DEFS, state.badges);
      setGarageTab("items");
      garageOverlay.classList.remove("hidden");
      return;
    }
    state.stats.comprehensiveCredits = credits - 1;
    persistActiveProfile();
    updateRecordsUi();
    startGame(null, { mode: "placement" });
  }
  startPlacementBtn.addEventListener("click", tryStartComprehensiveTest);
  startWarmupBtn.addEventListener("click", () => {
    const bank = getActiveQuestionBank();
    const priority = [];
    bank.forEach((q) => { if ((state.weakMap[q.sentence] || 0) > 0 || state.bookmarks.includes(q.sentence)) priority.push(q); });
    const rest = shuffle(bank.filter((q) => !priority.includes(q)));
    startGame(shuffle(priority).concat(rest), { mode: "warmup" });
  });
  resultStatsBtn.addEventListener("click", () => { renderTopicChart(); statsOverlay.classList.remove("hidden"); });
  nextStageBtn.addEventListener("click", () => startCampaignStage(Number(nextStageBtn.dataset.nextStage) || 0, Number(nextStageBtn.dataset.nextMission) || 0));
  resumeBtn.addEventListener("click", togglePause);
  if (bookmarkFromPauseBtn) bookmarkFromPauseBtn.addEventListener("click", () => {
    if (!state.currentQ) return;
    toggleBookmark(state.currentQ.sentence);
    syncPauseBookmarkBtn();
    sfxSteer();
  });
  restartFromPauseBtn.addEventListener("click", () => {
    pauseBtn.textContent = "⏸";
    if (state.isCampaignRace) startCampaignStage(state.campaignStageIdx, state.campaignMissionIdx);
    else if (state.gameMode === "2p") startFair2pMatch();
    else if (state.gameMode === "placement") tryStartComprehensiveTest();
    else startGame(null, { mode: state.gameMode, isCampaign: false });
  });
  menuFromPauseBtn.addEventListener("click", returnToMenu);
  retryWrongBtn.addEventListener("click", () => { if (state.wrongQuestions.length) startGame(state.wrongQuestions.slice()); });
  if (flashWrongBtn) flashWrongBtn.addEventListener("click", () => {
    if (!state.wrongQuestions.length) return;
    state.fcDeck = state.wrongQuestions.slice();
    state.fcIdx = 0; state.fcFlipped = false;
    renderFlashcard();
    flashcardOverlay.classList.remove("hidden");
  });
  playAgainBtn.addEventListener("click", () => {
    if (state.isCampaignRace) startCampaignStage(state.campaignStageIdx, state.campaignMissionIdx);
    else if (state.gameMode === "2p") startFair2pMatch();
    else if (state.gameMode === "placement") tryStartComprehensiveTest();
    else startGame(null, { mode: state.gameMode, isCampaign: false });
  });
  backMenuBtn.addEventListener("click", returnToMenu);

  // Init
  tryLoadSharedDeckFromUrl();
  applyTheme(state.theme);
  applyFontSize(state.qFontSize);
  syncViewModeUi();
  syncAudioButtons();
  updateRecordsUi();
  resizeCanvas();
  updateHud();
  requestAnimationFrame(loop);
})();
