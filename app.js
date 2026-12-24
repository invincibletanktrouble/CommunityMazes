// === 1. APNE SUPABASE KEYS YAHAN DAALEIN ===
const SUPABASE_URL = "https://wofiryhopyfcupdkwyec.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_iA3GdEtzS0JwqHzyz_MW0A_hWyUCR4L";

const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// === 2. TANKTROUBLE COLOUR PALETTE (Extension ke exact hex se easily swap kar sakte hain) ===
const PALETTE = {
  0: { floor: "#e6e6e6", wall: "#4d4d4d" }, // Default
  1: { floor: "#f4f4f4", wall: "#cccccc" }, // White
  2: { floor: "#8c8c8c", wall: "#595959" }, // Grey
  3: { floor: "#404040", wall: "#1f1f1f" }, // Dark Grey
  4: { floor: "#222222", wall: "#111111" }, // Black / Charcoal
  5: { floor: "#d93636", wall: "#9e1f1f" }, // Red
  6: { floor: "#e67e22", wall: "#a85511" }, // Orange
  7: { floor: "#f1c40f", wall: "#b7950b" }, // Yellow
  8: { floor: "#2ecc71", wall: "#1e8449" }, // Green
  9: { floor: "#1abc9c", wall: "#117a65" }, // Teal
  10: { floor: "#3498db", wall: "#21618c" }, // Blue
  11: { floor: "#2c3e50", wall: "#1a252f" }, // Navy
  12: { floor: "#9b59b6", wall: "#6c3483" }, // Purple
  13: { floor: "#e84393", wall: "#a32864" }, // Pink
  14: { floor: "#8d5524", wall: "#5c3615" }, // Brown
  15: { floor: "#c68642", wall: "#8c5b28" }, // Tan
  16: { floor: "#a3cb38", wall: "#6f8c22" }, // Lime
  17: { floor: "#00cec9", wall: "#008f8b" }, // Cyan
  18: { floor: "#6c5ce7", wall: "#4834d4" }, // Indigo
  19: { floor: "#f3c6a5", wall: "#c79775" }, // Peach / Skin
};

const LIKED_KEY = "tt_gallery_liked_ids";
let allMazes = [];

// === TTMAZE1 DECODER ===
function parseMazeCode(raw) {
  const trimmed = (raw || "").trim();
  if (!trimmed.startsWith("TTMAZE1:")) {
    throw new Error("Code must start with TTMAZE1:");
  }
  const jsonStr = atob(trimmed.slice("TTMAZE1:".length));
  const parsed = JSON.parse(jsonStr);
  const tiles = parsed?.data?.tiles;
  if (!Array.isArray(tiles) || tiles.length === 0 || !Array.isArray(tiles[0])) {
    throw new Error("Invalid maze tile data");
  }
  return { raw: trimmed, parsed };
}

// === CANVAS MAZE RENDERER ===
function renderMaze(canvas, mazeObj) {
  const ctx = canvas.getContext("2d");
  const { tiles, colours, tankSpawns = [], crateSpawns = [] } = mazeObj.data;
  const cols = tiles.length;
  const rows = tiles[0].length;

  const pad = 16;
  const cell = Math.floor(Math.min((canvas.width - pad * 2) / cols, (canvas.height - pad * 2) / rows));
  const ox = Math.floor((canvas.width - cols * cell) / 2);
  const oy = Math.floor((canvas.height - rows * cell) / 2);

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#141824";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const hasFloor = (x, y) =>
    x >= 0 && x < cols && y >= 0 && y < rows && tiles[x][y][0] === 1;

  const floorHex = (id) => (PALETTE[id] || PALETTE[0]).floor;
  const wallHex = (id) => (PALETTE[id] || PALETTE[0]).wall;

  // 1. Floors
  for (let x = 0; x < cols; x++) {
    for (let y = 0; y < rows; y++) {
      if (!hasFloor(x, y)) continue;
      const cid = colours?.[x]?.[y]?.[0] ?? 0;
      ctx.fillStyle = floorHex(cid);
      ctx.fillRect(ox + x * cell, oy + y * cell, cell, cell);
    }
  }

  // 2. Spawns (subtle markers)
  for (const s of tankSpawns) {
    if (!hasFloor(s.x, s.y)) continue;
    ctx.fillStyle = "rgba(46, 204, 113, 0.85)";
    ctx.beginPath();
    ctx.arc(ox + (s.x + 0.5) * cell, oy + (s.y + 0.5) * cell, Math.max(2.5, cell * 0.16), 0, Math.PI * 2);
    ctx.fill();
  }

  for (const c of crateSpawns) {
    if (!hasFloor(c.x, c.y)) continue;
    const sz = Math.max(4, cell * 0.28);
    ctx.fillStyle = "rgba(241, 196, 15, 0.9)";
    ctx.fillRect(ox + (c.x + 0.5) * cell - sz / 2, oy + (c.y + 0.5) * cell - sz / 2, sz, sz);
  }

  // 3. Walls (horizontal + vertical including outer boundaries)
  const wallThickness = Math.max(2, Math.round(cell * 0.14));
  ctx.lineCap = "round";

  for (let x = 0; x < cols; x++) {
    for (let y = 0; y <= rows; y++) {
      const explicitWall = y < rows && tiles[x][y][1] === 1;
      const borderWall = hasFloor(x, y) !== hasFloor(x, y - 1);
      if (!explicitWall && !borderWall) continue;

      const cid = colours?.[x]?.[y]?.[1] ?? 0;
      ctx.strokeStyle = wallHex(cid);
      ctx.lineWidth = wallThickness;
      ctx.beginPath();
      ctx.moveTo(ox + x * cell, oy + y * cell);
      ctx.lineTo(ox + (x + 1) * cell, oy + y * cell);
      ctx.stroke();
    }
  }

  for (let x = 0; x <= cols; x++) {
    for (let y = 0; y < rows; y++) {
      const explicitWall = x < cols && tiles[x][y][2] === 1;
      const borderWall = hasFloor(x, y) !== hasFloor(x - 1, y);
      if (!explicitWall && !borderWall) continue;

      const cid = colours?.[x]?.[y]?.[2] ?? 0;
      ctx.strokeStyle = wallHex(cid);
      ctx.lineWidth = wallThickness;
      ctx.beginPath();
      ctx.moveTo(ox + x * cell, oy + y * cell);
      ctx.lineTo(ox + x * cell, oy + (y + 1) * cell);
      ctx.stroke();
    }
  }
}

// === HELPERS ===
function getLikedSet() {
  try {
    return new Set(JSON.parse(localStorage.getItem(LIKED_KEY) || "[]"));
  } catch {
    return new Set();
  }
}

function saveLikedSet(set) {
  localStorage.setItem(LIKED_KEY, JSON.stringify([...set]));
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add("hidden"), 2400);
}

// === LOAD & RENDER GALLERY ===
async function loadMazes() {
  const status = document.getElementById("statusMsg");
  status.textContent = "Loading mazes...";
  status.style.display = "block";

  const { data, error } = await db
    .from("mazes")
    .select("*")
    .order("likes", { ascending: false })
    .order("created_at", { ascending: false });

  if (error) {
    status.textContent = "Failed to load mazes. Check Supabase config.";
    console.error(error);
    return;
  }

  allMazes = data || [];
  renderGallery();
}

function renderGallery() {
  const gallery = document.getElementById("gallery");
  const status = document.getElementById("statusMsg");
  const q = document.getElementById("searchInput").value.trim().toLowerCase();
  const cat = document.getElementById("categoryFilter").value;
  const sort = document.getElementById("sortSelect").value;
  const likedSet = getLikedSet();

  let list = allMazes.filter((m) => {
    const matchCat = cat === "ALL" || m.category === cat;
    const matchQ = !q || m.map_name.toLowerCase().includes(q) || m.author_name.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  if (sort === "newest") {
    list.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  } else {
    list.sort((a, b) => b.likes - a.likes || new Date(b.created_at) - new Date(a.created_at));
  }

  gallery.innerHTML = "";
  if (list.length === 0) {
    status.textContent = "No mazes found. Be the first to submit one!";
    status.style.display = "block";
    return;
  }
  status.style.display = "none";

  for (const maze of list) {
    const card = document.createElement("article");
    card.className = "card";

    const canvasWrap = document.createElement("div");
    canvasWrap.className = "card-canvas-wrap";
    const canvas = document.createElement("canvas");
    canvas.width = 420;
    canvas.height = 280;
    canvasWrap.appendChild(canvas);

    try {
      const { parsed } = parseMazeCode(maze.code);
      renderMaze(canvas, parsed);
    } catch {
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#98a2b8";
      ctx.fillText("Invalid maze preview", 20, 40);
    }

    const body = document.createElement("div");
    body.className = "card-body";

    const titleRow = document.createElement("div");
    titleRow.className = "card-title-row";
    const h3 = document.createElement("h3");
    h3.className = "card-title";
    h3.textContent = maze.map_name;
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = maze.category;
    titleRow.append(h3, badge);

    const meta = document.createElement("div");
    meta.className = "card-meta";
    meta.textContent = `by ${maze.author_name}`;

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const likeBtn = document.createElement("button");
    likeBtn.className = `btn btn-like ${likedSet.has(maze.id) ? "liked" : ""}`;
    likeBtn.textContent = `♥ ${maze.likes}`;
    likeBtn.addEventListener("click", async () => {
      const liked = getLikedSet();
      if (liked.has(maze.id)) {
        showToast("Already liked this maze!");
        return;
      }
      likeBtn.disabled = true;
      const { data: newCount, error } = await db.rpc("increment_maze_like", { target_id: maze.id });
      likeBtn.disabled = false;
      if (error) {
        showToast("Could not like right now");
        return;
      }
      liked.add(maze.id);
      saveLikedSet(liked);
      maze.likes = newCount;
      likeBtn.classList.add("liked");
      likeBtn.textContent = `♥ ${newCount}`;
    });

    const copyBtn = document.createElement("button");
    copyBtn.className = "btn btn-primary";
    copyBtn.textContent = "Copy Code";
    copyBtn.addEventListener("click", async () => {
      await navigator.clipboard.writeText(maze.code);
      showToast(`Copied "${maze.map_name}" code!`);
    });

    actions.append(likeBtn, copyBtn);
    body.append(titleRow, meta, actions);
    card.append(canvasWrap, body);
    gallery.appendChild(card);
  }
}

// === MODAL & SUBMISSION ===
const modal = document.getElementById("submitModal");
const codeInput = document.getElementById("codeInput");
const mapNameInput = document.getElementById("mapNameInput");
const authorInput = document.getElementById("authorInput");
const categoryInput = document.getElementById("categoryInput");
const previewCanvas = document.getElementById("previewCanvas");
const previewHint = document.getElementById("previewHint");
const formError = document.getElementById("formError");

document.getElementById("openSubmitBtn").addEventListener("click", () => modal.classList.remove("hidden"));
document.getElementById("closeModalBtn").addEventListener("click", () => modal.classList.add("hidden"));
modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.add("hidden"); });

codeInput.addEventListener("input", () => {
  formError.textContent = "";
  try {
    const { parsed } = parseMazeCode(codeInput.value);
    renderMaze(previewCanvas, parsed);
    const spawns = parsed.data.tankSpawns?.length || 0;
    previewHint.textContent = `Valid maze (${parsed.data.tiles.length}x${parsed.data.tiles[0].length}, ${spawns} tank spawns)`;
    if (!mapNameInput.value.trim() && parsed.name) {
      mapNameInput.value = parsed.name.slice(0, 40);
    }
    if ([2, 4, 6, 8].includes(spawns)) {
      categoryInput.value = `${spawns}P`;
    }
  } catch (err) {
    const ctx = previewCanvas.getContext("2d");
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

  const { error } = await db.from("mazes").insert({
    map_name: mapNameInput.value.trim(),
    author_name: authorInput.value.trim(),
    category: categoryInput.value,
    code: cleanCode,
  });

  submitBtn.disabled = false;
  submitBtn.textContent = "Publish Maze";

  if (error) {
    formError.textContent = "Failed to publish. Check your inputs or try again.";
    console.error(error);
    return;
  }

  e.target.reset();
  modal.classList.add("hidden");
  showToast("Maze published to gallery!");
  loadMazes();
});

document.getElementById("searchInput").addEventListener("input", renderGallery);
document.getElementById("categoryFilter").addEventListener("change", renderGallery);
document.getElementById("sortSelect").addEventListener("change", renderGallery);

loadMazes();
