let THREERef = null;

const fallbackPlayers = [
  {
    id: "onana",
    name: "安德烈·奥纳纳",
    position: "GK",
    number: 24,
    nation: "喀麦隆",
    group: "goalkeeper",
    img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=120&q=80",
  },
  {
    id: "martinez",
    name: "利桑德罗·马丁内斯",
    position: "CB",
    number: 6,
    nation: "阿根廷",
    group: "defender",
    img: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=120&q=80",
  },
  {
    id: "varane",
    name: "拉斐尔·瓦拉内",
    position: "CB",
    number: 19,
    nation: "法国",
    group: "defender",
    img: "https://images.unsplash.com/photo-1546693537-005cbf2dd386?auto=format&fit=crop&w=120&q=80",
  },
  {
    id: "garnacho",
    name: "亚历杭德罗·加纳乔",
    position: "LW",
    number: 49,
    nation: "西班牙",
    group: "attacker",
    img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=120&q=80",
  },
];

let players = [];

// x/y 为百分比坐标（0 顶部，100 底部），用来贴合真实球场布局
const formationTemplates = {
  "4-3-3": [
    { id: "GK", label: "守门员", role: "GK", x: 50, y: 93 },
    { id: "LB", label: "左后卫", role: "LB", x: 12, y: 80 },
    { id: "CB1", label: "中卫", role: "CB", x: 36, y: 76 },
    { id: "CB2", label: "中卫", role: "CB", x: 64, y: 76 },
    { id: "RB", label: "右后卫", role: "RB", x: 88, y: 80 },
    { id: "CDM", label: "防守中场", role: "CDM", x: 50, y: 64 },
    { id: "CM", label: "中场", role: "CM", x: 28, y: 54 },
    { id: "CAM", label: "攻击中场", role: "CAM", x: 72, y: 54 },
    { id: "LW", label: "左边锋", role: "LW", x: 18, y: 33 },
    { id: "ST", label: "前锋", role: "ST", x: 50, y: 18 },
    { id: "RW", label: "右边锋", role: "RW", x: 82, y: 33 },
  ],
  "4-2-3-1": [
    { id: "GK", label: "守门员", role: "GK", x: 50, y: 93 },
    { id: "LB", label: "左后卫", role: "LB", x: 12, y: 80 },
    { id: "CB1", label: "中卫", role: "CB", x: 34, y: 76 },
    { id: "CB2", label: "中卫", role: "CB", x: 66, y: 76 },
    { id: "RB", label: "右后卫", role: "RB", x: 88, y: 80 },
    { id: "CDM1", label: "防守中场", role: "CDM", x: 38, y: 64 },
    { id: "CDM2", label: "防守中场", role: "CDM", x: 62, y: 64 },
    { id: "LW", label: "左边锋", role: "LW", x: 18, y: 46 },
    { id: "CAM", label: "攻击中场", role: "CAM", x: 50, y: 42 },
    { id: "RW", label: "右边锋", role: "RW", x: 82, y: 46 },
    { id: "ST", label: "前锋", role: "ST", x: 50, y: 18 },
  ],
  "3-5-2": [
    { id: "GK", label: "守门员", role: "GK", x: 50, y: 93 },
    { id: "CB1", label: "中卫", role: "CB", x: 26, y: 80 },
    { id: "CB2", label: "中卫", role: "CB", x: 50, y: 76 },
    { id: "CB3", label: "中卫", role: "CB", x: 74, y: 80 },
    { id: "LWB", label: "左翼卫", role: "WB", x: 10, y: 60 },
    { id: "LDM", label: "中场", role: "DM", x: 32, y: 60 },
    { id: "CDM", label: "中场", role: "CM", x: 50, y: 56 },
    { id: "RDM", label: "中场", role: "CM", x: 68, y: 60 },
    { id: "RWB", label: "右翼卫", role: "WB", x: 90, y: 60 },
    { id: "ST1", label: "前锋", role: "ST", x: 44, y: 22 },
    { id: "ST2", label: "前锋", role: "ST", x: 56, y: 22 },
  ],
  "3-4-2-1": [
    { id: "GK", label: "守门员", role: "GK", x: 50, y: 93 },
    { id: "CB1", label: "中卫", role: "CB", x: 26, y: 80 },
    { id: "CB2", label: "中卫", role: "CB", x: 50, y: 76 },
    { id: "CB3", label: "中卫", role: "CB", x: 74, y: 80 },
    { id: "LWB", label: "左翼卫", role: "WB", x: 10, y: 60 },
    { id: "CM1", label: "中场", role: "CM", x: 38, y: 62 },
    { id: "CM2", label: "中场", role: "CM", x: 62, y: 62 },
    { id: "RWB", label: "右翼卫", role: "WB", x: 90, y: 60 },
    { id: "CAM1", label: "前腰", role: "CAM", x: 38, y: 36 },
    { id: "CAM2", label: "前腰", role: "CAM", x: 62, y: 36 },
    { id: "ST", label: "前锋", role: "ST", x: 50, y: 18 },
  ],
};

const rosterContainers = {
  attacker: document.getElementById("attackers"),
  midfielder: document.getElementById("midfielders"),
  defender: document.getElementById("defenders"),
  goalkeeper: document.getElementById("goalkeepers"),
};

const formationGrid = document.getElementById("formation-grid");
const currentFormationLabel = document.getElementById("current-formation");
const formationButtons = document.querySelectorAll(".lineup-btn");
const clearButton = document.getElementById("clear-lineup");
const modal = document.getElementById("rating-modal");
const modalName = document.getElementById("modal-player-name");
const modalPosition = document.getElementById("modal-player-position");
const ratingInput = document.getElementById("player-rating");
const ratingValue = document.getElementById("rating-value");
const noteInput = document.getElementById("player-note");
const saveButton = document.getElementById("save-rating");
const closeModalBtn = document.getElementById("close-modal");
const matchListEl = document.getElementById("match-list");
const matchModal = document.getElementById("match-modal");
const matchModalTitle = document.getElementById("match-modal-title");
const matchModalMeta = document.getElementById("match-modal-meta");
const matchRatingInput = document.getElementById("match-rating");
const matchRatingValue = document.getElementById("match-rating-value");
const matchNoteInput = document.getElementById("match-note");
const saveMatchButton = document.getElementById("save-match-rating");
const closeMatchModalBtn = document.getElementById("close-match-modal");
const rosterTabButtons = document.querySelectorAll("[data-roster-tab]");
const rosterPages = document.querySelectorAll("[data-roster-page]");

// 比赛阵容相关 DOM 元素
const matchLineupSection = document.getElementById("match-lineup-section");
const matchFormationGrid = document.getElementById("match-formation-grid");
const matchFormationLabel = document.getElementById("match-formation-label");
const matchSubsGrid = document.getElementById("match-subs-grid");
const matchCoachCard = document.getElementById("match-coach-card");

// 球员评分子模态框
const matchPlayerRatingModal = document.getElementById("match-player-rating-modal");
const matchPlayerNameEl = document.getElementById("match-player-name");
const matchPlayerPositionEl = document.getElementById("match-player-position");
const matchPlayerRatingInput = document.getElementById("match-player-rating-input");
const matchPlayerRatingValueEl = document.getElementById("match-player-rating-value");
const matchPlayerNoteEl = document.getElementById("match-player-note");
const saveMatchPlayerRatingBtn = document.getElementById("save-match-player-rating");
const closeMatchPlayerRatingBtn = document.getElementById("close-match-player-rating");

// 教练评分子模态框
const matchCoachRatingModal = document.getElementById("match-coach-rating-modal");
const matchCoachNameEl = document.getElementById("match-coach-name");
const matchCoachRatingInputEl = document.getElementById("match-coach-rating-input");
const matchCoachRatingValueEl = document.getElementById("match-coach-rating-value");
const matchCoachNoteEl = document.getElementById("match-coach-note");
const saveMatchCoachRatingBtn = document.getElementById("save-match-coach-rating");
const closeMatchCoachRatingBtn = document.getElementById("close-match-coach-rating");

// 自选模式替补席和教练
const customSubsGrid = document.getElementById("custom-subs-grid");
const customCoachCard = document.getElementById("custom-coach-card");
const clearSubsBtn = document.getElementById("clear-subs");
const coachesContainer = document.getElementById("coaches");

let currentRatingPlayerId = null;
let currentRatingMatchId = null;
let currentRatingCoachId = null;

// 自选模式的替补和教练状态
let customSubstitutes = []; // 存储替补球员ID
let customCoachId = null; // 存储选中的教练ID

let selectedSlotElement = null;
let selectedPlayerId = null;
let playerAssignments = {};
let playerRatings = {};
let activeFormation = "4-3-3";
const playerDataUrl = new URL("./球员.json", import.meta.url).href;
const squadStatsUrl = new URL("./manutd_2025-26_squad_stats.json", import.meta.url).href;
const matchLineupsUrl = new URL("./比赛阵容.json", import.meta.url).href;
const STORAGE_KEY_RATINGS = "webmanlian:playerRatings:v1";
const STORAGE_KEY_MATCH_RATINGS = "webmanlian:matchRatings:v1";

let matchLineups = {};
let coaches = [];

// 示例赛程：你可以后续替换成真实 2025-26 赛程数据
const matches = [
  {
    id: "mu-2025-08-16-ars",
    date: "2025-08-16",
    competition: "Premier League",
    home: "Manchester United",
    away: "Arsenal",
    status: "played",
    homeScore: 2,
    awayScore: 1,
  },
  {
    id: "mu-2025-09-02-che",
    date: "2025-09-02",
    competition: "Premier League",
    home: "Chelsea",
    away: "Manchester United",
    status: "played",
    homeScore: 1,
    awayScore: 1,
  },
  {
    id: "mu-2025-12-28-liv",
    date: "2025-12-28",
    competition: "Premier League",
    home: "Manchester United",
    away: "Liverpool",
    status: "upcoming",
    homeScore: null,
    awayScore: null,
  },
  {
    id: "mu-2026-01-10-mci",
    date: "2026-01-10",
    competition: "Premier League",
    home: "Manchester City",
    away: "Manchester United",
    status: "upcoming",
    homeScore: null,
    awayScore: null,
  },
];

let selectedMatchId = null;
let matchRatings = {};

const groupByPosition = {
  GK: "goalkeeper",
  DF: "defender",
  MF: "midfielder",
  FW: "attacker",
};

function mapPositionGroup(group) {
  if (!group) return "midfielder";
  return groupByPosition[group] ?? "midfielder";
}

function normalizeAppearances(app) {
  return {
    starts: Number(app?.starts ?? 0),
    subs: Number(app?.subs ?? 0),
    minutes: Number(app?.minutes ?? 0),
  };
}

function normalizeSeasonStats(stats) {
  return {
    goals: Number(stats?.goals ?? 0),
    assists: Number(stats?.assists ?? 0),
    keyPasses: Number(stats?.keyPasses ?? 0),
    tackles: Number(stats?.tackles ?? 0),
    interceptions: Number(stats?.interceptions ?? 0),
    clearances: Number(stats?.clearances ?? 0),
    saves: Number(stats?.saves ?? 0),
    cleanSheets: Number(stats?.cleanSheets ?? 0),
  };
}

function normalizeName(name) {
  return String(name || "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

async function loadSquadStatsOverlay() {
  try {
    const res = await fetch(squadStatsUrl, { cache: "no-store" });
    if (!res.ok) return new Map();
    const data = await res.json();
    if (!Array.isArray(data.players)) return new Map();
    const map = new Map();
    data.players.forEach((p) => {
      const key = normalizeName(p.name);
      if (!key) return;
      const ac = p?.stats?.all_competitions ?? {};
      map.set(key, {
        id: p.player_id,
        name: p.name,
        shirtNumber: p.shirt_number,
        positionGroup: p.position, // GK/DF/MF/FW
        appearances: {
          starts: ac.starts ?? 0,
          subs: ac.sub_appearances ?? 0,
          minutes: ac.minutes ?? 0,
        },
        seasonStats: {
          goals: ac.goals ?? 0,
          assists: ac.assists ?? 0,
          keyPasses: ac.key_passes ?? 0,
          interceptions: ac.interceptions ?? 0,
          clearances: ac.clearances ?? 0,
          saves: ac.saves ?? 0,
        },
      });
    });
    return map;
  } catch (err) {
    console.warn("读取 manutd_2025-26_squad_stats.json 失败，将忽略覆盖数据", err);
    return new Map();
  }
}

async function loadMatchLineups() {
  try {
    const res = await fetch(matchLineupsUrl, { cache: "no-store" });
    if (!res.ok) {
      console.warn("加载比赛阵容数据失败");
      return;
    }
    const data = await res.json();
    matchLineups = data.matchLineups || {};
    coaches = data.coaches || [];
  } catch (err) {
    console.warn("读取比赛阵容数据失败", err);
  }
}

function getCoachById(coachId) {
  return coaches.find((c) => c.id === coachId) || null;
}

async function loadPlayers() {
  try {
    const overlay = await loadSquadStatsOverlay();
    const res = await fetch(playerDataUrl, { cache: "no-store" });
    if (!res.ok) {
      throw new Error(`fetch failed: ${res.status}`);
    }
    const data = await res.json();
    if (!Array.isArray(data.players)) {
      throw new Error("invalid players format");
    }
    players = data.players.map((p) => {
      const o = overlay.get(normalizeName(p.name));
      const mergedAppearances = normalizeAppearances(o?.appearances ?? p.appearances);
      const mergedSeasonStats = normalizeSeasonStats(o?.seasonStats ?? p.seasonStats);
      const mergedGroup = o?.positionGroup ?? p.positionGroup;
      return {
        id: p.id,
        name: p.name,
        positionGroup: mergedGroup,
        position: p.primaryPosition || p.preferredSlots?.[0] || mergedGroup || "未知",
        number: o?.shirtNumber ?? p.shirtNumber ?? "",
        nation: p.nationality ?? "",
        group: mapPositionGroup(mergedGroup),
        appearances: mergedAppearances,
        seasonStats: mergedSeasonStats,
        img: `https://ui-avatars.com/api/?background=0D1B33&color=fff&name=${encodeURIComponent(p.name || "MU")}`,
      };
    });

    // 如果 overlay 里有但 base 名单没有的球员，也追加进来（最小字段）
    const existingNames = new Set(players.map((p) => normalizeName(p.name)));
    overlay.forEach((o) => {
      const key = normalizeName(o.name);
      if (!key || existingNames.has(key)) return;
      players.push({
        id: o.id,
        name: o.name,
        positionGroup: o.positionGroup,
        position: o.positionGroup || "未知",
        number: o.shirtNumber ?? "",
        nation: "",
        group: mapPositionGroup(o.positionGroup),
        appearances: normalizeAppearances(o.appearances),
        seasonStats: normalizeSeasonStats(o.seasonStats),
        img: `https://ui-avatars.com/api/?background=0D1B33&color=fff&name=${encodeURIComponent(o.name || "MU")}`,
      });
    });

    if (!players.length) {
      throw new Error("empty players list");
    }
  } catch (err) {
    console.warn("加载球员列表失败，使用内置示例", err);
    players = fallbackPlayers.map((p) => ({
      ...p,
      appearances: normalizeAppearances(p.appearances),
      seasonStats: normalizeSeasonStats(p.seasonStats),
    }));
  }
}

function loadRatingsFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_RATINGS);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object") {
      playerRatings = parsed;
    }
  } catch (err) {
    console.warn("读取本地评分失败", err);
  }
}

function saveRatingsToStorage() {
  try {
    localStorage.setItem(STORAGE_KEY_RATINGS, JSON.stringify(playerRatings));
  } catch (err) {
    console.warn("保存本地评分失败", err);
  }
}

function loadMatchRatingsFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_MATCH_RATINGS);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object") {
      matchRatings = parsed;
    }
  } catch (err) {
    console.warn("读取本地比赛评价失败", err);
  }
}

function saveMatchRatingsToStorage() {
  try {
    localStorage.setItem(STORAGE_KEY_MATCH_RATINGS, JSON.stringify(matchRatings));
  } catch (err) {
    console.warn("保存本地比赛评价失败", err);
  }
}

function formatRating(rating) {
  const num = Number(rating);
  if (Number.isNaN(num)) return "未评分";
  // 评分显示：6/10 或 6.5/10
  const txt = Number.isInteger(num) ? `${num}` : `${num.toFixed(1)}`;
  return `${txt}/10`;
}

function renderStatsBadges(player) {
  const app = player.appearances ?? { starts: 0, subs: 0, minutes: 0 };
  const stats = player.seasonStats ?? {};
  const badges = [`首发 ${app.starts}`, `替补 ${app.subs}`, `分钟 ${app.minutes}`];

  if (player.group === "goalkeeper") {
    badges.push(`扑救 ${stats.saves ?? 0}`);
    badges.push(`零封 ${stats.cleanSheets ?? 0}`);
  } else if (player.group === "defender") {
    badges.push(`拦截 ${stats.interceptions ?? 0}`);
    badges.push(`解围 ${stats.clearances ?? 0}`);
  } else {
    // MF / FW
    badges.push(`进球 ${stats.goals ?? 0}`);
    badges.push(`助攻 ${stats.assists ?? 0}`);
    badges.push(`关键传球 ${stats.keyPasses ?? 0}`);
  }

  return badges
    .map((t) => `<span class="stat-pill">${t}</span>`)
    .join("");
}

function getMatchResultClass(match) {
  if (match.status !== "played") return "";
  const isHome = match.home === "Manchester United";
  const mu = isHome ? match.homeScore : match.awayScore;
  const opp = isHome ? match.awayScore : match.homeScore;
  if (mu > opp) return "result-win";
  if (mu < opp) return "result-loss";
  return "result-draw";
}

function renderMatchCard(match) {
  const card = document.createElement("div");
  card.className = `match-card ${getMatchResultClass(match)}`.trim();
  card.dataset.matchId = match.id;
  const scoreText =
    match.status === "played" ? `${match.homeScore}-${match.awayScore}` : "未开始";
  const rating = matchRatings[match.id]?.rating;
  const ratingText = rating ? `评分 ${formatRating(rating)}` : "未评分";
  card.innerHTML = `
    <div class="match-top">
      <span class="match-competition">${match.competition}</span>
      <span class="match-date">${match.date}</span>
    </div>
    <div class="match-fixture">
      <span class="match-team home">${match.home}</span>
      <span class="match-score">${scoreText}</span>
      <span class="match-team away">${match.away}</span>
    </div>
    <div class="match-footer">
      <span class="match-status">${match.status === "played" ? "已结束" : "未开始"}</span>
      <span class="match-rating">${ratingText}</span>
    </div>
  `;
  card.addEventListener("click", () => openMatchModal(match));
  return card;
}

function renderMatches() {
  if (!matchListEl) return;
  matchListEl.innerHTML = "";
  matches.forEach((m) => matchListEl.appendChild(renderMatchCard(m)));
}

function createPlayerCard(player) {
  const card = document.createElement("div");
  card.className = "roster-card";
  card.draggable = true;
  card.dataset.playerId = player.id;
  card.innerHTML = `
    <img src="${player.img}" alt="${player.name}" />
    <div>
      <strong>${player.name}</strong>
      <span>${player.position} · #${player.number}</span>
      <div class="roster-stats">${renderStatsBadges(player)}</div>
    </div>
  `;

  card.addEventListener("dragstart", (event) => {
    event.dataTransfer.setData("text/plain", player.id);
    event.dataTransfer.effectAllowed = "copy";
  });
  card.addEventListener("dragend", () => {
    card.classList.remove("is-dragging");
  });
  return card;
}

function populateRoster() {
  Object.values(rosterContainers).forEach((container) => (container.innerHTML = ""));

  players.forEach((player) => {
    const targetZone = rosterContainers[player.group] ?? rosterContainers.defender;
    targetZone.appendChild(createPlayerCard(player));
  });

  // 填充教练库
  populateCoaches();
}

// ========== 教练库填充 ==========
function populateCoaches() {
  if (!coachesContainer) return;
  coachesContainer.innerHTML = "";

  coaches.forEach((coach) => {
    const card = createCoachCard(coach);
    coachesContainer.appendChild(card);
  });
}

function createCoachCard(coach) {
  const card = document.createElement("div");
  card.className = "roster-card coach-card-roster";
  card.draggable = true;
  card.dataset.coachId = coach.id;
  card.innerHTML = `
    <div class="coach-avatar" style="width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:center;font-size:20px;border:1px solid rgba(255,255,255,0.15);">&#128100;</div>
    <div>
      <strong>${coach.name}</strong>
      <span>主教练</span>
    </div>
  `;

  card.addEventListener("dragstart", (event) => {
    event.dataTransfer.setData("text/plain", `coach:${coach.id}`);
    event.dataTransfer.effectAllowed = "copy";
  });

  return card;
}

// ========== 自选模式替补席功能 ==========
function initCustomSubsDropzone() {
  if (!customSubsGrid) return;

  customSubsGrid.addEventListener("dragover", (event) => {
    event.preventDefault();
    customSubsGrid.classList.add("drag-over");
  });

  customSubsGrid.addEventListener("dragleave", () => {
    customSubsGrid.classList.remove("drag-over");
  });

  customSubsGrid.addEventListener("drop", (event) => {
    event.preventDefault();
    customSubsGrid.classList.remove("drag-over");
    const data = event.dataTransfer.getData("text/plain");

    // 不接受教练
    if (data.startsWith("coach:")) return;

    const playerId = data;
    // 检查是否已在替补席
    if (customSubstitutes.includes(playerId)) return;
    // 检查是否已在首发阵容
    if (Object.values(playerAssignments).includes(playerId)) return;

    // 添加到替补席
    customSubstitutes.push(playerId);
    renderCustomSubstitutes();
  });
}

function renderCustomSubstitutes() {
  if (!customSubsGrid) return;
  customSubsGrid.innerHTML = "";

  if (customSubstitutes.length === 0) {
    customSubsGrid.innerHTML = '<span class="coach-placeholder">拖放球员到此处添加替补</span>';
    return;
  }

  customSubstitutes.forEach((playerId) => {
    const player = players.find((p) => p.id === playerId);
    if (!player) return;

    const card = document.createElement("div");
    card.className = "custom-sub-card";
    card.dataset.playerId = playerId;

    const ratingRecord = playerRatings[playerId];

    card.innerHTML = `
      <button class="sub-remove" aria-label="移除替补">×</button>
      <img src="${player.img}" alt="${player.name}" />
      <div class="sub-info">
        <span class="sub-name">${player.name}</span>
        <span class="sub-position">${player.position}</span>
        ${ratingRecord ? `<span class="sub-rating-badge">${formatRating(ratingRecord.rating)}</span>` : ""}
      </div>
    `;

    // 点击卡片打开评分
    card.addEventListener("click", (e) => {
      if (e.target.classList.contains("sub-remove")) return;
      openSubRatingModal(player);
    });

    // 移除按钮
    const removeBtn = card.querySelector(".sub-remove");
    removeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      customSubstitutes = customSubstitutes.filter((id) => id !== playerId);
      renderCustomSubstitutes();
    });

    customSubsGrid.appendChild(card);
  });
}

function openSubRatingModal(player) {
  if (!player) return;
  modal.classList.add("active");
  selectedPlayerId = player.id;
  selectedSlotElement = null; // 替补没有slot
  modalName.textContent = player.name;
  modalPosition.textContent = `${player.position} · 替补`;
  const ratingData = playerRatings[player.id] ?? { rating: 6, note: "" };
  ratingInput.value = ratingData.rating;
  ratingValue.textContent = formatRating(ratingData.rating);
  noteInput.value = ratingData.note;
}

function clearCustomSubstitutes() {
  customSubstitutes = [];
  renderCustomSubstitutes();
}

// ========== 自选模式教练功能 ==========
function initCustomCoachDropzone() {
  if (!customCoachCard) return;

  customCoachCard.addEventListener("dragover", (event) => {
    event.preventDefault();
    customCoachCard.classList.add("drag-over");
  });

  customCoachCard.addEventListener("dragleave", () => {
    customCoachCard.classList.remove("drag-over");
  });

  customCoachCard.addEventListener("drop", (event) => {
    event.preventDefault();
    customCoachCard.classList.remove("drag-over");
    const data = event.dataTransfer.getData("text/plain");

    // 只接受教练
    if (!data.startsWith("coach:")) return;

    const coachId = data.replace("coach:", "");
    customCoachId = coachId;
    renderCustomCoach();
  });
}

function renderCustomCoach() {
  if (!customCoachCard) return;

  if (!customCoachId) {
    customCoachCard.classList.remove("has-coach");
    customCoachCard.innerHTML = '<span class="coach-placeholder">拖放教练到此处</span>';
    return;
  }

  const coach = getCoachById(customCoachId);
  if (!coach) {
    customCoachCard.classList.remove("has-coach");
    customCoachCard.innerHTML = '<span class="coach-placeholder">拖放教练到此处</span>';
    return;
  }

  customCoachCard.classList.add("has-coach");
  customCoachCard.style.position = "relative";

  const coachRating = playerRatings[`coach:${coach.id}`];

  customCoachCard.innerHTML = `
    <button class="coach-remove" aria-label="移除教练">×</button>
    <div class="coach-avatar">&#128100;</div>
    <div class="coach-info">
      <div class="coach-name">${coach.name}</div>
      <div class="coach-rating-display">${coachRating ? formatRating(coachRating.rating) : "未评分"}</div>
    </div>
  `;

  // 点击卡片打开评分
  customCoachCard.onclick = (e) => {
    if (e.target.classList.contains("coach-remove")) return;
    openCustomCoachRatingModal(coach);
  };

  // 移除按钮
  const removeBtn = customCoachCard.querySelector(".coach-remove");
  removeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    customCoachId = null;
    renderCustomCoach();
  });
}

function openCustomCoachRatingModal(coach) {
  if (!matchCoachRatingModal || !coach) return;

  currentRatingCoachId = coach.id;
  currentRatingMatchId = null; // 自选模式没有matchId

  matchCoachNameEl.textContent = coach.name;

  // 加载已有评分（使用特殊key）
  const existing = playerRatings[`coach:${coach.id}`] || { rating: 6, note: "" };
  matchCoachRatingInputEl.value = existing.rating;
  matchCoachRatingValueEl.textContent = formatRating(existing.rating);
  matchCoachNoteEl.value = existing.note;

  matchCoachRatingModal.classList.add("active");
}

function setRosterTab(tabKey) {
  rosterTabButtons.forEach((btn) => {
    const isActive = btn.dataset.rosterTab === tabKey;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", isActive ? "true" : "false");
  });
  rosterPages.forEach((page) => {
    page.classList.toggle("active", page.dataset.rosterPage === tabKey);
  });
}

function createSlotElement(slot) {
  const slotEl = document.createElement("div");
  slotEl.className = "formation-slot";
  slotEl.dataset.position = slot.id;
  slotEl.dataset.role = slot.role;
  slotEl.dataset.label = slot.label;
  if (slot.x && slot.y) {
    slotEl.style.left = `${slot.x}%`;
    slotEl.style.top = `${slot.y}%`;
  }
  slotEl.innerHTML = `
    <span class="slot-name">${slot.label}</span>
    <span class="slot-identifier">${slot.id}</span>
    <span class="slot-detail">等待球员</span>
  `;

  slotEl.addEventListener("dragover", (event) => {
    event.preventDefault();
    slotEl.classList.add("slot-hover");
  });

  slotEl.addEventListener("dragleave", () => slotEl.classList.remove("slot-hover"));

  slotEl.addEventListener("drop", (event) => {
    event.preventDefault();
    slotEl.classList.remove("slot-hover");
    const playerId = event.dataTransfer.getData("text/plain");
    const player = players.find((item) => item.id === playerId);
    if (player) {
      assignPlayerToSlot(slotEl, player);
    }
  });

  slotEl.addEventListener("click", () => {
    const playerId = slotEl.dataset.playerId;
    if (!playerId) {
      return;
    }
    const player = players.find((item) => item.id === playerId);
    openRatingModal(player, slotEl);
  });

  return slotEl;
}

function assignPlayerToSlot(slotEl, player) {
  playerAssignments[slotEl.dataset.position] = player.id;
  slotEl.dataset.playerId = player.id;
  slotEl.classList.add("occupied");
  const ratingRecord = playerRatings[player.id];
  slotEl.innerHTML = `
    <button class="slot-remove" aria-label="移除球员" data-remove="true">×</button>
    <div class="slot-player">
      <img src="${player.img}" alt="${player.name}" />
      <strong>${player.name}</strong>
      <span>${player.position} · ${player.nation}</span>
    </div>
    <span class="slot-detail">${ratingRecord ? `评分 ${formatRating(ratingRecord.rating)}` : "未评分"}</span>
  `;

  const removeBtn = slotEl.querySelector("[data-remove]");
  if (removeBtn) {
    removeBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      clearSlot(slotEl);
    });
  }
}

function clearSlot(slotEl) {
  if (!slotEl || !slotEl.dataset) return;
  delete playerAssignments[slotEl.dataset.position];
  delete slotEl.dataset.playerId;
  slotEl.classList.remove("occupied");
  const label = slotEl.dataset.label || slotEl.dataset.position;
  slotEl.innerHTML = `
    <span class="slot-name">${label}</span>
    <span class="slot-identifier">${slotEl.dataset.position}</span>
    <span class="slot-detail">等待球员</span>
  `;
}

function openRatingModal(player, slotEl) {
  if (!player) return;
  modal.classList.add("active");
  selectedPlayerId = player.id;
  selectedSlotElement = slotEl;
  modalName.textContent = player.name;
  modalPosition.textContent = `${player.position} · ${slotEl.dataset.position}`;
  const ratingData = playerRatings[player.id] ?? { rating: 6, note: "" };
  ratingInput.value = ratingData.rating;
  ratingValue.textContent = formatRating(ratingData.rating);
  noteInput.value = ratingData.note;
}

function closeModal() {
  modal.classList.remove("active");
  selectedSlotElement = null;
  selectedPlayerId = null;
}

function openMatchModal(match) {
  if (!matchModal || !match) return;
  matchModal.classList.add("active");
  selectedMatchId = match.id;
  matchModalTitle.textContent = `${match.home} vs ${match.away}`;
  matchModalMeta.textContent = `${match.competition} · ${match.date} · ${
    match.status === "played" ? "已结束" : "未开始"
  }`;
  const data = matchRatings[match.id] ?? { rating: 6, note: "" };
  matchRatingInput.value = data.rating;
  matchRatingValue.textContent = formatRating(data.rating);
  matchNoteInput.value = data.note || "";

  // 渲染比赛阵容
  renderMatchLineup(match.id);
}

function closeMatchModal() {
  if (!matchModal) return;
  matchModal.classList.remove("active");
  selectedMatchId = null;
}

// ========== 比赛阵容渲染 ==========

function renderMatchLineup(matchId) {
  const lineup = matchLineups[matchId];
  if (!lineup || !matchLineupSection) {
    if (matchLineupSection) {
      matchLineupSection.style.display = "none";
    }
    return;
  }

  matchLineupSection.style.display = "block";

  // 渲染首发阵型
  renderMatchFormation(lineup.formation, lineup.starters, matchId);

  // 渲染替补席
  renderMatchSubstitutes(lineup.substitutes, matchId);

  // 渲染教练
  const coach = getCoachById(lineup.coachId);
  renderMatchCoach(coach, matchId);
}

function renderMatchFormation(formationName, starters, matchId) {
  if (!matchFormationGrid) return;

  const template = formationTemplates[formationName] || [];
  matchFormationGrid.innerHTML = "";

  if (matchFormationLabel) {
    matchFormationLabel.textContent = formationName;
  }

  template.forEach((slot) => {
    const playerId = starters[slot.id];
    const player = players.find((p) => p.id === playerId);

    // 使用和自选模式相同的 formation-slot 样式
    const slotEl = document.createElement("div");
    slotEl.className = "formation-slot";
    slotEl.dataset.position = slot.id;
    slotEl.dataset.role = slot.role;
    slotEl.dataset.label = slot.label;
    slotEl.style.left = `${slot.x}%`;
    slotEl.style.top = `${slot.y}%`;

    // 检查是否已有评分
    const matchData = matchRatings[matchId];
    const playerRating = matchData?.playerRatings?.[playerId];

    if (player) {
      // 已分配球员 - 使用occupied样式
      slotEl.classList.add("occupied");
      if (playerRating) {
        slotEl.classList.add("has-rating");
      }
      slotEl.innerHTML = `
        <div class="slot-player">
          <img src="${player.img}" alt="${player.name}" />
          <strong>${player.name}</strong>
          <span>${player.position} · ${player.nation}</span>
        </div>
        <span class="slot-detail">${playerRating ? `评分 ${formatRating(playerRating.rating)}` : "未评分"}</span>
      `;
      slotEl.addEventListener("click", () => {
        openMatchPlayerRatingModal(player, slot.label, matchId);
      });
    } else {
      // 空位置
      slotEl.innerHTML = `
        <span class="slot-name">${slot.label}</span>
        <span class="slot-identifier">${slot.id}</span>
        <span class="slot-detail">无球员</span>
      `;
    }

    matchFormationGrid.appendChild(slotEl);
  });
}

function renderMatchSubstitutes(substitutes, matchId) {
  if (!matchSubsGrid) return;

  matchSubsGrid.innerHTML = "";

  substitutes.forEach((playerId) => {
    const player = players.find((p) => p.id === playerId);
    if (!player) return;

    const card = document.createElement("div");
    card.className = "match-sub-card";

    // 检查是否已有评分
    const matchData = matchRatings[matchId];
    const playerRating = matchData?.playerRatings?.[playerId];
    if (playerRating) {
      card.classList.add("has-rating");
    }

    card.innerHTML = `
      <img src="${player.img}" alt="${player.name}" />
      <div class="sub-info">
        <span class="sub-name">${player.name}</span>
        <span class="sub-position">${player.position}</span>
        ${playerRating ? `<span class="sub-rating">${formatRating(playerRating.rating)}</span>` : ""}
      </div>
    `;

    card.addEventListener("click", () => {
      openMatchPlayerRatingModal(player, "替补", matchId);
    });

    matchSubsGrid.appendChild(card);
  });
}

function renderMatchCoach(coach, matchId) {
  if (!matchCoachCard || !coach) {
    if (matchCoachCard) {
      matchCoachCard.innerHTML = "<span>无教练信息</span>";
    }
    return;
  }

  // 检查是否已有评分
  const matchData = matchRatings[matchId];
  const coachRating = matchData?.coachRating;
  if (coachRating) {
    matchCoachCard.classList.add("has-rating");
  } else {
    matchCoachCard.classList.remove("has-rating");
  }

  matchCoachCard.innerHTML = `
    <div class="coach-avatar">&#128100;</div>
    <div class="coach-info">
      <div class="coach-name">${coach.name}</div>
      <div class="coach-rating-display">${coachRating ? formatRating(coachRating.rating) : "未评分"}</div>
    </div>
  `;

  matchCoachCard.onclick = () => {
    openMatchCoachRatingModal(coach, matchId);
  };
}

// ========== 球员评分子模态框 ==========

function openMatchPlayerRatingModal(player, position, matchId) {
  if (!matchPlayerRatingModal || !player) return;

  currentRatingPlayerId = player.id;
  currentRatingMatchId = matchId;

  matchPlayerNameEl.textContent = player.name;
  matchPlayerPositionEl.textContent = `${player.position} · ${position}`;

  // 加载已有评分
  const matchData = matchRatings[matchId];
  const existing = matchData?.playerRatings?.[player.id] || { rating: 6, note: "" };
  matchPlayerRatingInput.value = existing.rating;
  matchPlayerRatingValueEl.textContent = formatRating(existing.rating);
  matchPlayerNoteEl.value = existing.note;

  matchPlayerRatingModal.classList.add("active");
}

function closeMatchPlayerRatingModal() {
  if (!matchPlayerRatingModal) return;
  matchPlayerRatingModal.classList.remove("active");
  currentRatingPlayerId = null;
  currentRatingMatchId = null;
}

function saveMatchPlayerRating() {
  if (!currentRatingPlayerId || !currentRatingMatchId) return;

  // 确保 matchRatings 结构存在
  if (!matchRatings[currentRatingMatchId]) {
    matchRatings[currentRatingMatchId] = { rating: 6, note: "", playerRatings: {}, coachRating: null };
  }
  if (!matchRatings[currentRatingMatchId].playerRatings) {
    matchRatings[currentRatingMatchId].playerRatings = {};
  }

  matchRatings[currentRatingMatchId].playerRatings[currentRatingPlayerId] = {
    rating: Number(matchPlayerRatingInput.value),
    note: matchPlayerNoteEl.value,
  };

  saveMatchRatingsToStorage();

  // 刷新阵容显示
  renderMatchLineup(currentRatingMatchId);

  closeMatchPlayerRatingModal();
}

// ========== 教练评分子模态框 ==========

function openMatchCoachRatingModal(coach, matchId) {
  if (!matchCoachRatingModal || !coach) return;

  currentRatingCoachId = coach.id;
  currentRatingMatchId = matchId;

  matchCoachNameEl.textContent = coach.name;

  // 加载已有评分
  const matchData = matchRatings[matchId];
  const existing = matchData?.coachRating || { rating: 6, note: "" };
  matchCoachRatingInputEl.value = existing.rating;
  matchCoachRatingValueEl.textContent = formatRating(existing.rating);
  matchCoachNoteEl.value = existing.note;

  matchCoachRatingModal.classList.add("active");
}

function closeMatchCoachRatingModal() {
  if (!matchCoachRatingModal) return;
  matchCoachRatingModal.classList.remove("active");
  currentRatingCoachId = null;
  currentRatingMatchId = null;
}

function saveMatchCoachRating() {
  if (!currentRatingCoachId) return;

  // 自选模式：保存到playerRatings（使用特殊key）
  if (!currentRatingMatchId) {
    playerRatings[`coach:${currentRatingCoachId}`] = {
      rating: Number(matchCoachRatingInputEl.value),
      note: matchCoachNoteEl.value,
    };
    saveRatingsToStorage();
    renderCustomCoach();
    closeMatchCoachRatingModal();
    return;
  }

  // 比赛模式
  // 确保 matchRatings 结构存在
  if (!matchRatings[currentRatingMatchId]) {
    matchRatings[currentRatingMatchId] = { rating: 6, note: "", playerRatings: {}, coachRating: null };
  }

  matchRatings[currentRatingMatchId].coachRating = {
    rating: Number(matchCoachRatingInputEl.value),
    note: matchCoachNoteEl.value,
  };

  saveMatchRatingsToStorage();

  // 刷新教练显示
  const lineup = matchLineups[currentRatingMatchId];
  if (lineup) {
    const coach = getCoachById(lineup.coachId);
    renderMatchCoach(coach, currentRatingMatchId);
  }

  closeMatchCoachRatingModal();
}

function renderFormation(name) {
  activeFormation = name;
  currentFormationLabel.textContent = name;
  formationButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.formation === name);
  });

  const template = formationTemplates[name] ?? [];
  const validPositions = template.map((slot) => slot.id);
  Object.keys(playerAssignments).forEach((assignedSlot) => {
    if (!validPositions.includes(assignedSlot)) {
      delete playerAssignments[assignedSlot];
    }
  });

  formationGrid.innerHTML = "";
  template.forEach((slot) => {
    const slotEl = createSlotElement(slot);
    const assignedPlayerId = playerAssignments[slot.id];
    if (assignedPlayerId) {
      const player = players.find((item) => item.id === assignedPlayerId);
      if (player) {
        assignPlayerToSlot(slotEl, player);
      }
    }
    formationGrid.appendChild(slotEl);
  });
}

function clearAllAssignments() {
  playerAssignments = {};
  Array.from(formationGrid.children).forEach((slotEl) => clearSlot(slotEl));
  // 同时清空替补席和教练
  customSubstitutes = [];
  customCoachId = null;
  renderCustomSubstitutes();
  renderCustomCoach();
}

async function initThreeScene() {
  const canvas = document.getElementById("three-canvas");
  if (!canvas) return;

  // 动态加载 three.js，离线或被拦截时优雅降级
  try {
    if (!THREERef) {
      const mod = await import("https://cdn.jsdelivr.net/npm/three@0.154.0/build/three.module.js");
      THREERef = mod;
    }
  } catch (err) {
    console.warn("three.js 加载失败，跳过 3D 背景", err);
    return;
  }

  const THREE = THREERef;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.set(0, 4, 28);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const floorGeometry = new THREE.PlaneGeometry(40, 20, 60, 20);
  const floorMaterial = new THREE.MeshBasicMaterial({
    color: 0x0d1b33,
    wireframe: true,
    transparent: true,
    opacity: 0.35,
  });
  const floorMesh = new THREE.Mesh(floorGeometry, floorMaterial);
  floorMesh.rotation.x = -Math.PI / 2;
  floorMesh.position.y = -4;
  scene.add(floorMesh);

  const light = new THREE.PointLight(0xff4b4b, 1.5, 120);
  light.position.set(0, 10, 20);
  scene.add(light);

  const particleCount = 200;
  const particleGeometry = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i += 1) {
    positions[i * 3 + 0] = (Math.random() - 0.5) * 60;
    positions[i * 3 + 1] = Math.random() * 15;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 60;
  }
  particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const particleMaterial = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.25,
    transparent: true,
    opacity: 0.6,
  });
  const particles = new THREE.Points(particleGeometry, particleMaterial);
  scene.add(particles);

  const clock = new THREE.Clock();

  function onResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }

  function animate() {
    const elapsed = clock.getElapsedTime();
    particles.rotation.y = elapsed * 0.04;
    camera.position.x = Math.sin(elapsed * 0.18) * 2.3;
    camera.position.z = 28 + Math.sin(elapsed * 0.25) * 1.2;
    camera.lookAt(0, -2, 0);
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }

  window.addEventListener("resize", onResize);
  animate();
}

formationButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.dataset.formation === activeFormation) return;
    renderFormation(btn.dataset.formation);
  });
});

ratingInput.addEventListener("input", () => {
  ratingValue.textContent = formatRating(ratingInput.value);
});

saveButton.addEventListener("click", () => {
  if (!selectedPlayerId) {
    return;
  }
  playerRatings[selectedPlayerId] = {
    rating: Number(ratingInput.value),
    note: noteInput.value,
  };
  saveRatingsToStorage();
  const player = players.find((item) => item.id === selectedPlayerId);

  // 如果有slot则更新阵容显示
  if (selectedSlotElement) {
    assignPlayerToSlot(selectedSlotElement, player);
  }

  // 刷新替补席显示（如果球员在替补席中）
  if (customSubstitutes.includes(selectedPlayerId)) {
    renderCustomSubstitutes();
  }

  closeModal();
});

closeModalBtn.addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

matchRatingInput?.addEventListener("input", () => {
  matchRatingValue.textContent = formatRating(matchRatingInput.value);
});

saveMatchButton?.addEventListener("click", () => {
  if (!selectedMatchId) return;
  // 保留现有的球员评分和教练评分
  const existing = matchRatings[selectedMatchId] || {};
  matchRatings[selectedMatchId] = {
    ...existing,
    rating: Number(matchRatingInput.value),
    note: matchNoteInput.value,
  };
  saveMatchRatingsToStorage();
  renderMatches();
  closeMatchModal();
});

closeMatchModalBtn?.addEventListener("click", closeMatchModal);

matchModal?.addEventListener("click", (event) => {
  if (event.target === matchModal) closeMatchModal();
});

// 球员评分子模态框事件
matchPlayerRatingInput?.addEventListener("input", () => {
  matchPlayerRatingValueEl.textContent = formatRating(matchPlayerRatingInput.value);
});

saveMatchPlayerRatingBtn?.addEventListener("click", saveMatchPlayerRating);

closeMatchPlayerRatingBtn?.addEventListener("click", closeMatchPlayerRatingModal);

matchPlayerRatingModal?.addEventListener("click", (event) => {
  if (event.target === matchPlayerRatingModal) closeMatchPlayerRatingModal();
});

// 教练评分子模态框事件
matchCoachRatingInputEl?.addEventListener("input", () => {
  matchCoachRatingValueEl.textContent = formatRating(matchCoachRatingInputEl.value);
});

saveMatchCoachRatingBtn?.addEventListener("click", saveMatchCoachRating);

closeMatchCoachRatingBtn?.addEventListener("click", closeMatchCoachRatingModal);

matchCoachRatingModal?.addEventListener("click", (event) => {
  if (event.target === matchCoachRatingModal) closeMatchCoachRatingModal();
});

if (clearButton) {
  clearButton.addEventListener("click", () => {
    clearAllAssignments();
  });
}

if (clearSubsBtn) {
  clearSubsBtn.addEventListener("click", () => {
    clearCustomSubstitutes();
  });
}

rosterTabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    setRosterTab(btn.dataset.rosterTab);
  });
});

async function startApp() {
  await loadPlayers();
  await loadMatchLineups();
  loadRatingsFromStorage();
  loadMatchRatingsFromStorage();
  populateRoster();
  setRosterTab("attacker");
  renderFormation(activeFormation);
  renderMatches();

  // 初始化自选模式的替补席和教练拖放区域
  initCustomSubsDropzone();
  initCustomCoachDropzone();
  renderCustomSubstitutes();
  renderCustomCoach();

  initThreeScene();
}

startApp();

