(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.ChessEngine = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const FILES = "abcdefgh";

  function isWhitePiece(piece) {
    return Boolean(piece && piece === piece.toUpperCase());
  }

  function pieceColor(piece) {
    if (!piece) return null;
    return piece === piece.toUpperCase() ? "w" : "b";
  }

  function sqToRC(sq) {
    const c = FILES.indexOf(sq[0]);
    const r = 8 - parseInt(sq[1], 10);
    return [r, c];
  }

  function rcToSq(r, c) {
    return FILES[c] + String(8 - r);
  }

  function inBounds(r, c) {
    return r >= 0 && r < 8 && c >= 0 && c < 8;
  }

  function cloneBoard(board) {
    return board.map((row) => row.slice());
  }

  function cloneState(state) {
    return {
      board: cloneBoard(state.board),
      turn: state.turn,
      castling: { ...state.castling },
      ep: state.ep,
      halfmove: state.halfmove,
      fullmove: state.fullmove
    };
  }

  function parseFen(fen) {
    const parts = fen.trim().split(/\s+/);
    const rows = parts[0].split("/");
    const board = Array.from({ length: 8 }, () => Array(8).fill(null));

    for (let r = 0; r < 8; r++) {
      let c = 0;
      for (const ch of rows[r]) {
        if (ch >= "1" && ch <= "8") {
          c += parseInt(ch, 10);
        } else {
          board[r][c] = ch;
          c += 1;
        }
      }
    }

    const turn = parts[1] === "b" ? "b" : "w";
    const castlingStr = parts[2] || "-";
    const castling = {
      K: castlingStr.includes("K"),
      Q: castlingStr.includes("Q"),
      k: castlingStr.includes("k"),
      q: castlingStr.includes("q")
    };
    const ep = parts[3] && parts[3] !== "-" ? parts[3] : null;
    const halfmove = parseInt(parts[4] || "0", 10) || 0;
    const fullmove = parseInt(parts[5] || "1", 10) || 1;

    return { board, turn, castling, ep, halfmove, fullmove };
  }

  function toFen(state) {
    const rows = [];
    for (let r = 0; r < 8; r++) {
      let rowStr = "";
      let empty = 0;
      for (let c = 0; c < 8; c++) {
        const p = state.board[r][c];
        if (!p) {
          empty += 1;
        } else {
          if (empty > 0) {
            rowStr += String(empty);
            empty = 0;
          }
          rowStr += p;
        }
      }
      if (empty > 0) rowStr += String(empty);
      rows.push(rowStr);
    }

    let castling = "";
    if (state.castling.K) castling += "K";
    if (state.castling.Q) castling += "Q";
    if (state.castling.k) castling += "k";
    if (state.castling.q) castling += "q";
    if (!castling) castling = "-";

    return [
      rows.join("/"),
      state.turn,
      castling,
      state.ep || "-",
      state.halfmove,
      state.fullmove
    ].join(" ");
  }

  function isSquareAttacked(state, targetR, targetC, byColor) {
    const board = state.board;

    // Pawns
    const pawnDir = byColor === "w" ? 1 : -1;
    const pawnPiece = byColor === "w" ? "P" : "p";
    for (const dc of [-1, 1]) {
      const pr = targetR + pawnDir;
      const pc = targetC + dc;
      if (inBounds(pr, pc) && board[pr][pc] === pawnPiece) {
        return true;
      }
    }

    // Knights
    const knightPiece = byColor === "w" ? "N" : "n";
    const knightOffsets = [
      [-2, -1], [-2, 1], [-1, -2], [-1, 2],
      [1, -2], [1, 2], [2, -1], [2, 1]
    ];
    for (const [dr, dc] of knightOffsets) {
      const nr = targetR + dr;
      const nc = targetC + dc;
      if (inBounds(nr, nc) && board[nr][nc] === knightPiece) {
        return true;
      }
    }

    // Kings
    const kingPiece = byColor === "w" ? "K" : "k";
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        const kr = targetR + dr;
        const kc = targetC + dc;
        if (inBounds(kr, kc) && board[kr][kc] === kingPiece) {
          return true;
        }
      }
    }

    // Bishops / Queens (diagonals)
    const bishopPiece = byColor === "w" ? "B" : "b";
    const queenPiece = byColor === "w" ? "Q" : "q";
    const diagDirs = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
    for (const [dr, dc] of diagDirs) {
      let r = targetR + dr;
      let c = targetC + dc;
      while (inBounds(r, c)) {
        const p = board[r][c];
        if (p) {
          if (p === bishopPiece || p === queenPiece) return true;
          break;
        }
        r += dr;
        c += dc;
      }
    }

    // Rooks / Queens (orthogonals)
    const rookPiece = byColor === "w" ? "R" : "r";
    const orthoDirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    for (const [dr, dc] of orthoDirs) {
      let r = targetR + dr;
      let c = targetC + dc;
      while (inBounds(r, c)) {
        const p = board[r][c];
        if (p) {
          if (p === rookPiece || p === queenPiece) return true;
          break;
        }
        r += dr;
        c += dc;
      }
    }

    return false;
  }

  function findKing(state, color) {
    const king = color === "w" ? "K" : "k";
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (state.board[r][c] === king) {
          return [r, c];
        }
      }
    }
    return null;
  }

  function isKingInCheck(state, color) {
    const kp = findKing(state, color);
    if (!kp) return false;
    const enemy = color === "w" ? "b" : "w";
    return isSquareAttacked(state, kp[0], kp[1], enemy);
  }

  function applyMoveRaw(state, move) {
    const next = cloneState(state);
    const board = next.board;
    const [fr, fc] = sqToRC(move.from);
    const [tr, tc] = sqToRC(move.to);
    const piece = board[fr][fc];
    const color = pieceColor(piece);
    const lower = piece.toLowerCase();
    const targetPiece = board[tr][tc];

    board[fr][fc] = null;
    if (move.promo) {
      board[tr][tc] = color === "w" ? move.promo.toUpperCase() : move.promo.toLowerCase();
    } else {
      board[tr][tc] = piece;
    }

    if (lower === "p" && move.epCapture) {
      const capRow = color === "w" ? tr + 1 : tr - 1;
      board[capRow][tc] = null;
    }

    if (lower === "k" && Math.abs(tc - fc) === 2) {
      if (tc === 6) {
        board[fr][5] = board[fr][7];
        board[fr][7] = null;
      } else if (tc === 2) {
        board[fr][3] = board[fr][0];
        board[fr][0] = null;
      }
    }

    if (lower === "p" && Math.abs(tr - fr) === 2) {
      const epRow = (fr + tr) / 2;
      next.ep = rcToSq(epRow, fc);
    } else {
      next.ep = null;
    }

    if (piece === "K") {
      next.castling.K = false;
      next.castling.Q = false;
    } else if (piece === "k") {
      next.castling.k = false;
      next.castling.q = false;
    }
    if (move.from === "h1" || move.to === "h1") next.castling.K = false;
    if (move.from === "a1" || move.to === "a1") next.castling.Q = false;
    if (move.from === "h8" || move.to === "h8") next.castling.k = false;
    if (move.from === "a8" || move.to === "a8") next.castling.q = false;

    if (lower === "p" || targetPiece || move.epCapture) {
      next.halfmove = 0;
    } else {
      next.halfmove += 1;
    }

    if (color === "b") {
      next.fullmove += 1;
    }
    next.turn = color === "w" ? "b" : "w";

    return next;
  }

  function generatePseudoMoves(state) {
    const moves = [];
    const board = state.board;
    const color = state.turn;
    const enemy = color === "w" ? "b" : "w";

    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const piece = board[r][c];
        if (!piece || pieceColor(piece) !== color) continue;

        const from = rcToSq(r, c);
        const lower = piece.toLowerCase();

        if (lower === "p") {
          const dir = color === "w" ? -1 : 1;
          const startRow = color === "w" ? 6 : 1;
          const promoRow = color === "w" ? 0 : 7;

          const r1 = r + dir;
          if (inBounds(r1, c) && !board[r1][c]) {
            const to = rcToSq(r1, c);
            if (r1 === promoRow) {
              for (const promo of ["q", "r", "b", "n"]) {
                moves.push({ from, to, promo, piece, capture: false });
              }
            } else {
              moves.push({ from, to, piece, capture: false });
              const r2 = r + 2 * dir;
              if (r === startRow && inBounds(r2, c) && !board[r2][c]) {
                moves.push({ from, to: rcToSq(r2, c), piece, capture: false });
              }
            }
          }

          for (const dc of [-1, 1]) {
            const nc = c + dc;
            if (!inBounds(r1, nc)) continue;
            const to = rcToSq(r1, nc);
            const target = board[r1][nc];
            if (target && pieceColor(target) === enemy) {
              if (r1 === promoRow) {
                for (const promo of ["q", "r", "b", "n"]) {
                  moves.push({ from, to, promo, piece, capture: true });
                }
              } else {
                moves.push({ from, to, piece, capture: true });
              }
            } else if (state.ep && to === state.ep) {
              moves.push({ from, to, piece, capture: true, epCapture: true });
            }
          }
        } else if (lower === "n") {
          const offsets = [
            [-2, -1], [-2, 1], [-1, -2], [-1, 2],
            [1, -2], [1, 2], [2, -1], [2, 1]
          ];
          for (const [dr, dc] of offsets) {
            const nr = r + dr;
            const nc = c + dc;
            if (!inBounds(nr, nc)) continue;
            const target = board[nr][nc];
            if (!target || pieceColor(target) === enemy) {
              moves.push({ from, to: rcToSq(nr, nc), piece, capture: Boolean(target) });
            }
          }
        } else if (lower === "b" || lower === "r" || lower === "q") {
          const dirs = [];
          if (lower === "b" || lower === "q") {
            dirs.push([-1, -1], [-1, 1], [1, -1], [1, 1]);
          }
          if (lower === "r" || lower === "q") {
            dirs.push([-1, 0], [1, 0], [0, -1], [0, 1]);
          }
          for (const [dr, dc] of dirs) {
            let nr = r + dr;
            let nc = c + dc;
            while (inBounds(nr, nc)) {
              const target = board[nr][nc];
              if (!target) {
                moves.push({ from, to: rcToSq(nr, nc), piece, capture: false });
              } else {
                if (pieceColor(target) === enemy) {
                  moves.push({ from, to: rcToSq(nr, nc), piece, capture: true });
                }
                break;
              }
              nr += dr;
              nc += dc;
            }
          }
        } else if (lower === "k") {
          for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
              if (dr === 0 && dc === 0) continue;
              const nr = r + dr;
              const nc = c + dc;
              if (!inBounds(nr, nc)) continue;
              const target = board[nr][nc];
              if (!target || pieceColor(target) === enemy) {
                moves.push({ from, to: rcToSq(nr, nc), piece, capture: Boolean(target) });
              }
            }
          }

          if (color === "w" && r === 7 && c === 4 && !isSquareAttacked(state, 7, 4, "b")) {
            if (
              state.castling.K &&
              board[7][7] === "R" &&
              !board[7][5] &&
              !board[7][6] &&
              !isSquareAttacked(state, 7, 5, "b") &&
              !isSquareAttacked(state, 7, 6, "b")
            ) {
              moves.push({ from: "e1", to: "g1", piece, capture: false, castle: "K" });
            }
            if (
              state.castling.Q &&
              board[7][0] === "R" &&
              !board[7][1] &&
              !board[7][2] &&
              !board[7][3] &&
              !isSquareAttacked(state, 7, 3, "b") &&
              !isSquareAttacked(state, 7, 2, "b")
            ) {
              moves.push({ from: "e1", to: "c1", piece, capture: false, castle: "Q" });
            }
          } else if (color === "b" && r === 0 && c === 4 && !isSquareAttacked(state, 0, 4, "w")) {
            if (
              state.castling.k &&
              board[0][7] === "r" &&
              !board[0][5] &&
              !board[0][6] &&
              !isSquareAttacked(state, 0, 5, "w") &&
              !isSquareAttacked(state, 0, 6, "w")
            ) {
              moves.push({ from: "e8", to: "g8", piece, capture: false, castle: "k" });
            }
            if (
              state.castling.q &&
              board[0][0] === "r" &&
              !board[0][1] &&
              !board[0][2] &&
              !board[0][3] &&
              !isSquareAttacked(state, 0, 3, "w") &&
              !isSquareAttacked(state, 0, 2, "w")
            ) {
              moves.push({ from: "e8", to: "c8", piece, capture: false, castle: "q" });
            }
          }
        }
      }
    }

    return moves;
  }

  function getLegalMoves(state) {
    const pseudo = generatePseudoMoves(state);
    const color = state.turn;
    return pseudo.filter((move) => {
      const next = applyMoveRaw(state, move);
      return !isKingInCheck(next, color);
    });
  }

  function moveToUci(move) {
    return move.from + move.to + (move.promo || "");
  }

  function findLegalMoveByUci(state, uci) {
    const legal = getLegalMoves(state);
    return legal.find((m) => moveToUci(m) === uci) || null;
  }

  function moveToSan(state, move, allLegalMoves) {
    const legal = allLegalMoves || getLegalMoves(state);
    const lower = move.piece.toLowerCase();
    let san = "";

    if (move.castle) {
      san = move.castle.toLowerCase() === "k" ? "O-O" : "O-O-O";
    } else if (lower === "p") {
      if (move.capture) {
        san += move.from[0] + "x";
      }
      san += move.to;
      if (move.promo) {
        san += "=" + move.promo.toUpperCase();
      }
    } else {
      san += lower.toUpperCase();
      const others = legal.filter(
        (m) => m.piece === move.piece && m.to === move.to && m.from !== move.from
      );
      if (others.length > 0) {
        const sameFile = others.some((m) => m.from[0] === move.from[0]);
        const sameRank = others.some((m) => m.from[1] === move.from[1]);
        if (!sameFile) {
          san += move.from[0];
        } else if (!sameRank) {
          san += move.from[1];
        } else {
          san += move.from;
        }
      }
      if (move.capture) {
        san += "x";
      }
      san += move.to;
    }

    const next = applyMoveRaw(state, move);
    if (isKingInCheck(next, next.turn)) {
      const nextLegal = getLegalMoves(next);
      san += nextLegal.length === 0 ? "#" : "+";
    }
    return san;
  }

  function getGameStatus(state) {
    const legalMoves = getLegalMoves(state);
    const inCheck = isKingInCheck(state, state.turn);
    const kingPos = findKing(state, state.turn);
    return {
      legalMoves,
      inCheck,
      kingSquare: kingPos ? rcToSq(kingPos[0], kingPos[1]) : null,
      isCheckmate: inCheck && legalMoves.length === 0,
      isStalemate: !inCheck && legalMoves.length === 0
    };
  }

  return {
    parseFen,
    toFen,
    sqToRC,
    rcToSq,
    pieceColor,
    isWhitePiece,
    getLegalMoves,
    applyMove: applyMoveRaw,
    isKingInCheck,
    findLegalMoveByUci,
    moveToUci,
    moveToSan,
    getGameStatus
  };
});
