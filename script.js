/**
 * Tabuleiro Master: Xadrez (com Livro de Aberturas + Minimax Alpha-Beta) & Damas
 * Com animações fluidas FLIP e Modo VS Local
 */

const PIECE_SVGS = {
  wK: `<svg viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6M20 8h5" stroke-linejoin="miter"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5" fill="#fff" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z" fill="#fff"/><path d="M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0"/></g></svg>`,
  wQ: `<svg viewBox="0 0 45 45"><g fill="#fff" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM24.5 7.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM41 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM16 8.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM33 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0z"/><path d="M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-14V25L7 14l2 12z" stroke-linecap="butt"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z" stroke-linecap="butt"/><path d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0" fill="none"/></g></svg>`,
  wR: `<svg viewBox="0 0 45 45"><g fill="#fff" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5" stroke-linecap="butt"/><path d="M34 14l-3 3H14l-3-3"/><path d="M31 17v12.5H14V17" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M31 29.5l1.5 2.5h-20l1.5-2.5"/><path d="M11 14h23" fill="none" stroke-linejoin="miter"/></g></svg>`,
  wB: `<svg viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><g fill="#fff" stroke-linecap="butt"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.35.49-2.32.47-3-.5 1.35-1.46 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><path d="M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z"/></g><path d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" stroke-linejoin="miter"/></g></svg>`,
  wN: `<svg viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21" fill="#fff"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3" fill="#fff"/><path d="M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 1 1 1 0z" fill="#000"/><path d="M14.933 15.75a.5 1.5 30 1 1-.866-.5.5 1.5 30 1 1 .866.5z" fill="#000"/></g></svg>`,
  wP: `<svg viewBox="0 0 45 45"><path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="#fff" stroke="#000" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  bK: `<svg viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6" stroke-linejoin="miter"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5" fill="#000" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z" fill="#000"/><path d="M20 8h5" stroke-linejoin="miter"/><path d="M32 29.5s8.5-4 6.03-9.65C34.15 14 25 18 22.5 24.5l.01 2.1-.01-2.1C20 18 9.906 14 6.997 19.85c-2.497 5.65 4.853 9 4.853 9M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0" stroke="#ececec"/></g></svg>`,
  bQ: `<svg viewBox="0 0 45 45"><g fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><g stroke="none"><circle cx="6" cy="12" r="2.75"/><circle cx="14" cy="9" r="2.75"/><circle cx="22.5" cy="8" r="2.75"/><circle cx="31" cy="9" r="2.75"/><circle cx="39" cy="12" r="2.75"/></g><path d="M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5 9 26z" stroke-linecap="butt"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z" stroke-linecap="butt"/><path d="M11 38.5a35 35 1 0 0 23 0" fill="none" stroke-linecap="butt"/><path d="M11 29a35 35 1 0 1 23 0M12.5 31.5h20M11.5 34.5a35 35 1 0 0 22 0M10.5 37.5a35 35 1 0 0 24 0" fill="none" stroke="#ececec"/></g></svg>`,
  bR: `<svg viewBox="0 0 45 45"><g fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zM12.5 32l1.5-2.5h17l1.5 2.5h-20zM12 36v-4h21v4H12z" stroke-linecap="butt"/><path d="M14 29.5v-13h17v13H14z" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M14 16.5L11 14h23l-3 2.5H14zM11 14V9h4v2h5V9h5v2h5V9h4v5H11z" stroke-linecap="butt"/><path d="M12 35.5h21M13 31.5h19M14 29.5h17M14 16.5h17M11 14h23" fill="none" stroke="#ececec" stroke-width="1" stroke-linejoin="miter"/></g></svg>`,
  bB: `<svg viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><g fill="#000" stroke-linecap="butt"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.35.49-2.32.47-3-.5 1.35-1.46 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><path d="M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z"/></g><path d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" stroke="#ececec" stroke-linejoin="miter"/></g></svg>`,
  bN: `<svg viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21" fill="#000"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3" fill="#000"/><path d="M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 1 1 1 0z" fill="#ececec" stroke="#ececec"/><path d="M14.933 15.75a.5 1.5 30 1 1-.866-.5.5 1.5 30 1 1 .866.5z" fill="#ececec" stroke="#ececec"/><path d="M24.55 10.4l-.45 1.45.5.15c3.15 1 5.65 2.49 7.9 6.75S35.75 29.06 35.25 39l-.05.5h2.25l.05-.5c.5-10.06-.88-16.85-3.25-21.34-2.37-4.49-5.79-6.64-9.19-7.16l-.51-.1z" fill="#ececec" stroke="none"/></g></svg>`,
  bP: `<svg viewBox="0 0 45 45"><path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="#000" stroke="#000" stroke-width="1.5" stroke-linecap="round"/></svg>`
};

const UNICODE_CAPTURED = {
  wP: '♙', wN: '♘', wB: '♗', wR: '♖', wQ: '♕',
  bP: '♟', bN: '♞', bB: '♝', bR: '♜', bQ: '♛',
  wM: '⚪', wD: '👑', bM: '🔴', bD: '👑'
};

/**
 * LIVRO DE ABERTURAS (Xadrez)
 * Mapeia o histórico de lances em notação coordenada ("e2e4,e7e5") para respostas clássicas
 */
const OPENING_BOOK = {
  "": [
    { move: "e2e4", name: "Abertura do Peão do Rei" },
    { move: "d2d4", name: "Abertura do Peão da Dama" },
    { move: "c2c4", name: "Abertura Inglesa" },
    { move: "g1f3", name: "Abertura Réti" }
  ],
  "e2e4": [
    { move: "e7e5", name: "Jogo Aberto" },
    { move: "c7c5", name: "Defesa Siciliana" },
    { move: "e7e6", name: "Defesa Francesa" },
    { move: "c7c6", name: "Defesa Caro-Kann" }
  ],
  "e2e4,e7e5": [
    { move: "g1f3", name: "Abertura do Cavalo do Rei" },
    { move: "f1c4", name: "Abertura do Bispo" }
  ],
  "e2e4,e7e5,g1f3": [
    { move: "b8c6", name: "Defesa Clássica" },
    { move: "g8f6", name: "Defesa Petrov" }
  ],
  "e2e4,e7e5,g1f3,b8c6": [
    { move: "f1b5", name: "Ruy Lopez (Espanhola)" },
    { move: "f1c4", name: "Abertura Italiana" },
    { move: "d2d4", name: "Abertura Escocesa" }
  ],
  "e2e4,e7e5,g1f3,b8c6,f1c4": [
    { move: "f8c5", name: "Giuoco Piano" },
    { move: "g8f6", name: "Defesa dos Dois Cavalos" }
  ],
  "e2e4,e7e5,g1f3,b8c6,f1b5": [
    { move: "a7a6", name: "Ruy Lopez - Defesa Morphy" },
    { move: "g8f6", name: "Ruy Lopez - Defesa Berlim" }
  ],
  "e2e4,c7c5": [
    { move: "g1f3", name: "Siciliana Aberta" },
    { move: "b1c3", name: "Siciliana Fechada" }
  ],
  "e2e4,c7c5,g1f3": [
    { move: "d7d6", name: "Siciliana Najdorf / Dragão" },
    { move: "b8c6", name: "Siciliana Clássica" },
    { move: "e7e6", name: "Siciliana Scheveningen / Paulsen" }
  ],
  "e2e4,e7e6": [
    { move: "d2d4", name: "Defesa Francesa" }
  ],
  "e2e4,e7e6,d2d4": [
    { move: "d7d5", name: "Defesa Francesa - Variante Principal" }
  ],
  "e2e4,c7c6": [
    { move: "d2d4", name: "Defesa Caro-Kann" }
  ],
  "e2e4,c7c6,d2d4": [
    { move: "d7d5", name: "Defesa Caro-Kann - Variante Principal" }
  ],
  "d2d4": [
    { move: "d7d5", name: "Jogo Fechado" },
    { move: "g8f6", name: "Defesa Índia" }
  ],
  "d2d4,d7d5": [
    { move: "c2c4", name: "Gambito da Dama" },
    { move: "g1f3", name: "Sistema London / Colle" }
  ],
  "d2d4,d7d5,c2c4": [
    { move: "e7e6", name: "Gambito da Dama Recusado" },
    { move: "c7c6", name: "Defesa Eslava" },
    { move: "d5c4", name: "Gambito da Dama Aceito" }
  ],
  "d2d4,g8f6": [
    { move: "c2c4", name: "Defesa Índia" }
  ],
  "d2d4,g8f6,c2c4": [
    { move: "e7e6", name: "Defesa Nimzoíndia / Índia da Dama" },
    { move: "g7g6", name: "Defesa Índia do Rei" }
  ],
  "c2c4": [
    { move: "e7e5", name: "Inglesa Simétrica Reversa" },
    { move: "g8f6", name: "Abertura Inglesa" }
  ]
};

// Valores e tabelas posicionais para IA do Xadrez
const PIECE_VALUES = { P: 100, N: 320, B: 330, R: 500, Q: 900, K: 20000 };

const PST = {
  P: [
    [0,  0,  0,  0,  0,  0,  0,  0],
    [50, 50, 50, 50, 50, 50, 50, 50],
    [10, 10, 20, 30, 30, 20, 10, 10],
    [5,  5, 10, 25, 25, 10,  5,  5],
    [0,  0,  0, 20, 20,  0,  0,  0],
    [5, -5,-10,  0,  0,-10, -5,  5],
    [5, 10, 10,-20,-20, 10, 10,  5],
    [0,  0,  0,  0,  0,  0,  0,  0]
  ],
  N: [
    [-50,-40,-30,-30,-30,-30,-40,-50],
    [-40,-20,  0,  0,  0,  0,-20,-40],
    [-30,  0, 10, 15, 15, 10,  0,-30],
    [-30,  5, 15, 20, 20, 15,  5,-30],
    [-30,  0, 15, 20, 20, 15,  0,-30],
    [-30,  5, 10, 15, 15, 10,  5,-30],
    [-40,-20,  0,  5,  5,  0,-20,-40],
    [-50,-40,-30,-30,-30,-30,-40,-50]
  ],
  B: [
    [-20,-10,-10,-10,-10,-10,-10,-20],
    [-10,  0,  0,  0,  0,  0,  0,-10],
    [-10,  0,  5, 10, 10,  5,  0,-10],
    [-10,  5,  5, 10, 10,  5,  5,-10],
    [-10,  0, 10, 10, 10, 10,  0,-10],
    [-10, 10, 10, 10, 10, 10, 10,-10],
    [-10,  5,  0,  0,  0,  0,  5,-10],
    [-20,-10,-10,-10,-10,-10,-10,-20]
  ],
  R: [
    [0,  0,  0,  0,  0,  0,  0,  0],
    [5, 10, 10, 10, 10, 10, 10,  5],
    [-5,  0,  0,  0,  0,  0,  0, -5],
    [-5,  0,  0,  0,  0,  0,  0, -5],
    [-5,  0,  0,  0,  0,  0,  0, -5],
    [-5,  0,  0,  0,  0,  0,  0, -5],
    [-5,  0,  0,  0,  0,  0,  0, -5],
    [0,  0,  0,  5,  5,  0,  0,  0]
  ],
  Q: [
    [-20,-10,-10, -5, -5,-10,-10,-20],
    [-10,  0,  0,  0,  0,  0,  0,-10],
    [-10,  0,  5,  5,  5,  5,  0,-10],
    [-5,  0,  5,  5,  5,  5,  0, -5],
    [0,  0,  5,  5,  5,  5,  0, -5],
    [-10,  5,  5,  5,  5,  5,  0,-10],
    [-10,  0,  5,  0,  0,  0,  0,-10],
    [-20,-10,-10, -5, -5,-10,-10,-20]
  ],
  K: [
    [-30,-40,-40,-50,-50,-40,-40,-30],
    [-30,-40,-40,-50,-50,-40,-40,-30],
    [-30,-40,-40,-50,-50,-40,-40,-30],
    [-30,-40,-40,-50,-50,-40,-40,-30],
    [-20,-30,-30,-40,-40,-30,-30,-20],
    [-10,-20,-20,-20,-20,-20,-20,-10],
    [20, 20,  0,  0,  0,  0, 20, 20],
    [20, 30, 10,  0,  0, 10, 30, 20]
  ]
};

class BoardGamesApp {
  constructor() {
    this.gameType = 'chess'; // 'chess' ou 'checkers'
    this.mode = 'ai';        // 'ai' ou 'vs'
    this.difficulty = 2;     // 1: Fácil, 2: Médio, 3: Difícil
    this.playerColor = 'w';

    this.board = [];
    this.turn = 'w';
    this.castling = { wK: true, wQ: true, bK: true, bQ: true };
    this.enPassant = null;
    this.halfMoveClock = 0;

    // Estado específico para Damas (captura múltipla em cadeia)
    this.chainPiece = null; // { r, c } quando uma peça precisa continuar capturando

    this.history = [];
    this.moveNotations = [];
    this.uciHistory = []; // Histórico coordenado ("e2e4") para o Livro de Aberturas
    this.currentOpeningName = '';
    this.captured = { w: [], b: [] };

    this.selectedSquare = null;
    this.legalMovesForSelected = [];
    this.lastMove = null;
    this.flipped = false;
    this.gameOver = false;
    this.aiThinking = false;
    this.pendingPromotion = null;
    this.pendingAnimation = null; // Dados para animação FLIP

    this.initDOM();
    this.resetGame();
  }

  initDOM() {
    this.boardEl = document.getElementById('game-board');
    this.titleEl = document.getElementById('app-title');
    this.gameTypeSelect = document.getElementById('game-type');
    this.modeSelect = document.getElementById('game-mode');
    this.diffSelect = document.getElementById('ai-difficulty');
    this.colorSelect = document.getElementById('player-color');
    this.diffGroup = document.getElementById('difficulty-group');
    this.colorGroup = document.getElementById('player-color-group');

    this.gameTypeSelect.addEventListener('change', (e) => {
      this.gameType = e.target.value;
      this.titleEl.textContent = this.gameType === 'chess' ? '♟️ Xadrez Master' : '🔴 Damas Master';
      this.colorSelect.options[1].textContent = this.gameType === 'chess' ? 'Pretas' : 'Vermelhas';
      this.resetGame();
    });

    this.modeSelect.addEventListener('change', (e) => {
      this.mode = e.target.value;
      const isAI = this.mode === 'ai';
      this.diffGroup.classList.toggle('hidden', !isAI);
      this.colorGroup.classList.toggle('hidden', !isAI);
      this.resetGame();
    });

    this.diffSelect.addEventListener('change', (e) => {
      this.difficulty = parseInt(e.target.value, 10);
      this.updatePlayerBars();
    });

    this.colorSelect.addEventListener('change', (e) => {
      this.playerColor = e.target.value;
      this.flipped = this.playerColor === 'b';
      this.resetGame();
    });

    document.getElementById('btn-flip').addEventListener('click', () => {
      this.flipped = !this.flipped;
      this.render();
    });

    document.getElementById('btn-undo').addEventListener('click', () => {
      this.undoMove();
    });

    document.getElementById('btn-new-game').addEventListener('click', () => {
      this.resetGame();
    });

    document.getElementById('btn-modal-restart').addEventListener('click', () => {
      document.getElementById('gameover-modal').classList.add('hidden');
      this.resetGame();
    });
  }

  resetGame() {
    if (this.gameType === 'chess') {
      this.board = [
        ['bR', 'bN', 'bB', 'bQ', 'bK', 'bB', 'bN', 'bR'],
        ['bP', 'bP', 'bP', 'bP', 'bP', 'bP', 'bP', 'bP'],
        [null, null, null, null, null, null, null, null],
        [null, null, null, null, null, null, null, null],
        [null, null, null, null, null, null, null, null],
        [null, null, null, null, null, null, null, null],
        ['wP', 'wP', 'wP', 'wP', 'wP', 'wP', 'wP', 'wP'],
        ['wR', 'wN', 'wB', 'wQ', 'wK', 'wB', 'wN', 'wR']
      ];
    } else {
      // Tabuleiro inicial de Damas (peças nas casas escuras: (r + c) % 2 === 1)
      this.board = Array.from({ length: 8 }, () => Array(8).fill(null));
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          if ((r + c) % 2 === 1) {
            if (r < 3) this.board[r][c] = 'bM';      // Pedra Vermelha/Preta
            else if (r > 4) this.board[r][c] = 'wM'; // Pedra Branca
          }
        }
      }
    }

    this.turn = 'w';
    this.castling = { wK: true, wQ: true, bK: true, bQ: true };
    this.enPassant = null;
    this.halfMoveClock = 0;
    this.chainPiece = null;

    this.history = [];
    this.moveNotations = [];
    this.uciHistory = [];
    this.currentOpeningName = '';
    this.captured = { w: [], b: [] };

    this.selectedSquare = null;
    this.legalMovesForSelected = [];
    this.lastMove = null;
    this.gameOver = false;
    this.aiThinking = false;
    this.pendingPromotion = null;
    this.pendingAnimation = null;

    this.flipped = this.mode === 'ai' ? this.playerColor === 'b' : false;

    document.getElementById('gameover-modal').classList.add('hidden');
    document.getElementById('promotion-modal').classList.add('hidden');

    this.render();
    this.checkAITurn();
  }

  cloneState() {
    return {
      board: this.board.map(row => [...row]),
      turn: this.turn,
      castling: { ...this.castling },
      enPassant: this.enPassant ? { ...this.enPassant } : null,
      halfMoveClock: this.halfMoveClock,
      chainPiece: this.chainPiece ? { ...this.chainPiece } : null,
      lastMove: this.lastMove ? { ...this.lastMove } : null,
      captured: {
        w: [...this.captured.w],
        b: [...this.captured.b]
      },
      moveNotations: [...this.moveNotations],
      uciHistory: [...this.uciHistory],
      currentOpeningName: this.currentOpeningName
    };
  }

  undoMove() {
    if (this.aiThinking || this.history.length === 0) return;

    const steps = (this.mode === 'ai' && this.turn === this.playerColor && this.history.length >= 2) ? 2 : 1;

    for (let i = 0; i < steps; i++) {
      if (this.history.length === 0) break;
      const prev = this.history.pop();
      this.board = prev.board;
      this.turn = prev.turn;
      this.castling = prev.castling;
      this.enPassant = prev.enPassant;
      this.halfMoveClock = prev.halfMoveClock;
      this.chainPiece = prev.chainPiece;
      this.lastMove = prev.lastMove;
      this.captured = prev.captured;
      this.moveNotations = prev.moveNotations;
      this.uciHistory = prev.uciHistory;
      this.currentOpeningName = prev.currentOpeningName;
    }

    this.selectedSquare = null;
    this.legalMovesForSelected = [];
    this.gameOver = false;
    document.getElementById('gameover-modal').classList.add('hidden');
    this.render();
  }

  inBounds(r, c) {
    return r >= 0 && r < 8 && c >= 0 && c < 8;
  }

  coordsToUci(from, to, promo = '') {
    const files = 'abcdefgh';
    const ranks = '87654321';
    return `${files[from.c]}${ranks[from.r]}${files[to.c]}${ranks[to.r]}${promo.toLowerCase()}`;
  }

  /* =========================================================================
   * REGRAS DO XADREZ
   * ========================================================================= */

  getChessPseudoMoves(board, r, c, castling, enPassant) {
    const piece = board[r][c];
    if (!piece) return [];
    const color = piece[0];
    const type = piece[1];
    const opp = color === 'w' ? 'b' : 'w';
    const moves = [];

    const addMove = (toR, toC, flags = {}) => {
      moves.push({
        from: { r, c },
        to: { r: toR, c: toC },
        piece,
        captured: board[toR][toC],
        ...flags
      });
    };

    if (type === 'P') {
      const dir = color === 'w' ? -1 : 1;
      const startRow = color === 'w' ? 6 : 1;
      const promoRow = color === 'w' ? 0 : 7;

      if (this.inBounds(r + dir, c) && !board[r + dir][c]) {
        if (r + dir === promoRow) {
          ['Q', 'R', 'B', 'N'].forEach(p => addMove(r + dir, c, { promotion: p }));
        } else {
          addMove(r + dir, c);
          if (r === startRow && !board[r + 2 * dir][c]) {
            addMove(r + 2 * dir, c, { doublePawn: true });
          }
        }
      }

      for (const dc of [-1, 1]) {
        const nr = r + dir, nc = c + dc;
        if (!this.inBounds(nr, nc)) continue;

        if (board[nr][nc] && board[nr][nc][0] === opp) {
          if (nr === promoRow) {
            ['Q', 'R', 'B', 'N'].forEach(p => addMove(nr, nc, { promotion: p }));
          } else {
            addMove(nr, nc);
          }
        } else if (enPassant && enPassant.r === nr && enPassant.c === nc) {
          addMove(nr, nc, { enPassant: true, captured: opp + 'P' });
        }
      }
    } else if (type === 'N') {
      const offsets = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
      for (const [dr, dc] of offsets) {
        const nr = r + dr, nc = c + dc;
        if (this.inBounds(nr, nc) && (!board[nr][nc] || board[nr][nc][0] === opp)) {
          addMove(nr, nc);
        }
      }
    } else if (type === 'B' || type === 'R' || type === 'Q') {
      const dirs = [];
      if (type === 'B' || type === 'Q') dirs.push([-1,-1],[-1,1],[1,-1],[1,1]);
      if (type === 'R' || type === 'Q') dirs.push([-1,0],[1,0],[0,-1],[0,1]);

      for (const [dr, dc] of dirs) {
        let nr = r + dr, nc = c + dc;
        while (this.inBounds(nr, nc)) {
          if (!board[nr][nc]) {
            addMove(nr, nc);
          } else {
            if (board[nr][nc][0] === opp) addMove(nr, nc);
            break;
          }
          nr += dr;
          nc += dc;
        }
      }
    } else if (type === 'K') {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = r + dr, nc = c + dc;
          if (this.inBounds(nr, nc) && (!board[nr][nc] || board[nr][nc][0] === opp)) {
            addMove(nr, nc);
          }
        }
      }

      const row = color === 'w' ? 7 : 0;
      if (r === row && c === 4 && !this.isSquareAttacked(board, row, 4, opp)) {
        if (castling[color + 'K'] && !board[row][5] && !board[row][6] && board[row][7] === color + 'R') {
          if (!this.isSquareAttacked(board, row, 5, opp) && !this.isSquareAttacked(board, row, 6, opp)) {
            addMove(row, 6, { castling: 'K' });
          }
        }
        if (castling[color + 'Q'] && !board[row][3] && !board[row][2] && !board[row][1] && board[row][0] === color + 'R') {
          if (!this.isSquareAttacked(board, row, 3, opp) && !this.isSquareAttacked(board, row, 2, opp)) {
            addMove(row, 2, { castling: 'Q' });
          }
        }
      }
    }

    return moves;
  }

  isSquareAttacked(board, r, c, attackerColor) {
    const pawnDir = attackerColor === 'w' ? 1 : -1;
    for (const dc of [-1, 1]) {
      const pr = r + pawnDir, pc = c + dc;
      if (this.inBounds(pr, pc) && board[pr][pc] === attackerColor + 'P') return true;
    }

    const knightOffsets = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
    for (const [dr, dc] of knightOffsets) {
      const nr = r + dr, nc = c + dc;
      if (this.inBounds(nr, nc) && board[nr][nc] === attackerColor + 'N') return true;
    }

    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        const kr = r + dr, kc = c + dc;
        if (this.inBounds(kr, kc) && board[kr][kc] === attackerColor + 'K') return true;
      }
    }

    const orthoDirs = [[-1,0],[1,0],[0,-1],[0,1]];
    for (const [dr, dc] of orthoDirs) {
      let nr = r + dr, nc = c + dc;
      while (this.inBounds(nr, nc)) {
        const p = board[nr][nc];
        if (p) {
          if (p === attackerColor + 'R' || p === attackerColor + 'Q') return true;
          break;
        }
        nr += dr;
        nc += dc;
      }
    }

    const diagDirs = [[-1,-1],[-1,1],[1,-1],[1,1]];
    for (const [dr, dc] of diagDirs) {
      let nr = r + dr, nc = c + dc;
      while (this.inBounds(nr, nc)) {
        const p = board[nr][nc];
        if (p) {
          if (p === attackerColor + 'B' || p === attackerColor + 'Q') return true;
          break;
        }
        nr += dr;
        nc += dc;
      }
    }

    return false;
  }

  findKing(board, color) {
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (board[r][c] === color + 'K') return { r, c };
      }
    }
    return null;
  }

  isKingInCheck(board, color) {
    const kingPos = this.findKing(board, color);
    if (!kingPos) return false;
    const opp = color === 'w' ? 'b' : 'w';
    return this.isSquareAttacked(board, kingPos.r, kingPos.c, opp);
  }

  applyChessMoveToState(board, castling, move) {
    const newBoard = board.map(row => [...row]);
    const newCastling = { ...castling };
    const color = move.piece[0];
    const type = move.piece[1];
    const { from, to } = move;

    newBoard[from.r][from.c] = null;

    if (move.enPassant) {
      newBoard[from.r][to.c] = null;
    }

    if (move.castling === 'K') {
      newBoard[from.r][5] = color + 'R';
      newBoard[from.r][7] = null;
    } else if (move.castling === 'Q') {
      newBoard[from.r][3] = color + 'R';
      newBoard[from.r][0] = null;
    }

    newBoard[to.r][to.c] = move.promotion ? color + move.promotion : move.piece;

    if (type === 'K') {
      newCastling[color + 'K'] = false;
      newCastling[color + 'Q'] = false;
    }
    if (from.r === 7 && from.c === 0) newCastling.wQ = false;
    if (from.r === 7 && from.c === 7) newCastling.wK = false;
    if (from.r === 0 && from.c === 0) newCastling.bQ = false;
    if (from.r === 0 && from.c === 7) newCastling.bK = false;
    if (to.r === 7 && to.c === 0) newCastling.wQ = false;
    if (to.r === 7 && to.c === 7) newCastling.wK = false;
    if (to.r === 0 && to.c === 0) newCastling.bQ = false;
    if (to.r === 0 && to.c === 7) newCastling.bK = false;

    const newEnPassant = move.doublePawn
      ? { r: (from.r + to.r) / 2, c: from.c }
      : null;

    return { board: newBoard, castling: newCastling, enPassant: newEnPassant };
  }

  getAllChessLegalMoves(board, color, castling, enPassant) {
    const legalMoves = [];
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (board[r][c] && board[r][c][0] === color) {
          const pseudo = this.getChessPseudoMoves(board, r, c, castling, enPassant);
          for (const move of pseudo) {
            const nextState = this.applyChessMoveToState(board, castling, move);
            if (!this.isKingInCheck(nextState.board, color)) {
              legalMoves.push(move);
            }
          }
        }
      }
    }
    return legalMoves;
  }

  /* =========================================================================
   * REGRAS DAS DAMAS (Com Captura Obrigatória e Dama de Longo Alcance)
   * ========================================================================= */

  getCheckersCapturesForPiece(board, r, c) {
    const piece = board[r][c];
    if (!piece) return [];
    const color = piece[0];
    const isKing = piece[1] === 'D';
    const opp = color === 'w' ? 'b' : 'w';
    const captures = [];
    const dirs = [[-1, -1], [-1, 1], [1, -1], [1, 1]];

    if (!isKing) {
      // Pedra comum captura em todas as 4 diagonais (frente e trás)
      for (const [dr, dc] of dirs) {
        const midR = r + dr, midC = c + dc;
        const landR = r + 2 * dr, landC = c + 2 * dc;
        if (this.inBounds(landR, landC)) {
          const midPiece = board[midR][midC];
          if (midPiece && midPiece[0] === opp && !board[landR][landC]) {
            captures.push({
              from: { r, c },
              to: { r: landR, c: landC },
              piece,
              captured: midPiece,
              capturedPos: { r: midR, c: midC },
              isCapture: true
            });
          }
        }
      }
    } else {
      // Dama voa pela diagonal e pode aterrissar em qualquer casa livre após a peça capturada
      for (const [dr, dc] of dirs) {
        let nr = r + dr, nc = c + dc;
        let enemyPos = null;
        let enemyPiece = null;

        while (this.inBounds(nr, nc)) {
          const sq = board[nr][nc];
          if (!enemyPos) {
            if (!sq) {
              nr += dr;
              nc += dc;
              continue;
            }
            if (sq[0] === color) break; // Bloqueado por peça própria
            enemyPos = { r: nr, c: nc };
            enemyPiece = sq;
          } else {
            if (!sq) {
              captures.push({
                from: { r, c },
                to: { r: nr, c: nc },
                piece,
                captured: enemyPiece,
                capturedPos: enemyPos,
                isCapture: true
              });
            } else {
              break; // Segunda peça bloqueia pouso
            }
          }
          nr += dr;
          nc += dc;
        }
      }
    }

    return captures;
  }

  getCheckersSimpleMovesForPiece(board, r, c) {
    const piece = board[r][c];
    if (!piece) return [];
    const color = piece[0];
    const isKing = piece[1] === 'D';
    const moves = [];

    if (!isKing) {
      const forwardDir = color === 'w' ? -1 : 1;
      for (const dc of [-1, 1]) {
        const nr = r + forwardDir, nc = c + dc;
        if (this.inBounds(nr, nc) && !board[nr][nc]) {
          moves.push({
            from: { r, c },
            to: { r: nr, c: nc },
            piece,
            captured: null,
            isCapture: false
          });
        }
      }
    } else {
      const dirs = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
      for (const [dr, dc] of dirs) {
        let nr = r + dr, nc = c + dc;
        while (this.inBounds(nr, nc) && !board[nr][nc]) {
          moves.push({
            from: { r, c },
            to: { r: nr, c: nc },
            piece,
            captured: null,
            isCapture: false
          });
          nr += dr;
          nc += dc;
        }
      }
    }

    return moves;
  }

  getAllCheckersLegalMoves(board, color, chainPiece = null) {
    if (chainPiece) {
      return this.getCheckersCapturesForPiece(board, chainPiece.r, chainPiece.c);
    }

    let allCaptures = [];
    let allSimple = [];

    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (board[r][c] && board[r][c][0] === color) {
          allCaptures.push(...this.getCheckersCapturesForPiece(board, r, c));
          allSimple.push(...this.getCheckersSimpleMovesForPiece(board, r, c));
        }
      }
    }

    // Lei da Maioria / Captura Obrigatória: se houver captura, só capturas são permitidas
    return allCaptures.length > 0 ? allCaptures : allSimple;
  }

  applyCheckersMoveToState(board, move) {
    const newBoard = board.map(row => [...row]);
    const color = move.piece[0];
    const { from, to } = move;

    newBoard[from.r][from.c] = null;
    if (move.capturedPos) {
      newBoard[move.capturedPos.r][move.capturedPos.c] = null;
    }

    // Verifica se continua capturando em cadeia antes de coroar definitivamente
    let placedPiece = move.piece;
    const tempBoard = newBoard.map(row => [...row]);
    tempBoard[to.r][to.c] = placedPiece;

    const furtherCaptures = move.isCapture
      ? this.getCheckersCapturesForPiece(tempBoard, to.r, to.c)
      : [];

    let promoted = false;
    if (furtherCaptures.length === 0) {
      const promoRow = color === 'w' ? 0 : 7;
      if (to.r === promoRow && placedPiece[1] === 'M') {
        placedPiece = color + 'D';
        promoted = true;
      }
    }

    newBoard[to.r][to.c] = placedPiece;
    const nextChain = furtherCaptures.length > 0 ? { r: to.r, c: to.c } : null;

    return { board: newBoard, nextChain, promoted };
  }

  /* =========================================================================
   * EXECUÇÃO DE LANCES E ANIMAÇÃO FLIP
   * ========================================================================= */

  formatAlgebraic(move, isCheck, isMate) {
    const files = 'abcdefgh';
    const ranks = '87654321';

    if (this.gameType === 'checkers') {
      const orig = files[move.from.c] + ranks[move.from.r];
      const dest = files[move.to.c] + ranks[move.to.r];
      return `${orig}${move.isCapture ? 'x' : '-'}${dest}`;
    }

    if (move.castling === 'K') return 'O-O' + (isMate ? '#' : isCheck ? '+' : '');
    if (move.castling === 'Q') return 'O-O-O' + (isMate ? '#' : isCheck ? '+' : '');

    const type = move.piece[1];
    const dest = files[move.to.c] + ranks[move.to.r];
    let notation = '';

    if (type !== 'P') notation += type;
    else if (move.captured) notation += files[move.from.c];

    if (move.captured) notation += 'x';
    notation += dest;
    if (move.promotion) notation += '=' + move.promotion;
    if (isMate) notation += '#';
    else if (isCheck) notation += '+';

    return notation;
  }

  executeMove(move) {
    this.history.push(this.cloneState());

    // Registra dados para animar suavemente a peça de `from` até `to`
    this.pendingAnimation = {
      from: { ...move.from },
      to: { ...move.to }
    };

    if (this.gameType === 'chess') {
      const nextState = this.applyChessMoveToState(this.board, this.castling, move);
      this.board = nextState.board;
      this.castling = nextState.castling;
      this.enPassant = nextState.enPassant;

      if (move.captured) {
        this.captured[this.turn].push(move.captured);
      }

      if (move.piece[1] === 'P' || move.captured) {
        this.halfMoveClock = 0;
      } else {
        this.halfMoveClock++;
      }

      this.uciHistory.push(this.coordsToUci(move.from, move.to, move.promotion || ''));
      this.lastMove = { from: move.from, to: move.to };
      this.turn = this.turn === 'w' ? 'b' : 'w';
      this.selectedSquare = null;
      this.legalMovesForSelected = [];

      const oppMoves = this.getAllChessLegalMoves(this.board, this.turn, this.castling, this.enPassant);
      const inCheck = this.isKingInCheck(this.board, this.turn);
      const isMate = oppMoves.length === 0 && inCheck;

      this.moveNotations.push(this.formatAlgebraic(move, inCheck, isMate));
      this.render();

      if (oppMoves.length === 0) {
        this.gameOver = true;
        if (inCheck) {
          const winner = this.turn === 'w' ? 'Pretas' : 'Brancas';
          this.showGameOver('Xeque-mate!', `Vitória das ${winner}!`);
        } else {
          this.showGameOver('Empate!', 'Empate por afogamento (Stalemate).');
        }
        return;
      }

      if (this.halfMoveClock >= 100 || this.isChessInsufficientMaterial()) {
        this.gameOver = true;
        this.showGameOver('Empate!', 'Empate por regra técnica ou insuficiência material.');
        return;
      }

      this.checkAITurn();
    } else {
      // Execução no modo Damas
      const nextState = this.applyCheckersMoveToState(this.board, move);
      this.board = nextState.board;

      if (move.captured) {
        this.captured[this.turn].push(move.captured);
        this.halfMoveClock = 0;
      } else {
        this.halfMoveClock++;
      }

      this.lastMove = { from: move.from, to: move.to };
      this.moveNotations.push(this.formatAlgebraic(move, false, false));

      if (nextState.nextChain) {
        // Continua o mesmo turno para captura em cadeia
        this.chainPiece = nextState.nextChain;
        this.selectedSquare = { ...this.chainPiece };
        this.legalMovesForSelected = this.getAllCheckersLegalMoves(this.board, this.turn, this.chainPiece);
        this.render();
        this.checkAITurn();
        return;
      }

      // Finaliza o turno
      this.chainPiece = null;
      this.turn = this.turn === 'w' ? 'b' : 'w';
      this.selectedSquare = null;
      this.legalMovesForSelected = [];

      const oppMoves = this.getAllCheckersLegalMoves(this.board, this.turn, null);
      this.render();

      if (oppMoves.length === 0) {
        this.gameOver = true;
        const winner = this.turn === 'w' ? 'Vermelhas' : 'Brancas';
        this.showGameOver('Fim de Jogo!', `Vitória das ${winner}!`);
        return;
      }

      if (this.halfMoveClock >= 60) {
        this.gameOver = true;
        this.showGameOver('Empate!', 'Empate por 30 lances sem captura.');
        return;
      }

      this.checkAITurn();
    }
  }

  isChessInsufficientMaterial() {
    const pieces = [];
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (this.board[r][c]) pieces.push(this.board[r][c][1]);
      }
    }
    if (pieces.length === 2) return true;
    if (pieces.length === 3 && (pieces.includes('B') || pieces.includes('N'))) return true;
    return false;
  }

  handleSquareClick(r, c) {
    if (this.gameOver || this.aiThinking || this.pendingPromotion) return;
    if (this.mode === 'ai' && this.turn !== this.playerColor) return;

    const matchingMoves = this.legalMovesForSelected.filter(m => m.to.r === r && m.to.c === c);
    if (matchingMoves.length > 0) {
      if (this.gameType === 'chess' && matchingMoves.length > 1 && matchingMoves[0].promotion) {
        this.openPromotionModal(matchingMoves);
      } else {
        this.executeMove(matchingMoves[0]);
      }
      return;
    }

    // Se estiver no meio de uma captura múltipla em Damas, não permite trocar de peça
    if (this.gameType === 'checkers' && this.chainPiece) return;

    const clickedPiece = this.board[r][c];
    if (clickedPiece && clickedPiece[0] === this.turn) {
      const allLegal = this.gameType === 'chess'
        ? this.getAllChessLegalMoves(this.board, this.turn, this.castling, this.enPassant)
        : this.getAllCheckersLegalMoves(this.board, this.turn, null);

      const movesForPiece = allLegal.filter(m => m.from.r === r && m.from.c === c);
      if (movesForPiece.length > 0) {
        this.selectedSquare = { r, c };
        this.legalMovesForSelected = movesForPiece;
      } else {
        this.selectedSquare = null;
        this.legalMovesForSelected = [];
      }
    } else {
      this.selectedSquare = null;
      this.legalMovesForSelected = [];
    }

    this.render();
  }

  openPromotionModal(promoMoves) {
    this.pendingPromotion = promoMoves;
    const modal = document.getElementById('promotion-modal');
    const optionsEl = document.getElementById('promotion-options');
    optionsEl.innerHTML = '';

    const color = this.turn;
    ['Q', 'R', 'B', 'N'].forEach(type => {
      const btn = document.createElement('button');
      btn.className = 'promo-btn';
      btn.innerHTML = PIECE_SVGS[color + type];
      btn.addEventListener('click', () => {
        const chosenMove = promoMoves.find(m => m.promotion === type);
        modal.classList.add('hidden');
        this.pendingPromotion = null;
        if (chosenMove) this.executeMove(chosenMove);
      });
      optionsEl.appendChild(btn);
    });

    modal.classList.remove('hidden');
  }

  showGameOver(title, message) {
    document.getElementById('gameover-title').textContent = title;
    document.getElementById('gameover-message').textContent = message;
    document.getElementById('gameover-modal').classList.remove('hidden');
  }

  /* =========================================================================
   * INTELIGÊNCIA ARTIFICIAL (LIVRO DE ABERTURAS + MINIMAX ALPHA-BETA)
   * ========================================================================= */

  checkAITurn() {
    if (this.mode === 'ai' && !this.gameOver && this.turn !== this.playerColor) {
      this.aiThinking = true;
      this.updateStatusUI();

      setTimeout(() => {
        const bestMove = this.gameType === 'chess'
          ? this.computeChessAIMove()
          : this.computeCheckersAIMove();

        this.aiThinking = false;
        if (bestMove) {
          this.executeMove(bestMove);
        }
      }, 280);
    }
  }

  // Consulta o Livro de Aberturas do Xadrez
  getOpeningBookMove(legalMoves) {
    const key = this.uciHistory.join(',');
    const candidates = OPENING_BOOK[key];
    if (!candidates || candidates.length === 0) return null;

    // Embaralha candidatos para variar as partidas
    const shuffled = [...candidates].sort(() => Math.random() - 0.5);
    for (const entry of shuffled) {
      const found = legalMoves.find(m => this.coordsToUci(m.from, m.to, m.promotion || '') === entry.move);
      if (found) {
        this.currentOpeningName = entry.name;
        return found;
      }
    }
    return null;
  }

  evaluateChessBoard(board) {
    let score = 0;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = board[r][c];
        if (!p) continue;
        const color = p[0];
        const type = p[1];
        const val = PIECE_VALUES[type];
        const pstRow = color === 'w' ? r : 7 - r;
        const posBonus = PST[type][pstRow][c];

        if (color === 'w') score += val + posBonus;
        else score -= val + posBonus;
      }
    }
    return score;
  }

  orderChessMoves(moves) {
    return moves.sort((a, b) => {
      let scoreA = a.captured ? PIECE_VALUES[a.captured[1]] * 10 - PIECE_VALUES[a.piece[1]] : 0;
      let scoreB = b.captured ? PIECE_VALUES[b.captured[1]] * 10 - PIECE_VALUES[b.piece[1]] : 0;
      if (a.promotion) scoreA += 800;
      if (b.promotion) scoreB += 800;
      return scoreB - scoreA;
    });
  }

  minimaxChess(board, depth, alpha, beta, maximizingColor, castling, enPassant) {
    const legalMoves = this.getAllChessLegalMoves(board, maximizingColor, castling, enPassant);

    if (legalMoves.length === 0) {
      if (this.isKingInCheck(board, maximizingColor)) {
        return maximizingColor === 'w' ? -99999 - depth : 99999 + depth;
      }
      return 0;
    }

    if (depth === 0) {
      return this.evaluateChessBoard(board);
    }

    const ordered = this.orderChessMoves(legalMoves);

    if (maximizingColor === 'w') {
      let maxEval = -Infinity;
      for (const move of ordered) {
        const next = this.applyChessMoveToState(board, castling, move);
        const ev = this.minimaxChess(next.board, depth - 1, alpha, beta, 'b', next.castling, next.enPassant);
        maxEval = Math.max(maxEval, ev);
        alpha = Math.max(alpha, ev);
        if (beta <= alpha) break;
      }
      return maxEval;
    } else {
      let minEval = Infinity;
      for (const move of ordered) {
        const next = this.applyChessMoveToState(board, castling, move);
        const ev = this.minimaxChess(next.board, depth - 1, alpha, beta, 'w', next.castling, next.enPassant);
        minEval = Math.min(minEval, ev);
        beta = Math.min(beta, ev);
        if (beta <= alpha) break;
      }
      return minEval;
    }
  }

  computeChessAIMove() {
    const aiColor = this.turn;
    const moves = this.getAllChessLegalMoves(this.board, aiColor, this.castling, this.enPassant);
    if (moves.length === 0) return null;

    // Usa o Livro de Aberturas nos níveis Médio e Difícil (e ocasionalmente no Fácil)
    if (this.difficulty >= 2 || Math.random() < 0.5) {
      const bookMove = this.getOpeningBookMove(moves);
      if (bookMove) return bookMove;
    }

    if (this.difficulty === 1 && Math.random() < 0.45) {
      return moves[Math.floor(Math.random() * moves.length)];
    }

    const depth = this.difficulty === 1 ? 1 : this.difficulty === 2 ? 2 : 3;
    const isMaximizing = aiColor === 'w';
    let bestMove = moves[0];
    let bestValue = isMaximizing ? -Infinity : Infinity;

    const orderedMoves = this.orderChessMoves(moves);

    for (const move of orderedMoves) {
      const next = this.applyChessMoveToState(this.board, this.castling, move);
      const val = this.minimaxChess(
        next.board,
        depth - 1,
        -Infinity,
        Infinity,
        isMaximizing ? 'b' : 'w',
        next.castling,
        next.enPassant
      );

      const jitter = this.difficulty < 3 ? (Math.random() - 0.5) * 12 : 0;

      if (isMaximizing) {
        if (val + jitter > bestValue) {
          bestValue = val + jitter;
          bestMove = move;
        }
      } else {
        if (val + jitter < bestValue) {
          bestValue = val + jitter;
          bestMove = move;
        }
      }
    }

    return bestMove;
  }

  /* ================= IA PARA O JOGO DE DAMAS ================= */

  evaluateCheckersBoard(board) {
    let score = 0;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = board[r][c];
        if (!p) continue;
        const color = p[0];
        const isKing = p[1] === 'D';
        const baseVal = isKing ? 320 : 100;
        const centerBonus = (c >= 2 && c <= 5 && r >= 2 && r <= 5) ? 15 : 0;
        const advanceBonus = isKing ? 0 : (color === 'w' ? (7 - r) * 6 : r * 6);

        if (color === 'w') score += baseVal + centerBonus + advanceBonus;
        else score -= baseVal + centerBonus + advanceBonus;
      }
    }
    return score;
  }

  minimaxCheckers(board, depth, alpha, beta, maximizingColor, chainPiece) {
    const moves = this.getAllCheckersLegalMoves(board, maximizingColor, chainPiece);
    if (moves.length === 0) {
      return maximizingColor === 'w' ? -99999 - depth : 99999 + depth;
    }
    if (depth === 0) {
      return this.evaluateCheckersBoard(board);
    }

    if (maximizingColor === 'w') {
      let maxEval = -Infinity;
      for (const move of moves) {
        const next = this.applyCheckersMoveToState(board, move);
        const nextTurn = next.nextChain ? 'w' : 'b';
        const nextDepth = next.nextChain ? depth : depth - 1;
        const ev = this.minimaxCheckers(next.board, nextDepth, alpha, beta, nextTurn, next.nextChain);
        maxEval = Math.max(maxEval, ev);
        alpha = Math.max(alpha, ev);
        if (beta <= alpha) break;
      }
      return maxEval;
    } else {
      let minEval = Infinity;
      for (const move of moves) {
        const next = this.applyCheckersMoveToState(board, move);
        const nextTurn = next.nextChain ? 'b' : 'w';
        const nextDepth = next.nextChain ? depth : depth - 1;
        const ev = this.minimaxCheckers(next.board, nextDepth, alpha, beta, nextTurn, next.nextChain);
        minEval = Math.min(minEval, ev);
        beta = Math.min(beta, ev);
        if (beta <= alpha) break;
      }
      return minEval;
    }
  }

  computeCheckersAIMove() {
    const aiColor = this.turn;
    const moves = this.getAllCheckersLegalMoves(this.board, aiColor, this.chainPiece);
    if (moves.length === 0) return null;
    if (moves.length === 1) return moves[0];

    if (this.difficulty === 1 && Math.random() < 0.45) {
      return moves[Math.floor(Math.random() * moves.length)];
    }

    const depth = this.difficulty === 1 ? 2 : this.difficulty === 2 ? 4 : 6;
    const isMaximizing = aiColor === 'w';
    let bestMove = moves[0];
    let bestValue = isMaximizing ? -Infinity : Infinity;

    for (const move of moves) {
      const next = this.applyCheckersMoveToState(this.board, move);
      const nextTurn = next.nextChain ? aiColor : (aiColor === 'w' ? 'b' : 'w');
      const val = this.minimaxCheckers(
        next.board,
        depth - 1,
        -Infinity,
        Infinity,
        nextTurn,
        next.nextChain
      );

      const jitter = this.difficulty < 3 ? (Math.random() - 0.5) * 10 : 0;

      if (isMaximizing) {
        if (val + jitter > bestValue) {
          bestValue = val + jitter;
          bestMove = move;
        }
      } else {
        if (val + jitter < bestValue) {
          bestValue = val + jitter;
          bestMove = move;
        }
      }
    }

    return bestMove;
  }

  /* =========================================================================
   * RENDERIZAÇÃO E INTERFACE
   * ========================================================================= */

  updatePlayerBars() {
    const diffNames = { 1: 'Fácil', 2: 'Médio', 3: 'Difícil' };
    const topColor = this.flipped ? 'w' : 'b';
    const bottomColor = this.flipped ? 'b' : 'w';

    const labelFor = (c) => {
      if (c === 'w') return 'Brancas';
      return this.gameType === 'chess' ? 'Pretas' : 'Vermelhas';
    };

    document.getElementById('top-player-badge').textContent = labelFor(topColor);
    document.getElementById('bottom-player-badge').textContent = labelFor(bottomColor);

    if (this.mode === 'ai') {
      document.getElementById('top-player-name').textContent =
        topColor === this.playerColor ? 'Você' : `IA (${diffNames[this.difficulty]})`;
      document.getElementById('bottom-player-name').textContent =
        bottomColor === this.playerColor ? 'Você' : `IA (${diffNames[this.difficulty]})`;
    } else {
      document.getElementById('top-player-name').textContent =
        topColor === 'w' ? 'Jogador 1' : 'Jogador 2';
      document.getElementById('bottom-player-name').textContent =
        bottomColor === 'w' ? 'Jogador 1' : 'Jogador 2';
    }

    document.getElementById('top-captured').textContent =
      this.captured[topColor].map(p => UNICODE_CAPTURED[p] || '').join('');
    document.getElementById('bottom-captured').textContent =
      this.captured[bottomColor].map(p => UNICODE_CAPTURED[p] || '').join('');
  }

  updateStatusUI() {
    const dot = document.getElementById('turn-dot');
    const statusText = document.getElementById('status-text');
    const subStatus = document.getElementById('sub-status');

    dot.classList.remove('black', 'red');
    if (this.turn === 'b') {
      dot.classList.add(this.gameType === 'chess' ? 'black' : 'red');
    }

    const turnName = this.turn === 'w'
      ? 'Brancas'
      : (this.gameType === 'chess' ? 'Pretas' : 'Vermelhas');
    statusText.textContent = `Vez das ${turnName}`;

    if (this.gameOver) {
      subStatus.textContent = 'Partida encerrada';
    } else if (this.aiThinking) {
      subStatus.textContent = 'IA está pensando...';
    } else if (this.gameType === 'chess' && this.isKingInCheck(this.board, this.turn)) {
      subStatus.textContent = '⚠️ Rei em Xeque!';
    } else if (this.gameType === 'checkers' && this.chainPiece) {
      subStatus.textContent = '🔥 Continue a captura em cadeia!';
    } else if (this.gameType === 'chess' && this.currentOpeningName && this.uciHistory.length <= 8) {
      subStatus.textContent = `📖 ${this.currentOpeningName}`;
    } else {
      subStatus.textContent = this.mode === 'vs'
        ? 'Modo VS Local ativo'
        : (this.turn === this.playerColor ? 'Seu turno' : 'Aguardando IA');
    }
  }

  renderMoveHistory() {
    const moveListEl = document.getElementById('move-list');
    moveListEl.innerHTML = '';

    for (let i = 0; i < this.moveNotations.length; i += 2) {
      const row = document.createElement('div');
      row.className = 'move-row';

      const num = document.createElement('span');
      num.className = 'move-num';
      num.textContent = `${Math.floor(i / 2) + 1}.`;

      const whiteMove = document.createElement('span');
      whiteMove.textContent = this.moveNotations[i] || '';

      const blackMove = document.createElement('span');
      blackMove.textContent = this.moveNotations[i + 1] || '';

      row.append(num, whiteMove, blackMove);
      moveListEl.appendChild(row);
    }

    moveListEl.scrollTop = moveListEl.scrollHeight;
  }

  renderPieceElement(piece) {
    const pieceDiv = document.createElement('div');
    pieceDiv.className = 'piece';

    if (this.gameType === 'chess') {
      pieceDiv.innerHTML = PIECE_SVGS[piece];
    } else {
      const color = piece[0];
      const isKing = piece[1] === 'D';
      const disc = document.createElement('div');
      disc.className = `checker-disc ${color}`;
      if (isKing) {
        const crown = document.createElement('span');
        crown.className = 'checker-king-crown';
        crown.textContent = '♛';
        disc.appendChild(crown);
      }
      pieceDiv.appendChild(disc);
    }

    return pieceDiv;
  }

  render() {
    this.boardEl.className = `game-board ${this.gameType}-theme`;
    this.boardEl.innerHTML = '';

    const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
    const ranks = ['8', '7', '6', '5', '4', '3', '2', '1'];

    const kingInCheckPos = (this.gameType === 'chess' && this.isKingInCheck(this.board, this.turn))
      ? this.findKing(this.board, this.turn)
      : null;

    // Destaca peças com captura obrigatória nas Damas
    const mandatorySquares = new Set();
    if (this.gameType === 'checkers' && !this.gameOver) {
      const legal = this.getAllCheckersLegalMoves(this.board, this.turn, this.chainPiece);
      if (legal.length > 0 && legal[0].isCapture) {
        legal.forEach(m => mandatorySquares.add(`${m.from.r},${m.from.c}`));
      }
    }

    let animatedPieceEl = null;

    for (let displayR = 0; displayR < 8; displayR++) {
      for (let displayC = 0; displayC < 8; displayC++) {
        const r = this.flipped ? 7 - displayR : displayR;
        const c = this.flipped ? 7 - displayC : displayC;

        const sq = document.createElement('div');
        const isLight = (r + c) % 2 === 0;
        sq.className = `square ${isLight ? 'light' : 'dark'}`;

        if (this.lastMove &&
            ((this.lastMove.from.r === r && this.lastMove.from.c === c) ||
             (this.lastMove.to.r === r && this.lastMove.to.c === c))) {
          sq.classList.add('last-move');
        }

        if (this.selectedSquare && this.selectedSquare.r === r && this.selectedSquare.c === c) {
          sq.classList.add('selected');
        }

        if (kingInCheckPos && kingInCheckPos.r === r && kingInCheckPos.c === c) {
          sq.classList.add('in-check');
        }

        if (mandatorySquares.has(`${r},${c}`)) {
          sq.classList.add('mandatory-piece');
        }

        if (displayC === 0) {
          const rankLabel = document.createElement('span');
          rankLabel.className = 'coord-rank';
          rankLabel.textContent = ranks[r];
          sq.appendChild(rankLabel);
        }
        if (displayR === 7) {
          const fileLabel = document.createElement('span');
          fileLabel.className = 'coord-file';
          fileLabel.textContent = files[c];
          sq.appendChild(fileLabel);
        }

        const piece = this.board[r][c];
        if (piece) {
          const pieceDiv = this.renderPieceElement(piece);
          sq.appendChild(pieceDiv);

          if (this.pendingAnimation &&
              this.pendingAnimation.to.r === r &&
              this.pendingAnimation.to.c === c) {
            animatedPieceEl = pieceDiv;
          }
        }

        const isLegalTarget = this.legalMovesForSelected.some(m => m.to.r === r && m.to.c === c);
        if (isLegalTarget) {
          const indicator = document.createElement('div');
          indicator.className = piece ? 'legal-capture' : 'legal-dot';
          sq.appendChild(indicator);
        }

        sq.addEventListener('click', () => this.handleSquareClick(r, c));
        this.boardEl.appendChild(sq);
      }
    }

    // Executa animação FLIP fluida da peça recém-movida
    if (animatedPieceEl && this.pendingAnimation) {
      const { from, to } = this.pendingAnimation;
      const dCol = this.flipped ? (from.c - to.c) : (to.c - from.c);
      const dRow = this.flipped ? (from.r - to.r) : (to.r - from.r);

      // Como .piece ocupa 82% da casa, cada casa equivale a (100 / 0.82)% do tamanho da peça
      const stepPercent = 100 / 0.82;
      const startX = -dCol * stepPercent;
      const startY = -dRow * stepPercent;

      animatedPieceEl.style.transform = `translate(${startX}%, ${startY}%)`;
      animatedPieceEl.getBoundingClientRect(); // Força reflow para registrar posição inicial

      requestAnimationFrame(() => {
        animatedPieceEl.classList.add('sliding');
        animatedPieceEl.style.transform = 'translate(0, 0)';
        animatedPieceEl.addEventListener('transitionend', () => {
          animatedPieceEl.classList.remove('sliding');
          animatedPieceEl.style.transform = '';
        }, { once: true });
      });
    }
    this.pendingAnimation = null;

    this.updatePlayerBars();
    this.updateStatusUI();
    this.renderMoveHistory();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new BoardGamesApp();
});