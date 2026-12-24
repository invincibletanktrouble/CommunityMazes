// === 1. APNI SUPABASE KEY YAHAN PASTE KAREIN ===
const SUPABASE_URL = "https://wofiryhopyfcupdkwyec.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_iA3GdEtzS0JwqHzyz_MW0A_hWyUCR4L";

const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// === 2. EXACT TANKTROUBLE CUSTOM_MAZE CONSTANTS ===
const TT_COLOURS = [
  13487565, 8421504, 4013373, 1052688, 8522298,
  15078442, 16740352, 16770586, 7657994, 1024020,
  45982, 1627391, 1015034, 662666, 7151560,
  13385960, 16744644, 9653273, 13807192, 5664262,
];
const MAZE_TILE_SIZE = 200;
const MAZE_WALL_WIDTH = 16;
const FLOOR_COLOUR_LIGHTNESS = 0.5;
const WALL_COLOUR_BRIGHTNESS = 0.8;
const THUMBNAIL_MARGIN = 0.25;

const LIKED_KEY = "tt_gallery_liked_ids";
const REPORTED_KEY = "tt_gallery_reported_ids";
const THEME_KEY = "tt_gallery_theme";
const LATEST_LIMIT = 4;

let allMazes = [];
let allReports = [];
let activeCategory = "ALL";
let adminSession = null;
let reportsVisible = false;
let pendingReportMaze = null;
let activeShareMaze = null;
let activeShareParsed = null;

// === THEME TOGGLE ===
const themeToggleBtn = document.getElementById("themeToggleBtn");

function applyTheme(theme) {
  const mode = theme === "light" ? "light" : "dark";
  document.documentElement.dataset.theme = mode;
  themeToggleBtn.textContent = mode === "dark" ? "☀ Light" : "☾ Dark";
  try { localStorage.setItem(THEME_KEY, mode); } catch {}
}

applyTheme(localStorage.getItem(THEME_KEY) || "dark");
themeToggleBtn.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
});

// === UTF-8 SAFE TTMAZE1 DECODER ===
function fromBase64(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

function parseMazeCode(raw) {
  const trimmed = (raw || "").trim();
  if (!trimmed.startsWith("TTMAZE1:")) {
    throw new Error("Code must start with TTMAZE1:");
  }
  const jsonStr = fromBase64(trimmed.slice("TTMAZE1:".length).trim());
  const parsed = JSON.parse(jsonStr);
  const tiles = parsed?.data?.tiles;
  if (!Array.isArray(tiles) || tiles.length === 0 || !Array.isArray(tiles[0])) {
    throw new Error("Invalid maze tile data");
  }
  return { raw: trimmed, parsed };
}

// === EXACT TANKTROUBLE CANVAS RENDERER ===
function mapChannels(colourId, fn) {
  const base = TT_COLOURS[(colourId || 1) - 1] ?? TT_COLOURS[0];
  const r = Math.min(255, Math.max(0, Math.round(fn((base >> 16) & 255))));
  const g = Math.min(255, Math.max(0, Math.round(fn((base >> 8) & 255))));
  const b = Math.min(255, Math.max(0, Math.round(fn(base & 255))));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
}

function getFloorCss(colourId) {
  return mapChannels(colourId, (c) => c + (255 - c) * FLOOR_COLOUR_LIGHTNESS);
}

function getWallCss(colourId) {
  return mapChannels(colourId, (c) => c * WALL_COLOUR_BRIGHTNESS);
}

function isTilePresent(tiles, x, y) {
  return x >= 0 && x < tiles.length && y >= 0 && y < tiles[0].length && tiles[x]?.[y]?.[0] === 1;
}

function hasTopWall(tiles, x, y) {
  const cur = isTilePresent(tiles, x, y);
  const up = isTilePresent(tiles, x, y - 1);
  return cur !== up || (cur && tiles[x]?.[y]?.[1] === 1);
}

function hasLeftWall(tiles, x, y) {
  const cur = isTilePresent(tiles, x, y);
  const left = isTilePresent(tiles, x - 1, y);
  return cur !== left || (cur && tiles[x]?.[y]?.[2] === 1);
}

function drawSpawn(ctx, type, x, y) {
  ctx.save();
  ctx.translate(x + 0.5, y + 0.5);
  if (type === "tank") {
    ctx.fillStyle = "#2563eb";
    ctx.fillRect(-0.22, -0.18, 0.44, 0.36);
    ctx.fillStyle = "#93c5fd";
    ctx.fillRect(-0.04, -0.32, 0.08, 0.24);
  } else {
    ctx.fillStyle = "#2563eb";
    ctx.fillRect(-0.18, -0.18, 0.36, 0.36);
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 0.04;
    ctx.strokeRect(-0.14, -0.14, 0.28, 0.28);
  }
  ctx.restore();
}

function renderMaze(canvas, mazeObj) {
  const data = mazeObj?.data;
  const tiles = data?.tiles;
  if (!Array.isArray(tiles) || !tiles.length || !Array.isArray(tiles[0])) return;

  const ctx = canvas.getContext("2d");
  const cols = tiles.length;
  const rows = tiles[0].length;
  const margin = 2 * THUMBNAIL_MARGIN;
  const scale = Math.min(canvas.width / (cols + margin), canvas.height / (rows + margin));

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(scale, 0, 0, scale, (canvas.width - cols * scale) / 2, (canvas.height - rows * scale) / 2);

  const colours = Array.isArray(data.colours) ? data.colours : [];
  const overlap = 1 / scale;

  for (let x = 0; x < cols; x++) {
    for (let y = 0; y < rows; y++) {
      if (!isTilePresent(tiles, x, y)) continue;
      const dx = isTilePresent(tiles, x + 1, y) ? overlap : 0;
      const dy = isTilePresent(tiles, x, y + 1) ? overlap : 0;
      const cid = colours[x]?.[y]?.[0] || 1;
      ctx.fillStyle = getFloorCss(cid);
      ctx.fillRect(x, y, 1 + dx, 1 + dy);
    }
  }

  if (Array.isArray(data.tankSpawns)) {
    for (const sp of data.tankSpawns) {
      if (typeof sp?.x === "number" && typeof sp?.y === "number") drawSpawn(ctx, "tank", sp.x, sp.y);
    }
  }
  if (Array.isArray(data.crateSpawns)) {
    for (const sp of data.crateSpawns) {
      if (typeof sp?.x === "number" && typeof sp?.y === "number") drawSpawn(ctx, "crate", sp.x, sp.y);
    }
  }

  const r = MAZE_WALL_WIDTH / MAZE_TILE_SIZE / 2;
  for (let x = 0; x <= cols; x++) {
    for (let y = 0; y <= rows; y++) {
      if (x < cols && hasTopWall(tiles, x, y)) {
        const cid = colours[x]?.[y]?.[1] || colours[x]?.[y]?.[0] || colours[x]?.[y - 1]?.[0] || 1;
        ctx.fillStyle = getWallCss(cid);
        ctx.fillRect(x - r, y - r, 1 + 2 * r, 2 * r);
      }
      if (y < rows && hasLeftWall(tiles, x, y)) {
        const cid = colours[x]?.[y]?.[2] || colours[x]?.[y]?.[0] || colours[x - 1]?.[y]?.[0] || 1;
        ctx.fillStyle = getWallCss(cid);
        ctx.fillRect(x - r, y - r, 2 * r, 1 + 2 * r);
      }
    }
  }

  ctx.setTransform(1, 0, 0, 1, 0, 0);
}

// === STORAGE, LINKS & HELPERS ===
function getIdSet(key) {
  try {
    return new Set(JSON.parse(localStorage.getItem(key) || "[]"));
  } catch {
    return new Set();
  }
}

function saveIdSet(key, set) {
  localStorage.setItem(key, JSON.stringify([...set]));
}

async function copyText(str, okMsg) {
  try {
    await navigator.clipboard.writeText(str);
    showToast(okMsg);
  } catch {
    showToast("Copy failed — select and copy manually", true);
  }
}

function showToast(msg, isErr = false) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.toggle("is-err", isErr);
  el.classList.remove("hidden");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add("hidden"), 2600);
}

function getMazeDirectLink(mazeId) {
  const url = new URL(window.location.href);
  url.search = "";
  url.hash = "";
  url.searchParams.set("maze", mazeId);
  return url.toString();
}

function getMazeMetaInfo(parsedObj) {
  if (!parsedObj?.data?.tiles) return "";
  const w = parsedObj.data.tiles.length;
  const h = parsedObj.data.tiles[0].length;
  const tanks = parsedObj.data.tankSpawns?.length || 0;
  const crates = parsedObj.data.crateSpawns?.length || 0;
  return `${w}×${h} • ${tanks}T • ${crates}C`;
}

function buildForumThreadText(maze, parsedObj) {
  const link = getMazeDirectLink(maze.id);
  const info = getMazeMetaInfo(parsedObj);
  const typeLine = info ? `${maze.category} (${info})` : maze.category;
  return [
    `Map Name: ${maze.map_name}`,
    `Author: ${maze.author_name}`,
    `Type: ${typeLine}`,
    `Link: ${link}`,
  ].join("\n");
}

function formatTimeAgo(dateStr) {
  const diffSec = Math.max(0, Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000));
  if (diffSec < 60) return "Just now";
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(dateStr).toLocaleDateString();
}

function downloadJsonFile(maze, parsedObj) {
  const safe = (maze.map_name || "maze").replace(/[^a-z0-9_-]+/gi, "_");
  const payload = { ttMazeFormat: 1, name: maze.map_name, data: parsedObj.data };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `tt-maze-${safe}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  showToast(`Downloaded ${safe}.json`);
}

function updateHeaderStats() {
  const totalLikes = allMazes.reduce((sum, m) => sum + (m.likes || 0), 0);
  document.getElementById("statMazes").textContent = `${allMazes.length} Maze${allMazes.length === 1 ? "" : "s"}`;
  document.getElementById("statLikes").textContent = `${totalLikes} Like${totalLikes === 1 ? "" : "s"}`;
}

function syncLikeButtons(mazeId, newCount) {
  document.querySelectorAll(`[data-like-id="${mazeId}"]`).forEach((btn) => {
    btn.classList.add("liked");
    btn.textContent = `♥ ${newCount}`;
  });
  updateHeaderStats();
}

async function handleLikeMaze(maze, triggerBtn) {
  const liked = getIdSet(LIKED_KEY);
  if (liked.has(maze.id)) {
    showToast("Already liked this maze!");
    return;
  }
  triggerBtn.disabled = true;
  const { data: newCount, error } = await db.rpc("increment_maze_like", { target_id: maze.id });
  triggerBtn.disabled = false;
  if (error) {
    showToast("Could not like right now", true);
    return;
  }
  liked.add(maze.id);
  saveIdSet(LIKED_KEY, liked);
  maze.likes = newCount;
  const inList = allMazes.find((m) => m.id === maze.id);
  if (inList) inList.likes = newCount;
  syncLikeButtons(maze.id, newCount);
}

// === SHARE / DETAIL MODAL ===
const shareModal = document.getElementById("shareModal");
const shareTitle = document.getElementById("shareTitle");
const shareSuccessBanner = document.getElementById("shareSuccessBanner");
const shareCanvas = document.getElementById("shareCanvas");
const shareMeta = document.getElementById("shareMeta");
const shareThreadText = document.getElementById("shareThreadText");
const shareLikeBtn = document.getElementById("shareLikeBtn");
const shareJsonBtn = document.getElementById("shareJsonBtn");

function openShareModal(maze, { justPublished = false } = {}) {
  activeShareMaze = maze;
  activeShareParsed = null;

  shareTitle.textContent = justPublished ? "Maze Published!" : maze.map_name;
  shareSuccessBanner.classList.toggle("hidden", !justPublished);

  const ctx = shareCanvas.getContext("2d");
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, shareCanvas.width, shareCanvas.height);

  try {
    activeShareParsed = parseMazeCode(maze.code).parsed;
    renderMaze(shareCanvas, activeShareParsed);
  } catch {
    ctx.fillStyle = "#98a2b8";
    ctx.font = "bold 20px sans-serif";
    ctx.fillText("Invalid maze preview", 24, 48);
  }

  const info = getMazeMetaInfo(activeShareParsed);
  shareMeta.textContent = info
    ? `${maze.map_name} • by ${maze.author_name} • ${maze.category} • ${info}`
    : `${maze.map_name} • by ${maze.author_name} • ${maze.category}`;

  shareThreadText.value = buildForumThreadText(maze, activeShareParsed);

  const liked = getIdSet(LIKED_KEY).has(maze.id);
  shareLikeBtn.dataset.likeId = maze.id;
  shareLikeBtn.classList.toggle("liked", liked);
  shareLikeBtn.textContent = `♥ ${maze.likes ?? 0}`;
  shareJsonBtn.classList.toggle("hidden", !activeShareParsed);

  shareModal.classList.remove("hidden");

  try {
    window.history.replaceState(null, "", `?maze=${encodeURIComponent(maze.id)}`);
  } catch {}
}

document.getElementById("copyThreadPostBtn").addEventListener("click", () => {
  if (!activeShareMaze) return;
  copyText(shareThreadText.value, "Copied forum post! Paste it in the thread.");
});

document.getElementById("copyDirectLinkBtn").addEventListener("click", () => {
  if (!activeShareMaze) return;
  copyText(getMazeDirectLink(activeShareMaze.id), "Maze link copied!");
});

document.getElementById("shareCopyCodeBtn").addEventListener("click", () => {
  if (!activeShareMaze) return;
  copyText(activeShareMaze.code, `Copied "${activeShareMaze.map_name}" code!`);
});

shareLikeBtn.addEventListener("click", () => {
  if (!activeShareMaze) return;
  handleLikeMaze(activeShareMaze, shareLikeBtn);
});

shareJsonBtn.addEventListener("click", () => {
  if (!activeShareMaze || !activeShareParsed) return;
  downloadJsonFile(activeShareMaze, activeShareParsed);
});

// === ADMIN ACTIONS ===
async function deleteMazeAsAdmin(maze) {
  if (!adminSession) return;
  if (!confirm(`Delete "${maze.map_name}" by ${maze.author_name}? This cannot be undone.`)) return;

  const { error } = await db.from("mazes").delete().eq("id", maze.id);
  if (error) {
    showToast("Delete failed: check Admin RLS policy", true);
    console.error(error);
    return;
  }
  showToast(`Deleted "${maze.map_name}"`);
  await loadMazes();
  await loadReports();
}

async function dismissReportsForMaze(mazeId) {
  if (!adminSession) return;
  const { error } = await db.from("maze_reports").delete().eq("maze_id", mazeId);
  if (error) {
    showToast("Could not dismiss reports", true);
    console.error(error);
    return;
  }
  showToast("Reports dismissed");
  await loadReports();
}

async function loadReports() {
  if (!adminSession) {
    allReports = [];
    renderReportsSection();
    return;
  }

  const { data, error } = await db
    .from("maze_reports")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Failed to load reports:", error);
    return;
  }

  allReports = data || [];
  if (allReports.length > 0 && !reportsVisible) {
    reportsVisible = true;
  }
  renderReportsSection();
}

function renderReportsSection() {
  const section = document.getElementById("reportsSection");
  const listEl = document.getElementById("reportsList");
  const countEl = document.getElementById("reportsCount");
  const toggleBtn = document.getElementById("toggleReportsBtn");

  const grouped = new Map();
  for (const r of allReports) {
    if (!grouped.has(r.maze_id)) grouped.set(r.maze_id, []);
    grouped.get(r.maze_id).push(r);
  }

  const uniqueReportedCount = grouped.size;
  countEl.textContent = uniqueReportedCount;
  toggleBtn.textContent = `⚑ Reports (${uniqueReportedCount})`;

  if (!adminSession || !reportsVisible) {
    section.classList.add("hidden");
    return;
  }

  section.classList.remove("hidden");
  listEl.replaceChildren();

  if (uniqueReportedCount === 0) {
    const empty = document.createElement("div");
    empty.className = "status-msg";
    empty.textContent = "No pending reports. Everything looks clean!";
    listEl.appendChild(empty);
    return;
  }

  const mazeById = new Map(allMazes.map((m) => [m.id, m]));

  for (const [mazeId, items] of grouped.entries()) {
    const maze = mazeById.get(mazeId);
    if (!maze) continue;

    const row = document.createElement("div");
    row.className = "report-row";

    const thumb = document.createElement("div");
    thumb.className = "report-thumb";
    const canvas = document.createElement("canvas");
    canvas.width = 320;
    canvas.height = 200;
    thumb.appendChild(canvas);
    try {
      renderMaze(canvas, parseMazeCode(maze.code).parsed);
    } catch {}

    const info = document.createElement("div");
    info.className = "report-info";

    const head = document.createElement("div");
    head.className = "card-title-row";
    const title = document.createElement("strong");
    title.textContent = `${maze.map_name} (by ${maze.author_name})`;
    const countBadge = document.createElement("span");
    countBadge.className = "report-badge";
    countBadge.textContent = `${items.length} Report${items.length === 1 ? "" : "s"}`;
    head.append(title, countBadge);

    const ul = document.createElement("ul");
    ul.className = "report-reasons";
    for (const rep of items) {
      const li = document.createElement("li");
      li.textContent = `${rep.reason} (${formatTimeAgo(rep.created_at)})`;
      ul.appendChild(li);
    }
    info.append(head, ul);

    const actions = document.createElement("div");
    actions.className = "report-actions";

    const dismissBtn = document.createElement("button");
    dismissBtn.type = "button";
    dismissBtn.className = "tt-btn tt-btn-grey tt-btn-sm";
    dismissBtn.textContent = "Dismiss";
    dismissBtn.addEventListener("click", () => dismissReportsForMaze(maze.id));

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "tt-btn tt-btn-red tt-btn-sm";
    delBtn.textContent = "Delete Maze";
    delBtn.addEventListener("click", () => deleteMazeAsAdmin(maze));

    actions.append(dismissBtn, delBtn);
    row.append(thumb, info, actions);
    listEl.appendChild(row);
  }
}

function updateAdminUI() {
  const adminBar = document.getElementById("adminBar");
  const emailLbl = document.getElementById("adminEmailLabel");
  const entryBtn = document.getElementById("adminEntryBtn");

  if (adminSession) {
    adminBar.classList.remove("hidden");
    emailLbl.textContent = adminSession.user?.email || "Logged in";
    entryBtn.textContent = "Admin Active";
  } else {
    adminBar.classList.add("hidden");
    reportsVisible = false;
    entryBtn.textContent = "Admin Login";
  }

  renderReportsSection();
  renderLatestSection();
  renderGallery();
}

// === CARD BUILDER (SHARED BY LATEST & GALLERY) ===
function buildMazeCard(maze, { showTime = false } = {}) {
  const likedSet = getIdSet(LIKED_KEY);
  const reportedSet = getIdSet(REPORTED_KEY);
  const card = document.createElement("article");
  card.className = "card";

  const canvasWrap = document.createElement("div");
  canvasWrap.className = "card-canvas-wrap";
  canvasWrap.title = "Click to view & copy link for forum thread";
  canvasWrap.addEventListener("click", () => openShareModal(maze));

  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 400;
  canvasWrap.appendChild(canvas);

  if (showTime && maze.created_at) {
    const timeChip = document.createElement("span");
    timeChip.className = "time-chip";
    timeChip.textContent = formatTimeAgo(maze.created_at);
    canvasWrap.appendChild(timeChip);
  }

  let parsedMaze = null;
  let sizeInfo = "";
  try {
    parsedMaze = parseMazeCode(maze.code).parsed;
    renderMaze(canvas, parsedMaze);
    sizeInfo = getMazeMetaInfo(parsedMaze);
  } catch {
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#98a2b8";
    ctx.font = "bold 20px sans-serif";
    ctx.fillText("Invalid maze preview", 24, 48);
  }

  const body = document.createElement("div");
  body.className = "card-body";

  const titleRow = document.createElement("div");
  titleRow.className = "card-title-row";
  const h3 = document.createElement("h3");
  h3.className = "card-title";
  h3.textContent = maze.map_name;
  h3.title = maze.map_name;
  const badge = document.createElement("span");
  badge.className = "badge";
  badge.textContent = maze.category;
  titleRow.append(h3, badge);

  const meta = document.createElement("div");
  meta.className = "card-meta";
  const authorSpan = document.createElement("span");
  authorSpan.textContent = `by ${maze.author_name}`;
  const dimsSpan = document.createElement("span");
  dimsSpan.textContent = sizeInfo;
  meta.append(authorSpan, dimsSpan);

  const actions = document.createElement("div");
  actions.className = "card-actions";

  const likeBtn = document.createElement("button");
  likeBtn.type = "button";
  likeBtn.dataset.likeId = maze.id;
  likeBtn.className = `tt-btn tt-btn-grey tt-btn-sm tt-btn-like ${likedSet.has(maze.id) ? "liked" : ""}`;
  likeBtn.textContent = `♥ ${maze.likes}`;
  likeBtn.addEventListener("click", () => handleLikeMaze(maze, likeBtn));

  const copyBtn = document.createElement("button");
  copyBtn.type = "button";
  copyBtn.className = "tt-btn tt-btn-blue tt-btn-sm btn-grow";
  copyBtn.textContent = "Copy Code";
  copyBtn.addEventListener("click", () => copyText(maze.code, `Copied "${maze.map_name}" code!`));

  const shareBtn = document.createElement("button");
  shareBtn.type = "button";
  shareBtn.className = "tt-btn tt-btn-grey tt-btn-sm tt-btn-icon";
  shareBtn.textContent = "🔗";
  shareBtn.title = "Copy Link / Forum Thread Post";
  shareBtn.addEventListener("click", () => openShareModal(maze));

  actions.append(likeBtn, copyBtn, shareBtn);

  if (parsedMaze) {
    const jsonBtn = document.createElement("button");
    jsonBtn.type = "button";
    jsonBtn.className = "tt-btn tt-btn-grey tt-btn-sm";
    jsonBtn.textContent = ".JSON";
    jsonBtn.title = "Download .JSON file";
    jsonBtn.addEventListener("click", () => downloadJsonFile(maze, parsedMaze));
    actions.appendChild(jsonBtn);
  }

  const flagBtn = document.createElement("button");
  flagBtn.type = "button";
  flagBtn.className = `tt-btn tt-btn-grey tt-btn-sm tt-btn-icon tt-btn-flag ${reportedSet.has(maze.id) ? "reported" : ""}`;
  flagBtn.textContent = "⚑";
  flagBtn.title = reportedSet.has(maze.id) ? "Already reported" : "Report inappropriate maze";
  flagBtn.addEventListener("click", () => openReportModal(maze));
  actions.appendChild(flagBtn);

  if (adminSession) {
    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "tt-btn tt-btn-red tt-btn-sm full-width";
    delBtn.textContent = "Delete Maze (Admin)";
    delBtn.addEventListener("click", () => deleteMazeAsAdmin(maze));
    actions.appendChild(delBtn);
  }

  body.append(titleRow, meta, actions);
  card.append(canvasWrap, body);
  return card;
}

// === LOAD & RENDER SECTIONS ===
async function loadMazes() {
  const status = document.getElementById("statusMsg");
  status.textContent = "Loading mazes...";
  status.classList.remove("hidden");

  const { data, error } = await db
    .from("mazes")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    status.textContent = "Failed to load mazes. Check Supabase config.";
    console.error(error);
    return;
  }

  allMazes = data || [];
  updateHeaderStats();
  renderLatestSection();
  renderGallery();
  if (adminSession) renderReportsSection();
}

function renderLatestSection() {
  const latestSection = document.getElementById("latestSection");
  const latestGrid = document.getElementById("latestGrid");
  const q = document.getElementById("searchInput").value.trim();

  if (allMazes.length === 0 || q || activeCategory !== "ALL") {
    latestSection.classList.add("hidden");
    return;
  }

  const newest = [...allMazes]
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, LATEST_LIMIT);

  latestGrid.replaceChildren();
  for (const maze of newest) {
    latestGrid.appendChild(buildMazeCard(maze, { showTime: true }));
  }
  latestSection.classList.remove("hidden");
}

function renderGallery() {
  const gallery = document.getElementById("gallery");
  const status = document.getElementById("statusMsg");
  const countEl = document.getElementById("resultsCount");
  const q = document.getElementById("searchInput").value.trim().toLowerCase();
  const sort = document.getElementById("sortSelect").value;

  let list = allMazes.filter((m) => {
    const matchCat = activeCategory === "ALL" || m.category === activeCategory;
    const matchQ = !q || m.map_name.toLowerCase().includes(q) || m.author_name.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  if (sort === "newest") {
    list.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  } else {
    list.sort((a, b) => b.likes - a.likes || new Date(b.created_at) - new Date(a.created_at));
  }

  countEl.textContent = list.length;
  gallery.replaceChildren();

  if (list.length === 0) {
    status.textContent = allMazes.length === 0
      ? "No mazes yet. Click '+ Submit Maze' to add the first one!"
      : "No mazes match your search or category filter.";
    status.classList.remove("hidden");
    return;
  }

  status.classList.add("hidden");
  for (const maze of list) {
    gallery.appendChild(buildMazeCard(maze, { showTime: sort === "newest" }));
  }
}

// === FILTERS & NAVIGATION ===
document.getElementById("categoryPills").addEventListener("click", (e) => {
  const btn = e.target.closest(".tt-pill");
  if (!btn) return;
  activeCategory = btn.dataset.cat;
  document.querySelectorAll(".tt-pill").forEach((p) => p.classList.toggle("active", p === btn));
  renderLatestSection();
  renderGallery();
});

document.getElementById("searchInput").addEventListener("input", () => {
  renderLatestSection();
  renderGallery();
});

document.getElementById("sortSelect").addEventListener("change", renderGallery);

document.getElementById("viewAllLatestBtn").addEventListener("click", () => {
  document.getElementById("sortSelect").value = "newest";
  renderGallery();
  document.getElementById("gallerySection").scrollIntoView({ behavior: "smooth" });
});

// === MODALS (SUBMIT, SHARE, REPORT, ADMIN) ===
const submitModal = document.getElementById("submitModal");
const reportModal = document.getElementById("reportModal");
const adminModal = document.getElementById("adminModal");

function closeAllModals() {
  const wasShareOpen = !shareModal.classList.contains("hidden");
  submitModal.classList.add("hidden");
  shareModal.classList.add("hidden");
  reportModal.classList.add("hidden");
  adminModal.classList.add("hidden");
  pendingReportMaze = null;
  activeShareMaze = null;
  activeShareParsed = null;

  if (wasShareOpen && new URLSearchParams(window.location.search).has("maze")) {
    try {
      window.history.replaceState(null, "", window.location.pathname);
    } catch {}
  }
}

document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAllModals(); });
[submitModal, shareModal, reportModal, adminModal].forEach((m) => {
  m.addEventListener("click", (e) => { if (e.target === m) closeAllModals(); });
});

document.getElementById("closeShareBtn").addEventListener("click", closeAllModals);

// Submit Modal
const codeInput = document.getElementById("codeInput");
const mapNameInput = document.getElementById("mapNameInput");
const authorInput = document.getElementById("authorInput");
const categoryInput = document.getElementById("categoryInput");
const previewCanvas = document.getElementById("previewCanvas");
const previewHint = document.getElementById("previewHint");
const formError = document.getElementById("formError");

document.getElementById("openSubmitBtn").addEventListener("click", () => submitModal.classList.remove("hidden"));
document.getElementById("closeModalBtn").addEventListener("click", closeAllModals);

codeInput.addEventListener("input", () => {
  formError.textContent = "";
  try {
    const { parsed } = parseMazeCode(codeInput.value);
    renderMaze(previewCanvas, parsed);
    const spawns = parsed.data.tankSpawns?.length || 0;
    const crates = parsed.data.crateSpawns?.length || 0;
    previewHint.textContent = `Valid maze • ${parsed.data.tiles.length}×${parsed.data.tiles[0].length} • ${spawns} Tanks • ${crates} Crates`;
    if (!mapNameInput.value.trim() && parsed.name) {
      mapNameInput.value = parsed.name.slice(0, 40);
    }
    if ([2, 4, 6, 8].includes(spawns)) {
      categoryInput.value = `${spawns}P`;
    }
  } catch (err) {
    const ctx = previewCanvas.getContext("2d");
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, previewCanvas.width, previewCanvas.height);
    previewHint.textContent = codeInput.value.trim() ? err.message : "Paste a valid TTMAZE1 code to see live preview";
  }
});

document.getElementById("submitForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  formError.textContent = "";
  let cleanCode;
  try {
    cleanCode = parseMazeCode(codeInput.value).raw;
  } catch (err) {
    formError.textContent = err.message;
    return;
  }

  const submitBtn = document.getElementById("submitBtn");
  submitBtn.disabled = true;
  submitBtn.textContent = "Publishing...";

  const { data: insertedMaze, error } = await db
    .from("mazes")
    .insert({
      map_name: mapNameInput.value.trim(),
      author_name: authorInput.value.trim(),
      category: categoryInput.value,
      code: cleanCode,
    })
    .select()
    .single();

  submitBtn.disabled = false;
  submitBtn.textContent = "Publish Maze";

  if (error) {
    formError.textContent = "Failed to publish. Check your inputs or try again.";
    console.error(error);
    return;
  }

  e.target.reset();
  const ctx = previewCanvas.getContext("2d");
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, previewCanvas.width, previewCanvas.height);
  previewHint.textContent = "Paste a valid TTMAZE1 code to see live preview";
  closeAllModals();
  showToast("Maze published!");
  await loadMazes();

  if (insertedMaze) {
    openShareModal(insertedMaze, { justPublished: true });
  }
});

// Report Modal
const reportError = document.getElementById("reportError");

function openReportModal(maze) {
  const reported = getIdSet(REPORTED_KEY);
  if (reported.has(maze.id)) {
    showToast("You already reported this maze");
    return;
  }
  pendingReportMaze = maze;
  document.getElementById("reportMazeName").textContent = `${maze.map_name} (by ${maze.author_name})`;
  document.getElementById("reportNote").value = "";
  reportError.textContent = "";
  reportModal.classList.remove("hidden");
}

document.getElementById("closeReportBtn").addEventListener("click", closeAllModals);

document.getElementById("reportForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!pendingReportMaze) return;
  reportError.textContent = "";

  const baseReason = document.getElementById("reportReason").value;
  const extra = document.getElementById("reportNote").value.trim();
  const fullReason = (extra ? `${baseReason} — ${extra}` : baseReason).slice(0, 250);

  const btn = document.getElementById("reportSubmitBtn");
  btn.disabled = true;
  btn.textContent = "Submitting...";

  const { error } = await db.from("maze_reports").insert({
    maze_id: pendingReportMaze.id,
    reason: fullReason,
  });

  btn.disabled = false;
  btn.textContent = "Submit Report";

  if (error) {
    reportError.textContent = "Failed to submit report. Please try again.";
    console.error(error);
    return;
  }

  const reported = getIdSet(REPORTED_KEY);
  reported.add(pendingReportMaze.id);
  saveIdSet(REPORTED_KEY, reported);

  closeAllModals();
  showToast("Report sent to admin. Thanks!");
  renderLatestSection();
  renderGallery();
  if (adminSession) loadReports();
});

// Admin Login & Bar
const adminError = document.getElementById("adminError");

document.getElementById("adminEntryBtn").addEventListener("click", () => {
  if (adminSession) {
    reportsVisible = true;
    renderReportsSection();
    document.getElementById("adminBar").scrollIntoView({ behavior: "smooth" });
    return;
  }
  adminError.textContent = "";
  adminModal.classList.remove("hidden");
});

document.getElementById("closeAdminBtn").addEventListener("click", closeAllModals);

document.getElementById("toggleReportsBtn").addEventListener("click", () => {
  reportsVisible = !reportsVisible;
  renderReportsSection();
});

document.getElementById("refreshReportsBtn").addEventListener("click", loadReports);

document.getElementById("adminLogoutBtn").addEventListener("click", async () => {
  await db.auth.signOut();
  adminSession = null;
  allReports = [];
  updateAdminUI();
  showToast("Logged out of Admin mode");
});

document.getElementById("adminForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  adminError.textContent = "";
  const email = document.getElementById("adminEmail").value.trim();
  const password = document.getElementById("adminPassword").value;

  const btn = document.getElementById("adminSubmitBtn");
  btn.disabled = true;
  btn.textContent = "Signing in...";

  const { data, error } = await db.auth.signInWithPassword({ email, password });

  btn.disabled = false;
  btn.textContent = "Sign In";

  if (error) {
    adminError.textContent = error.message || "Invalid email or password";
    return;
  }

  e.target.reset();
  adminSession = data.session;
  reportsVisible = true;
  closeAllModals();
  updateAdminUI();
  await loadReports();
  showToast("Admin mode enabled!");
});

// === INIT ===
async function init() {
  const { data } = await db.auth.getSession();
  adminSession = data?.session || null;
  await loadMazes();
  updateAdminUI();
  if (adminSession) await loadReports();

  // Direct link support (?maze=<id>)
  const targetId = new URLSearchParams(window.location.search).get("maze");
  if (targetId) {
    const found = allMazes.find((m) => String(m.id) === targetId);
    if (found) {
      openShareModal(found, { justPublished: false });
    } else {
      showToast("Maze link not found or was removed.", true);
    }
  }
}

init();
