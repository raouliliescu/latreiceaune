(function () {
  "use strict";

  const C = window.ChessEngine;
  const LICHESS_API_BASE = "https://lichess.org/api/puzzle/next";
  const STATS_STORAGE_KEY = "la_trei_ceaune_chess_stats_v1";

  // Classic Staunton vector SVGs (viewBox 0 0 45 45)
  const PIECE_SVGS = {
    K: `<svg viewBox="0 0 45 45" class="piece" aria-hidden="true"><g fill="none" fill-rule="evenodd" stroke="#18120e" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6M20 8h5" stroke-linejoin="miter"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5" fill="#faf3e6" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z" fill="#faf3e6"/><path d="M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0"/></g></svg>`,
    Q: `<svg viewBox="0 0 45 45" class="piece" aria-hidden="true"><g fill="#faf3e6" fill-rule="evenodd" stroke="#18120e" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="12" r="2.75"/><circle cx="14" cy="9" r="2.75"/><circle cx="22.5" cy="8" r="2.75"/><circle cx="31" cy="9" r="2.75"/><circle cx="39" cy="12" r="2.75"/><path d="M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5 9 26z" stroke-linecap="butt"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z" stroke-linecap="butt"/><path d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0" fill="none"/></g></svg>`,
    R: `<svg viewBox="0 0 45 45" class="piece" aria-hidden="true"><g fill="#faf3e6" fill-rule="evenodd" stroke="#18120e" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5" stroke-linecap="butt"/><path d="M34 14l-3 3H14l-3-3"/><path d="M31 17v12.5H14V17" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M31 29.5l1.5 2.5h-20l1.5-2.5"/><path d="M11 14h23" fill="none" stroke-linejoin="miter"/></g></svg>`,
    B: `<svg viewBox="0 0 45 45" class="piece" aria-hidden="true"><g fill="none" fill-rule="evenodd" stroke="#18120e" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><g fill="#faf3e6" stroke-linecap="butt"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><circle cx="22.5" cy="8" r="2.5"/></g><path d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" stroke-linejoin="miter"/></g></svg>`,
    N: `<svg viewBox="0 0 45 45" class="piece" aria-hidden="true"><g fill="none" fill-rule="evenodd" stroke="#18120e" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21" fill="#faf3e6"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3" fill="#faf3e6"/><circle cx="15" cy="15.5" r=".75" fill="#18120e"/><path d="M14.933 15.75a.5 1.5 30 1 1-.866-.5.5 1.5 30 1 1 .866.5z" fill="#18120e" stroke="none"/></g></svg>`,
    P: `<svg viewBox="0 0 45 45" class="piece" aria-hidden="true"><path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="#faf3e6" stroke="#18120e" stroke-width="1.5" stroke-linecap="round"/></svg>`,

    k: `<svg viewBox="0 0 45 45" class="piece" aria-hidden="true"><g fill="none" fill-rule="evenodd" stroke="#0c0907" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6" stroke-linejoin="miter"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5" fill="#231c18" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z" fill="#231c18"/><path d="M20 8h5" stroke-linejoin="miter"/><path d="M32 29.5s8.5-4 6.03-9.65C34.15 14 25 18 22.5 24.5l.01 2.1-.01-2.1C20 18 10.85 14 6.97 19.85 4.5 25.5 13 29.5 13 29.5" stroke="#ece0ce"/><path d="M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0" stroke="#ece0ce"/></g></svg>`,
    q: `<svg viewBox="0 0 45 45" class="piece" aria-hidden="true"><g fill="#231c18" fill-rule="evenodd" stroke="#0c0907" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><g fill="#231c18" stroke="none"><circle cx="6" cy="12" r="2.75"/><circle cx="14" cy="9" r="2.75"/><circle cx="22.5" cy="8" r="2.75"/><circle cx="31" cy="9" r="2.75"/><circle cx="39" cy="12" r="2.75"/></g><path d="M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5 9 26z" stroke-linecap="butt"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z" stroke-linecap="butt"/><path d="M11 38.5a35 35 1 0 0 23 0" fill="none" stroke-linecap="butt"/><path d="M11 29a35 35 1 0 1 23 0m-21.5 2.5h20m-21 3a35 35 1 0 0 22 0m-23 3a35 35 1 0 0 24 0" fill="none" stroke="#ece0ce"/></g></svg>`,
    r: `<svg viewBox="0 0 45 45" class="piece" aria-hidden="true"><g fill="#231c18" fill-rule="evenodd" stroke="#0c0907" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zM12.5 32l1.5-2.5h17l1.5 2.5h-20zM12 36v-4h21v4H12z" stroke-linecap="butt"/><path d="M14 29.5v-13h17v13H14z" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M14 16.5L11 14h23l-3 2.5H14zM11 14V9h4v2h5V9h5v2h5V9h4v5H11z" stroke-linecap="butt"/><path d="M12 35.5h21m-20-4h19m-18-2h17m-17-13h17M11 14h23" fill="none" stroke="#ece0ce" stroke-width="1" stroke-linejoin="miter"/></g></svg>`,
    b: `<svg viewBox="0 0 45 45" class="piece" aria-hidden="true"><g fill="none" fill-rule="evenodd" stroke="#0c0907" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><g fill="#231c18" stroke-linecap="butt"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><circle cx="22.5" cy="8" r="2.5"/></g><path d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" stroke="#ece0ce" stroke-linejoin="miter"/></g></svg>`,
    n: `<svg viewBox="0 0 45 45" class="piece" aria-hidden="true"><g fill="none" fill-rule="evenodd" stroke="#0c0907" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21" fill="#231c18"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3" fill="#231c18"/><path d="M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 1 1 1 0z" fill="#ece0ce" stroke="#ece0ce"/><path d="M14.933 15.75a.5 1.5 30 1 1-.866-.5.5 1.5 30 1 1 .866.5z" fill="#ece0ce" stroke="#ece0ce" stroke-width="1"/><path d="M24.55 10.4l-.45 1.45.5.15c3.15 1 5.65 2.49 7.9 6.75S35.75 29.06 35.25 39l-.05.5h2.25l.05-.5c.5-10.06-.88-16.85-3.25-21.34-2.37-4.49-5.79-6.64-9.19-7.16l-.51-.1z" fill="#ece0ce" stroke="none"/></g></svg>`,
    p: `<svg viewBox="0 0 45 45" class="piece" aria-hidden="true"><path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="#231c18" stroke="#0c0907" stroke-width="1.5" stroke-linecap="round"/></svg>`
  };

  const THEME_LABELS_RO = {
    mate: "Mat",
    mateIn1: "Mat în 1",
    mateIn2: "Mat în 2",
    mateIn3: "Mat în 3",
    mateIn4: "Mat în 4",
    mateIn5: "Mat în 5+",
    oneMove: "O singură mutare",
    short: "Exercițiu scurt",
    long: "Exercițiu lung",
    veryLong: "Exercițiu foarte lung",
    opening: "Deschidere",
    middlegame: "Joc de mijloc",
    endgame: "Final",
    fork: "Furculiță",
    pin: "Legare",
    skewer: "Frigăruie",
    discoveredAttack: "Atac prin descoperire",
    doubleCheck: "Șah dublu",
    sacrifice: "Sacrificiu",
    deflection: "Deviere",
    attraction: "Atracție",
    decoy: "Momeală",
    clearance: "Eliberare de câmp/linie",
    interference: "Interferență",
    overloading: "Supraîncărcare",
    trappedPiece: "Piesă prinsă",
    hangingPiece: "Piesă neapărată",
    capturingDefender: "Capturarea apărătorului",
    backRankMate: "Mat pe ultima linie",
    smotheredMate: "Mat sufocat",
    arabianMate: "Mat arab",
    anastasiaMate: "Matul Anastasiei",
    hookMate: "Mat cârlig",
    bodenMate: "Matul lui Boden",
    xRayAttack: "Atac cu raze X",
    zugzwang: "Zugzwang",
    zwischenzug: "Mutare intermediară",
    quietMove: "Mutare liniștită",
    defensiveMove: "Mutare defensivă",
    promotion: "Promovare pion",
    underPromotion: "Subpromovare",
    enPassant: "En passant",
    castling: "Rocadă",
    crushing: "Avantaj zdrobitor",
    advantage: "Avantaj clar",
    equality: "Egalare",
    exposedKing: "Rege expus",
    kingsideAttack: "Atac pe flancul regelui",
    queensideAttack: "Atac pe flancul damei",
    advancedPawn: "Pion avansat",
    attackingF2F7: "Atac pe f2/f7",
    pawnEndgame: "Final de pioni",
    rookEndgame: "Final de turnuri",
    bishopEndgame: "Final de nebuni",
    knightEndgame: "Final de cai",
    queenEndgame: "Final de dame",
    queenRookEndgame: "Final damă și turn",
    master: "Partidă de maestru",
    superGM: "Partidă de Super-GM"
  };

  function translateTheme(theme) {
    if (THEME_LABELS_RO[theme]) return THEME_LABELS_RO[theme];
    return theme.replace(/([A-Z])/g, " $1").replace(/^./, (s) => s.toUpperCase());
  }

  // DOM References
  const chessBoardEl = document.getElementById("chessBoard");
  const boardLoadingOverlay = document.getElementById("boardLoadingOverlay");
  const promoOverlay = document.getElementById("promoOverlay");
  const promoOptionsEl = document.getElementById("promoOptions");

  const topColorChip = document.getElementById("topColorChip");
  const topPlayerName = document.getElementById("topPlayerName");
  const topPlayerRating = document.getElementById("topPlayerRating");
  const bottomColorChip = document.getElementById("bottomColorChip");
  const bottomPlayerName = document.getElementById("bottomPlayerName");
  const bottomPlayerRating = document.getElementById("bottomPlayerRating");

  const puzzleIdBadge = document.getElementById("puzzleIdBadge");
  const turnPill = document.getElementById("turnPill");

  const statusBanner = document.getElementById("statusBanner");
  const statusIcon = document.getElementById("statusIcon");
  const statusTitle = document.getElementById("statusTitle");
  const statusDetail = document.getElementById("statusDetail");

  const difficultySelect = document.getElementById("difficultySelect");
  const newPuzzleBtn = document.getElementById("newPuzzleBtn");
  const flipBoardBtn = document.getElementById("flipBoardBtn");
  const hintBtn = document.getElementById("hintBtn");
  const solutionBtn = document.getElementById("solutionBtn");
  const resetPuzzleBtn = document.getElementById("resetPuzzleBtn");
  const copyFenBtn = document.getElementById("copyFenBtn");

  const lichessPuzzleLink = document.getElementById("lichessPuzzleLink");
  const metaRating = document.getElementById("metaRating");
  const metaPlays = document.getElementById("metaPlays");
  const metaMovesCount = document.getElementById("metaMovesCount");
  const metaPerf = document.getElementById("metaPerf");
  const themeTags = document.getElementById("themeTags");
  const sourceGameText = document.getElementById("sourceGameText");
  const lichessGameLink = document.getElementById("lichessGameLink");
  const movesList = document.getElementById("movesList");

  const statSolvedEl = document.getElementById("statSolved");
  const statStreakEl = document.getElementById("statStreak");
  const statCleanEl = document.getElementById("statClean");
  const toastEl = document.getElementById("toast");

  // State
  let currentData = null; // { game, puzzle }
  let boardState = null;
  let initialStatus = null;
  let playerColor = "w";
  let boardOrientation = "w";
  let solutionIndex = 0;
  let puzzlePhase = "loading"; // loading | playing | animating | solved | failed_revealed | error
  let hadMistake = false;
  let usedHelp = false;
  let hintLevel = 0; // 0 = none, 1 = source square, 2 = source + target
  let selectedSquare = null;
  let lastMoveSquares = null; // { from, to }
  let wrongFlashSquare = null;
  let playedMoves = []; // { san, byPlayer }
  let pendingPromo = null; // { from, to, moves }
  let autoTimers = [];
  let pointerStartSquare = null;

  let stats = loadStats();

  function loadStats() {
    try {
      const raw = localStorage.getItem(STATS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          solved: Number(parsed.solved) || 0,
          streak: Number(parsed.streak) || 0,
          clean: Number(parsed.clean) || 0
        };
      }
    } catch (_) {
      // ignore storage errors
    }
    return { solved: 0, streak: 0, clean: 0 };
  }

  function saveStats() {
    try {
      localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(stats));
    } catch (_) {
      // ignore storage errors
    }
    renderStats();
  }

  function renderStats() {
    statSolvedEl.textContent = String(stats.solved);
    statStreakEl.textContent = String(stats.streak);
    statCleanEl.textContent = String(stats.clean);
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2400);
  }

  function clearAutoTimers() {
    while (autoTimers.length) {
      clearTimeout(autoTimers.pop());
    }
  }

  function setStatus(type, icon, title, detail) {
    statusBanner.className = `status-banner ${type}`;
    statusIcon.textContent = icon;
    statusTitle.textContent = title;
    statusDetail.textContent = detail;
  }

  function parseLastMove(lastMoveStr) {
    if (!lastMoveStr || lastMoveStr.length < 4) return null;
    return {
      from: lastMoveStr.slice(0, 2),
      to: lastMoveStr.slice(2, 4)
    };
  }

  async function fetchRandomPuzzle() {
    clearAutoTimers();
    puzzlePhase = "loading";
    selectedSquare = null;
    pendingPromo = null;
    promoOverlay.classList.add("hidden");
    boardLoadingOverlay.classList.remove("hidden");
    boardLoadingOverlay.innerHTML = `
      <div class="spinner" aria-hidden="true"></div>
      <p>Se încarcă un exercițiu aleator de pe lichess.org…</p>
    `;
    setStatus("loading", "⏳", "Se descarcă exercițiul…", "Conectare la API-ul public lichess.org.");

    const diff = difficultySelect.value;
    const previousId = currentData && currentData.puzzle ? currentData.puzzle.id : null;

    try {
      let data = null;
      for (let attempt = 0; attempt < 2; attempt++) {
        const params = new URLSearchParams();
        if (diff) params.set("difficulty", diff);
        params.set("_", String(Date.now() + attempt));

        const res = await fetch(`${LICHESS_API_BASE}?${params.toString()}`, {
          cache: "no-store",
          headers: { Accept: "application/json" }
        });
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        data = await res.json();
        if (!previousId || data?.puzzle?.id !== previousId) {
          break;
        }
      }

      if (!data || !data.puzzle || !data.puzzle.fen || !Array.isArray(data.puzzle.solution)) {
        throw new Error("Răspuns invalid de la lichess.org");
      }

      loadPuzzleData(data);
    } catch (err) {
      puzzlePhase = "error";
      boardLoadingOverlay.classList.remove("hidden");
      boardLoadingOverlay.innerHTML = `
        <p style="color: #fca5a5; font-weight: 600;">Nu s-a putut încărca exercițiul de la lichess.org</p>
        <p style="font-size: 0.85rem;">Verifică conexiunea la internet (${escapeHtml(err.message)}).</p>
        <button type="button" class="btn btn-primary btn-sm" id="retryLoadBtn">Încearcă din nou</button>
      `;
      const retryBtn = document.getElementById("retryLoadBtn");
      if (retryBtn) retryBtn.addEventListener("click", fetchRandomPuzzle);
      setStatus("error", "⚠️", "Eroare la încărcare", "Apasă „Exercițiu Aleator Nou” pentru a reîncerca.");
    }
  }

  function loadPuzzleData(data) {
    currentData = data;
    resetCurrentPuzzleState();
    renderMetadata();
    boardLoadingOverlay.classList.add("hidden");
  }

  function resetCurrentPuzzleState() {
    if (!currentData) return;
    clearAutoTimers();
    const { puzzle } = currentData;
    boardState = C.parseFen(puzzle.fen);
    initialStatus = C.getGameStatus(boardState);
    playerColor = boardState.turn;
    boardOrientation = playerColor;
    solutionIndex = 0;
    puzzlePhase = "playing";
    hadMistake = false;
    usedHelp = false;
    hintLevel = 0;
    selectedSquare = null;
    pendingPromo = null;
    promoOverlay.classList.add("hidden");
    lastMoveSquares = parseLastMove(puzzle.lastMove);
    wrongFlashSquare = null;
    playedMoves = [];

    const sideLabel = playerColor === "w" ? "Albul" : "Negru";
    const sideIcon = playerColor === "w" ? "♔" : "♚";
    setStatus(
      "playing",
      sideIcon,
      `Rândul tău (${sideLabel})`,
      `Găsește cea mai bună mutare! (${Math.ceil(puzzle.solution.length / 2)} ${
        Math.ceil(puzzle.solution.length / 2) === 1 ? "mutare" : "mutări"
      } de găsit)`
    );

    renderPlayerStrips();
    renderBoard();
    renderMovesList();
  }

  function renderPlayerStrips() {
    if (!currentData) return;
    const players = (currentData.game && currentData.game.players) || [];
    const whiteP = players.find((p) => p.color === "white") || { name: "Alb", rating: null };
    const blackP = players.find((p) => p.color === "black") || { name: "Negru", rating: null };

    const topIsWhite = boardOrientation === "b";
    const topP = topIsWhite ? whiteP : blackP;
    const bottomP = topIsWhite ? blackP : whiteP;

    topColorChip.className = `color-chip ${topIsWhite ? "white" : "black"}`;
    topPlayerName.textContent = topP.name || (topIsWhite ? "Alb" : "Negru");
    topPlayerRating.textContent = topP.rating ? `(${topP.rating})` : "";

    bottomColorChip.className = `color-chip ${topIsWhite ? "black" : "white"}`;
    bottomPlayerName.textContent = bottomP.name || (topIsWhite ? "Negru" : "Alb");
    bottomPlayerRating.textContent = bottomP.rating ? `(${bottomP.rating})` : "";

    if (puzzlePhase === "solved") {
      turnPill.textContent = "Rezolvat ✓";
    } else if (puzzlePhase === "failed_revealed") {
      turnPill.textContent = "Soluție afișată";
    } else if (boardState) {
      turnPill.textContent = boardState.turn === "w" ? "Albul mută" : "Negrul mută";
    }
  }

  function renderMetadata() {
    if (!currentData) return;
    const { game, puzzle } = currentData;

    puzzleIdBadge.textContent = `#${puzzle.id}`;
    lichessPuzzleLink.href = `https://lichess.org/training/${encodeURIComponent(puzzle.id)}`;

    metaRating.textContent = puzzle.rating ? String(puzzle.rating) : "—";
    metaPlays.textContent = puzzle.plays ? puzzle.plays.toLocaleString("ro-RO") : "—";
    const playerSteps = Math.ceil(puzzle.solution.length / 2);
    metaMovesCount.textContent = `${playerSteps} ${playerSteps === 1 ? "mutare" : "mutări"}`;

    const perfName = game && game.perf ? game.perf.name : "Standard";
    const clock = game && game.clock ? ` ${game.clock}` : "";
    metaPerf.textContent = `${perfName}${clock}`;

    const themes = Array.isArray(puzzle.themes) ? puzzle.themes : [];
    if (themes.length === 0) {
      themeTags.innerHTML = '<span class="badge">Tactică generală</span>';
    } else {
      themeTags.innerHTML = themes
        .map((t) => `<span class="badge badge-method">${escapeHtml(translateTheme(t))}</span>`)
        .join("");
    }

    if (game && game.id) {
      const players = game.players || [];
      const w = players.find((p) => p.color === "white");
      const b = players.find((p) => p.color === "black");
      const wText = w ? `${w.name} (${w.rating || "?"})` : "Alb";
      const bText = b ? `${b.name} (${b.rating || "?"})` : "Negru";
      sourceGameText.textContent = `${wText} vs ${bText}`;
      const plyHash = typeof puzzle.initialPly === "number" ? `#${puzzle.initialPly}` : "";
      lichessGameLink.href = `https://lichess.org/${encodeURIComponent(game.id)}${plyHash}`;
      lichessGameLink.style.display = "inline";
    } else {
      sourceGameText.textContent = "Partidă Lichess";
      lichessGameLink.style.display = "none";
    }
  }

  function renderMovesList() {
    if (playedMoves.length === 0) {
      movesList.innerHTML = '<span class="moves-empty">Nicio mutare încă. Mută piesa pe tablă!</span>';
      return;
    }

    movesList.innerHTML = playedMoves
      .map((m, idx) => {
        const cls = m.byPlayer ? "player-move" : "opponent-move";
        return `<span class="move-chip ${cls}">${idx + 1}. ${escapeHtml(m.san)}</span>`;
      })
      .join("");
  }

  function renderBoard() {
    if (!boardState) return;
    const status = C.getGameStatus(boardState);
    const canInteract = puzzlePhase === "playing" && boardState.turn === playerColor;

    const legalFromSelected = selectedSquare
      ? status.legalMoves.filter((m) => m.from === selectedSquare)
      : [];
    const targetMap = new Map();
    for (const m of legalFromSelected) {
      if (!targetMap.has(m.to)) targetMap.set(m.to, []);
      targetMap.get(m.to).push(m);
    }

    let hintFrom = null;
    let hintTo = null;
    if (hintLevel > 0 && currentData && solutionIndex < currentData.puzzle.solution.length) {
      const nextUci = currentData.puzzle.solution[solutionIndex];
      hintFrom = nextUci.slice(0, 2);
      if (hintLevel >= 2) {
        hintTo = nextUci.slice(2, 4);
      }
    }

    const rowIndices = boardOrientation === "w" ? [0, 1, 2, 3, 4, 5, 6, 7] : [7, 6, 5, 4, 3, 2, 1, 0];
    const colIndices = boardOrientation === "w" ? [0, 1, 2, 3, 4, 5, 6, 7] : [7, 6, 5, 4, 3, 2, 1, 0];

    const frag = document.createDocumentFragment();

    rowIndices.forEach((r, visualRowIdx) => {
      colIndices.forEach((c, visualColIdx) => {
        const sq = C.rcToSq(r, c);
        const isLight = (r + c) % 2 === 0;
        const piece = boardState.board[r][c];
        const sqEl = document.createElement("div");

        const classes = ["square", isLight ? "light" : "dark"];
        if (lastMoveSquares && (lastMoveSquares.from === sq || lastMoveSquares.to === sq)) {
          classes.push("last-move");
        }
        if (selectedSquare === sq) {
          classes.push("selected");
        }
        if (hintFrom === sq) {
          classes.push("hint-from");
        }
        if (hintTo === sq) {
          classes.push("hint-to");
        }
        if (wrongFlashSquare === sq) {
          classes.push("wrong-flash");
        }
        if (status.inCheck && status.kingSquare === sq) {
          classes.push("in-check");
        }
        if (canInteract && piece && C.pieceColor(piece) === playerColor) {
          classes.push("draggable");
        }
        if (targetMap.has(sq)) {
          const sample = targetMap.get(sq)[0];
          classes.push(sample.capture || piece ? "legal-capture" : "legal-target");
        }

        sqEl.className = classes.join(" ");
        sqEl.dataset.square = sq;
        sqEl.setAttribute("role", "gridcell");
        sqEl.setAttribute("aria-label", sq);

        // Edge coordinates
        if (visualColIdx === 0) {
          const rankSpan = document.createElement("span");
          rankSpan.className = "coord-rank";
          rankSpan.textContent = String(8 - r);
          sqEl.appendChild(rankSpan);
        }
        if (visualRowIdx === 7) {
          const fileSpan = document.createElement("span");
          fileSpan.className = "coord-file";
          fileSpan.textContent = "abcdefgh"[c];
          sqEl.appendChild(fileSpan);
        }

        if (piece && PIECE_SVGS[piece]) {
          sqEl.insertAdjacentHTML("beforeend", PIECE_SVGS[piece]);
        }

        frag.appendChild(sqEl);
      });
    });

    chessBoardEl.innerHTML = "";
    chessBoardEl.appendChild(frag);
    renderPlayerStrips();
  }

  function handleSquareInteraction(sq) {
    if (puzzlePhase !== "playing" || !boardState || boardState.turn !== playerColor) return;
    if (pendingPromo) return;

    const status = C.getGameStatus(boardState);
    const [r, c] = C.sqToRC(sq);
    const clickedPiece = boardState.board[r][c];
    const isOwnPiece = clickedPiece && C.pieceColor(clickedPiece) === playerColor;

    // If a square is already selected, check if sq is a legal move destination
    if (selectedSquare && selectedSquare !== sq) {
      const matchingMoves = status.legalMoves.filter(
        (m) => m.from === selectedSquare && m.to === sq
      );
      if (matchingMoves.length > 0) {
        if (matchingMoves.length > 1 && matchingMoves[0].promo) {
          openPromotionPicker(selectedSquare, sq, matchingMoves);
          return;
        }
        submitPlayerMove(matchingMoves[0]);
        return;
      }
    }

    // Select or deselect own piece
    if (isOwnPiece) {
      selectedSquare = selectedSquare === sq ? null : sq;
      renderBoard();
    } else if (selectedSquare) {
      selectedSquare = null;
      renderBoard();
    }
  }

  function openPromotionPicker(from, to, moves) {
    pendingPromo = { from, to, moves };
    promoOptionsEl.innerHTML = "";
    const order = ["q", "r", "b", "n"];
    for (const promoChar of order) {
      const move = moves.find((m) => m.promo === promoChar);
      if (!move) continue;
      const key = playerColor === "w" ? promoChar.toUpperCase() : promoChar.toLowerCase();
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "promo-btn";
      btn.innerHTML = PIECE_SVGS[key];
      btn.addEventListener("click", () => {
        promoOverlay.classList.add("hidden");
        pendingPromo = null;
        submitPlayerMove(move);
      });
      promoOptionsEl.appendChild(btn);
    }
    promoOverlay.classList.remove("hidden");
  }

  function submitPlayerMove(move) {
    if (!currentData || puzzlePhase !== "playing") return;
    const solution = currentData.puzzle.solution;
    const expectedUci = solution[solutionIndex];
    const playedUci = C.moveToUci(move);

    const nextState = C.applyMove(boardState, move);
    const nextStatus = C.getGameStatus(nextState);
    const isLastExpected = solutionIndex === solution.length - 1;
    const isAltMate = isLastExpected && nextStatus.isCheckmate;

    if (playedUci === expectedUci || isAltMate) {
      const san = C.moveToSan(boardState, move);
      boardState = nextState;
      lastMoveSquares = { from: move.from, to: move.to };
      selectedSquare = null;
      hintLevel = 0;
      solutionIndex += 1;
      playedMoves.push({ san, byPlayer: true });
      renderMovesList();

      if (solutionIndex >= solution.length || nextStatus.isCheckmate) {
        finishPuzzleSolved();
      } else {
        puzzlePhase = "animating";
        setStatus("playing", "✓", "Mutare corectă!", "Adversarul răspunde…");
        renderBoard();
        const timer = setTimeout(playOpponentReply, 440);
        autoTimers.push(timer);
      }
    } else {
      // Wrong move: keep boardState unchanged and flash feedback
      hadMistake = true;
      selectedSquare = null;
      wrongFlashSquare = move.to;
      setStatus(
        "error",
        "✕",
        "Nu este cea mai bună mutare",
        "Încearcă o altă continuare sau folosește butonul „Indiciu”."
      );
      renderBoard();
      const timer = setTimeout(() => {
        wrongFlashSquare = null;
        renderBoard();
      }, 460);
      autoTimers.push(timer);
    }
  }

  function playOpponentReply() {
    if (!currentData) return;
    const uci = currentData.puzzle.solution[solutionIndex];
    const move = C.findLegalMoveByUci(boardState, uci);
    if (!move) {
      finishPuzzleSolved();
      return;
    }

    const san = C.moveToSan(boardState, move);
    boardState = C.applyMove(boardState, move);
    lastMoveSquares = { from: move.from, to: move.to };
    solutionIndex += 1;
    playedMoves.push({ san, byPlayer: false });
    renderMovesList();

    if (solutionIndex >= currentData.puzzle.solution.length) {
      finishPuzzleSolved();
      return;
    }

    puzzlePhase = "playing";
    const sideLabel = playerColor === "w" ? "Albul" : "Negru";
    const sideIcon = playerColor === "w" ? "♔" : "♚";
    setStatus("playing", sideIcon, `Continuă (${sideLabel})`, "Găsește următoarea mutare corectă!");
    renderBoard();
  }

  function finishPuzzleSolved() {
    puzzlePhase = "solved";
    selectedSquare = null;
    hintLevel = 0;

    if (!usedHelp) {
      stats.solved += 1;
      if (!hadMistake) {
        stats.streak += 1;
        stats.clean += 1;
      } else {
        stats.streak = 0;
      }
      saveStats();
    }

    const msg = usedHelp
      ? "Exercițiu finalizat cu ajutorul indiciilor."
      : hadMistake
      ? "Ai găsit soluția! Încearcă un exercițiu nou pentru serie fără greșeală."
      : "Rezolvat perfect din prima încercare!";

    setStatus("success", "🏆", "Felicitări! Exercițiu rezolvat!", msg);
    renderBoard();
    showToast("Exercițiu rezolvat!");
  }

  function showHint() {
    if (!currentData || puzzlePhase !== "playing") return;
    usedHelp = true;
    hintLevel = hintLevel < 2 ? hintLevel + 1 : 2;
    const uci = currentData.puzzle.solution[solutionIndex];
    const fromSq = uci.slice(0, 2);
    const toSq = uci.slice(2, 4);
    if (hintLevel === 1) {
      setStatus("playing", "💡", `Indiciu: piesa de pe ${fromSq}`, "Apasă din nou „Indiciu” pentru a vedea și câmpul țintă.");
    } else {
      setStatus("playing", "💡", `Indiciu complet: ${fromSq} → ${toSq}`, "Executând această mutare continui combinația.");
    }
    renderBoard();
  }

  function revealSolution() {
    if (!currentData || (puzzlePhase !== "playing" && puzzlePhase !== "animating")) return;
    clearAutoTimers();
    usedHelp = true;
    stats.streak = 0;
    saveStats();
    puzzlePhase = "failed_revealed";
    selectedSquare = null;
    hintLevel = 0;

    setStatus("playing", "👁", "Se redă soluția…", "Urmărește secvența corectă pe tablă.");

    function stepNext() {
      if (!currentData || puzzlePhase !== "failed_revealed") return;
      const sol = currentData.puzzle.solution;
      if (solutionIndex >= sol.length) {
        setStatus("success", "👁", "Soluția completă a fost afișată", "Apasă „Exercițiu Aleator Nou” pentru următorul puzzle.");
        renderBoard();
        return;
      }
      const uci = sol[solutionIndex];
      const move = C.findLegalMoveByUci(boardState, uci);
      if (!move) return;
      const san = C.moveToSan(boardState, move);
      const byPlayer = solutionIndex % 2 === 0;
      boardState = C.applyMove(boardState, move);
      lastMoveSquares = { from: move.from, to: move.to };
      solutionIndex += 1;
      playedMoves.push({ san, byPlayer });
      renderMovesList();
      renderBoard();
      const timer = setTimeout(stepNext, 650);
      autoTimers.push(timer);
    }

    stepNext();
  }

  // Board pointer interactions (supports both click/tap and drag-drop)
  chessBoardEl.addEventListener("pointerdown", (e) => {
    const sqEl = e.target.closest(".square");
    if (!sqEl) return;
    pointerStartSquare = sqEl.dataset.square;
  });

  chessBoardEl.addEventListener("pointerup", (e) => {
    const sqEl = e.target.closest(".square");
    if (!sqEl) {
      pointerStartSquare = null;
      return;
    }
    const endSquare = sqEl.dataset.square;

    if (pointerStartSquare && pointerStartSquare !== endSquare) {
      // Drag gesture from pointerStartSquare to endSquare
      if (puzzlePhase === "playing" && boardState && boardState.turn === playerColor && !pendingPromo) {
        const status = C.getGameStatus(boardState);
        const matchingMoves = status.legalMoves.filter(
          (m) => m.from === pointerStartSquare && m.to === endSquare
        );
        if (matchingMoves.length > 0) {
          if (matchingMoves.length > 1 && matchingMoves[0].promo) {
            openPromotionPicker(pointerStartSquare, endSquare, matchingMoves);
          } else {
            submitPlayerMove(matchingMoves[0]);
          }
          pointerStartSquare = null;
          return;
        }
      }
    }

    pointerStartSquare = null;
    handleSquareInteraction(endSquare);
  });

  // Buttons
  newPuzzleBtn.addEventListener("click", fetchRandomPuzzle);
  difficultySelect.addEventListener("change", fetchRandomPuzzle);

  flipBoardBtn.addEventListener("click", () => {
    boardOrientation = boardOrientation === "w" ? "b" : "w";
    renderBoard();
  });

  hintBtn.addEventListener("click", showHint);
  solutionBtn.addEventListener("click", revealSolution);
  resetPuzzleBtn.addEventListener("click", () => {
    if (!currentData) return;
    resetCurrentPuzzleState();
    showToast("Exercițiul a fost resetat.");
  });

  function copyCurrentFen() {
    if (!boardState) return;
    const fen = C.toFen(boardState);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(fen).then(
        () => showToast("FEN copiat în clipboard!"),
        () => showToast(`FEN: ${fen}`)
      );
    } else {
      showToast(`FEN: ${fen}`);
    }
  }

  copyFenBtn.addEventListener("click", copyCurrentFen);
  copyFenBtn.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      copyCurrentFen();
    }
  });

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = String(text);
    return div.innerHTML;
  }

  // Initialize
  renderStats();
  fetchRandomPuzzle();
})();
