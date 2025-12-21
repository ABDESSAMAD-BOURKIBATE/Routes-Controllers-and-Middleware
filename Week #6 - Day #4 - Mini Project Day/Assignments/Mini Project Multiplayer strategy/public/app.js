const registerForm = document.getElementById('register-form');
const loginForm = document.getElementById('login-form');
const registerUsernameInput = document.getElementById('register-username');
const registerPasswordInput = document.getElementById('register-password');
const loginUsernameInput = document.getElementById('login-username');
const loginPasswordInput = document.getElementById('login-password');
const authStatus = document.getElementById('auth-status');
const createSessionBtn = document.getElementById('create-session');
const joinSessionBtn = document.getElementById('join-session');
const joinIdInput = document.getElementById('join-id');
const sessionInfoEl = document.getElementById('session-info');
const boardEl = document.getElementById('board');
const controlButtons = [...document.querySelectorAll('[data-direction]')];
const attackBtn = document.getElementById('attack');
const turnIndicator = document.getElementById('turn-indicator');
const logContainer = document.getElementById('log');
const logEntryTemplate = document.getElementById('log-entry-template');

const API_BASE = '/api';

const state = {
  token: null,
  user: null,
  session: null
};

function setAuthState({ token, user }) {
  state.token = token;
  state.user = user;
  updateAuthStatus();
  updateButtons();
}

function updateAuthStatus(message, type = 'info') {
  if (!state.token) {
    authStatus.textContent = message || 'يرجى تسجيل الدخول لبدء اللعب.';
    authStatus.dataset.state = 'idle';
    return;
  }

  authStatus.textContent = message || `متصل كـ ${state.user.username}`;
  authStatus.dataset.state = type;
}

function updateButtons() {
  const isAuthenticated = Boolean(state.token);
  createSessionBtn.disabled = !isAuthenticated;
  joinSessionBtn.disabled = !isAuthenticated;
  controlButtons.forEach((btn) => {
    btn.disabled = !isAuthenticated || !state.session || state.session.status !== 'active';
  });
  attackBtn.disabled = !isAuthenticated || !state.session || state.session.status !== 'active';
}

function apiRequest(path, options = {}) {
  const headers = options.headers || {};
  if (state.token) {
    headers.Authorization = `Bearer ${state.token}`;
  }

  return fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...headers
    }
  }).then(async (response) => {
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const error = new Error(data.error || 'حدث خطأ غير متوقع');
      error.status = response.status;
      throw error;
    }
    return data;
  });
}

function renderBoard(session) {
  boardEl.innerHTML = '';
  const size = session.boardSize || 10;

  for (let row = 0; row < size; row += 1) {
    for (let col = 0; col < size; col += 1) {
      const tile = document.createElement('div');
      tile.classList.add('tile');
      tile.dataset.row = row;
      tile.dataset.col = col;

      if (session.players.player1 && row === session.players.player1.base.row && col === session.players.player1.base.col) {
        tile.classList.add('base-1');
        tile.textContent = 'ق1';
      }

      if (session.players.player2 && row === session.players.player2.base.row && col === session.players.player2.base.col) {
        tile.classList.add('base-2');
        tile.textContent = 'ق2';
      }

      const isObstacle = session.obstacles.some((obstacle) => obstacle.row === row && obstacle.col === col);
      if (isObstacle) {
        tile.classList.add('obstacle');
        tile.textContent = '⛰';
      }

      if (session.players.player1 && row === session.players.player1.position.row && col === session.players.player1.position.col) {
        tile.classList.add('player-1');
        tile.textContent = session.players.player1.username.slice(0, 2).toUpperCase();
      }

      if (session.players.player2 && row === session.players.player2.position.row && col === session.players.player2.position.col) {
        tile.classList.add('player-2');
        tile.textContent = session.players.player2.username.slice(0, 2).toUpperCase();
      }

      boardEl.append(tile);
    }
  }
}

function renderLog(session) {
  logContainer.innerHTML = '';
  const entries = session.history || [];
  entries.forEach((entry) => {
    const logNode = logEntryTemplate.content.cloneNode(true);
    const timeEl = logNode.querySelector('time');
    const playerEl = logNode.querySelector('.player');
    const detailEl = logNode.querySelector('.detail');

    const time = new Date(entry.timestamp);
    timeEl.textContent = time.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
    playerEl.textContent = entry.player ? entry.player : '-';
    detailEl.textContent = entry.detail;

    logContainer.append(logNode);
  });

  logContainer.scrollTop = logContainer.scrollHeight;
}

function updateSessionInfo() {
  if (!state.session) {
    sessionInfoEl.innerHTML = '<p>لا توجد جلسة نشطة.</p>';
    turnIndicator.textContent = 'الدور: -';
    return;
  }

  const { id, status, turn, winner, players } = state.session;
  const player1 = players.player1;
  const player2 = players.player2;

  sessionInfoEl.innerHTML = `
    <p><strong>المعرف:</strong> ${id}</p>
    <p><strong>الحالة:</strong> ${translateStatus(status)}</p>
    <p><strong>الدور الحالي:</strong> ${turn ? translatePlayer(turn) : '-'}</p>
    <p><strong>الفائز:</strong> ${winner ? translatePlayer(winner) : '-'}</p>
    <p><strong>اللاعب 1:</strong> ${player1 ? player1.username : 'بانتظار'}</p>
    <p><strong>اللاعب 2:</strong> ${player2 ? player2.username : 'بانتظار'}</p>
  `;

  const isActive = status === 'active';
  const isPlayerTurn = isActive && state.user && turn && state.session.players[turn]?.userId === state.user.id;

  controlButtons.forEach((btn) => {
    btn.disabled = !(isPlayerTurn);
  });
  attackBtn.disabled = !(isPlayerTurn);

  turnIndicator.textContent = isActive ? `الدور: ${translatePlayer(turn)}` : status === 'completed' && winner ? `انتهت اللعبة — الفائز: ${translatePlayer(winner)}` : 'الدور: -';

  renderBoard(state.session);
  renderLog(state.session);
}

function translateStatus(status) {
  switch (status) {
    case 'waiting':
      return 'بانتظار لاعب آخر';
    case 'active':
      return 'نشطة';
    case 'completed':
      return 'مكتملة';
    default:
      return status;
  }
}

function translatePlayer(key) {
  switch (key) {
    case 'player1':
      return 'اللاعب 1';
    case 'player2':
      return 'اللاعب 2';
    default:
      return key;
  }
}

function handleRegister(event) {
  event.preventDefault();
  const username = registerUsernameInput.value.trim();
  const password = registerPasswordInput.value.trim();

  apiRequest('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ username, password })
  })
    .then(() => {
      updateAuthStatus('تم التسجيل بنجاح، يمكنك الآن تسجيل الدخول.', 'success');
      registerForm.reset();
    })
    .catch((error) => {
      updateAuthStatus(error.message, 'error');
    });
}

function handleLogin(event) {
  event.preventDefault();
  const username = loginUsernameInput.value.trim();
  const password = loginPasswordInput.value.trim();

  apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password })
  })
    .then((data) => {
      setAuthState({ token: data.token, user: data.user });
      updateAuthStatus('تم تسجيل الدخول بنجاح.', 'success');
      loginForm.reset();
    })
    .catch((error) => {
      updateAuthStatus(error.message, 'error');
    });
}

function handleCreateSession() {
  apiRequest('/game/sessions', { method: 'POST' })
    .then((session) => {
      state.session = session;
      updateSessionInfo();
      joinIdInput.value = session.id;
      updateAuthStatus('تم إنشاء جلسة جديدة. شارك المعرف مع لاعب آخر.', 'success');
    })
    .catch((error) => {
      updateAuthStatus(error.message, 'error');
    });
}

function handleJoinSession() {
  const gameId = joinIdInput.value.trim();
  if (!gameId) {
    updateAuthStatus('يرجى إدخال معرف الجلسة.', 'error');
    return;
  }

  apiRequest(`/game/sessions/${gameId}/join`, { method: 'POST' })
    .then((session) => {
      state.session = session;
      updateSessionInfo();
      updateAuthStatus('تم الانضمام إلى الجلسة بنجاح.', 'success');
    })
    .catch((error) => {
      updateAuthStatus(error.message, 'error');
    });
}

function requestState(gameId) {
  if (!gameId) {
    return;
  }
  apiRequest(`/game/sessions/${gameId}`)
    .then((session) => {
      state.session = session;
      updateSessionInfo();
    })
    .catch((error) => {
      updateAuthStatus(error.message, 'error');
    });
}

function handleMove(direction) {
  if (!state.session) {
    return;
  }

  apiRequest(`/game/sessions/${state.session.id}/move`, {
    method: 'POST',
    body: JSON.stringify({ direction })
  })
    .then((session) => {
      state.session = session;
      updateSessionInfo();
    })
    .catch((error) => {
      updateAuthStatus(error.message, 'error');
      requestState(state.session.id);
    });
}

function handleAttack() {
  if (!state.session) {
    return;
  }

  apiRequest(`/game/sessions/${state.session.id}/move`, {
    method: 'POST',
    body: JSON.stringify({ action: 'attack' })
  })
    .then((session) => {
      state.session = session;
      updateSessionInfo();
    })
    .catch((error) => {
      updateAuthStatus(error.message, 'error');
      requestState(state.session.id);
    });
}

registerForm.addEventListener('submit', handleRegister);
loginForm.addEventListener('submit', handleLogin);
createSessionBtn.addEventListener('click', handleCreateSession);
joinSessionBtn.addEventListener('click', handleJoinSession);
controlButtons.forEach((btn) => {
  btn.addEventListener('click', () => handleMove(btn.dataset.direction));
});
attackBtn.addEventListener('click', handleAttack);

updateAuthStatus();
updateButtons();
sessionInfoEl.innerHTML = '<p>لا توجد جلسة نشطة.</p>';
renderBoard({ boardSize: 10, obstacles: [], players: { player1: null, player2: null } });
