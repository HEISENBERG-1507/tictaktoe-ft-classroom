const music = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-btn');
let musicOn = true;

function startMusic() {
  music.volume = 0.5;
  music.play().catch(() => {});
}

musicBtn.addEventListener('click', () => {
  musicOn = !musicOn;
  if (musicOn) {
    music.play().catch(() => {});
    musicBtn.textContent = '🔊';
    musicBtn.classList.remove('muted');
  } else {
    music.pause();
    musicBtn.textContent = '🔇';
    musicBtn.classList.add('muted');
  }
});

const screens = {
  menu:    document.getElementById('screen-menu'),
  credits: document.getElementById('screen-credits'),
  game:    document.getElementById('screen-game'),
  win:     document.getElementById('screen-win'),
  draw:    document.getElementById('screen-draw'),
  duster:  document.getElementById('screen-duster'),
  getout:  document.getElementById('screen-getout'),
  end:     document.getElementById('screen-end'),
};

function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove('active'));
  if (screens[name]) screens[name].classList.add('active');
}

let board = Array(9).fill(null);
let currentPlayer = 'X';
let gameOver = false;

const WIN_COMBOS = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6],
];

function checkWinner(b) {
  for (const [a,c,d] of WIN_COMBOS) {
    if (b[a] && b[a] === b[c] && b[a] === b[d]) return b[a];
  }
  return null;
}

function checkDraw(b) {
  return b.every(cell => cell !== null);
}

const cells = document.querySelectorAll('.cell');
const turnIndicator = document.getElementById('turn-indicator');

function resetBoard() {
  board = Array(9).fill(null);
  currentPlayer = 'X';
  gameOver = false;
  cells.forEach(cell => {
    cell.textContent = '';
    cell.classList.remove('X-mark', 'O-mark');
  });
  turnIndicator.textContent = "Player X's Turn";
}

function handleCellClick(e) {
  if (gameOver) return;
  const idx = parseInt(e.currentTarget.dataset.index);
  if (board[idx]) return;

  board[idx] = currentPlayer;
  e.currentTarget.textContent = currentPlayer;
  e.currentTarget.classList.add(`${currentPlayer}-mark`);

  const winner = checkWinner(board);
  const draw = checkDraw(board);

  if (winner) {
    gameOver = true;
    turnIndicator.textContent = `Player ${winner} Wins!`;
    setTimeout(() => triggerWin(), 700);
    return;
  }

  if (draw) {
    gameOver = true;
    turnIndicator.textContent = "It's a Draw!";
    setTimeout(() => triggerDraw(), 700);
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  turnIndicator.textContent = `Player ${currentPlayer}'s Turn`;
}

cells.forEach(cell => cell.addEventListener('click', handleCellClick));

function triggerWin() {
  showScreen('win');
  setTimeout(() => {
    showScreen('duster');
    setTimeout(() => {
      showScreen('getout');
      setTimeout(() => showScreen('end'), 3000);
    }, 3000);
  }, 3000);
}

function triggerDraw() {
  showScreen('draw');
  setTimeout(() => {
    showScreen('duster');
    setTimeout(() => {
      showScreen('getout');
      setTimeout(() => showScreen('end'), 3000);
    }, 3000);
  }, 2500);
}

document.getElementById('btn-play').addEventListener('click', () => {
  startMusic();
  resetBoard();
  showScreen('game');
});

document.getElementById('btn-credits').addEventListener('click', () => {
  showScreen('credits');
});

document.getElementById('btn-credits-back').addEventListener('click', () => {
  showScreen('menu');
});

document.getElementById('btn-restart').addEventListener('click', () => {
  resetBoard();
  showScreen('game');
});

showScreen('menu');