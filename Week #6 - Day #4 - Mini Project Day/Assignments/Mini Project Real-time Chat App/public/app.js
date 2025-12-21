const socket = io();

const overlay = document.getElementById('join-overlay');
const joinForm = document.getElementById('join-form');
const usernameInput = document.getElementById('username');
const roomInput = document.getElementById('room');
const joinButton = joinForm.querySelector('button[type="submit"]');
const appContainer = document.getElementById('chat-app');
const leaveButton = document.getElementById('leave-btn');
const roomNameEl = document.getElementById('room-name');
const usersListEl = document.getElementById('users');
const userCountEl = document.getElementById('user-count');
const messagesEl = document.getElementById('messages');
const messageForm = document.getElementById('message-form');
const messageInput = document.getElementById('message-input');
const statusDot = document.getElementById('status-dot');
const statusText = document.getElementById('status-text');
const typingIndicator = document.getElementById('typing-indicator');
const toastEl = document.getElementById('toast');
const overlayHint = document.getElementById('overlay-hint');
const presetButtons = [...document.querySelectorAll('[data-room]')];

const state = {
  username: '',
  room: '',
  roomLabel: '',
  pendingJoin: null,
  joined: false
};

let toastTimeoutId = null;

function showToast(message) {
  if (!toastEl) {
    return;
  }

  toastEl.textContent = message;
  toastEl.classList.add('show');

  if (toastTimeoutId) {
    clearTimeout(toastTimeoutId);
  }

  toastTimeoutId = setTimeout(() => {
    toastEl.classList.remove('show');
  }, 2800);
}

function resetChatUi() {
  messagesEl.innerHTML = '';
  usersListEl.innerHTML = '';
  userCountEl.textContent = '0';
  roomNameEl.textContent = 'Room';
  typingIndicator.classList.add('hidden');
  typingIndicator.textContent = '';
}

function setStatus(status) {
  if (!statusDot || !statusText) {
    return;
  }

  switch (status) {
    case 'connected':
      statusDot.style.background = '#34d399';
      statusDot.style.boxShadow = '0 0 0 4px rgba(52, 211, 153, 0.14)';
      statusText.textContent = 'Connected';
      break;
    case 'connecting':
      statusDot.style.background = '#6366f1';
      statusDot.style.boxShadow = '0 0 0 4px rgba(99, 102, 241, 0.12)';
  statusText.textContent = 'Connecting...';
      break;
    default:
      statusDot.style.background = '#f87171';
      statusDot.style.boxShadow = '0 0 0 4px rgba(248, 113, 113, 0.18)';
      statusText.textContent = 'Offline';
  }
}

function scrollMessagesToBottom() {
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function buildMessageElement({ username, text, time, type = 'message' }) {
  const wrapper = document.createElement('div');
  wrapper.classList.add('message');

  if (type === 'system') {
    wrapper.classList.add('system');
  } else if (username === state.username) {
    wrapper.classList.add('me');
  }

  if (type === 'system') {
    const messageText = document.createElement('div');
    messageText.classList.add('text');
    messageText.textContent = text;
    const meta = document.createElement('div');
    meta.classList.add('meta');
    meta.textContent = time;

    wrapper.append(messageText, meta);
    return wrapper;
  }

  const meta = document.createElement('div');
  meta.classList.add('meta');

  const author = document.createElement('span');
  author.classList.add('author');
  author.textContent = username === state.username ? 'You' : username;

  const timestamp = document.createElement('span');
  timestamp.classList.add('time');
  timestamp.textContent = time;

  meta.append(author, timestamp);

  const messageText = document.createElement('div');
  messageText.classList.add('text');
  messageText.textContent = text;

  wrapper.append(meta, messageText);
  return wrapper;
}

function renderMessage(message) {
  const element = buildMessageElement(message);
  messagesEl.append(element);
  window.requestAnimationFrame(scrollMessagesToBottom);
}

function renderUsers(users) {
  usersListEl.innerHTML = '';

  users.forEach(({ id, username }) => {
    const item = document.createElement('li');
    if (id === socket.id) {
      item.classList.add('me');
    }
    item.textContent = id === socket.id ? `${username} (you)` : username;
    usersListEl.append(item);
  });

  userCountEl.textContent = String(users.length);
}

function joinChat({ username, room }) {
  state.username = username;
  state.room = room;
  state.joined = true;
  state.roomLabel = '';

  overlay.classList.add('hidden');
  appContainer.classList.remove('hidden');
  overlayHint.textContent = 'Switch rooms anytime from inside the chat.';

  resetChatUi();
  setStatus('connecting');

  socket.emit('joinRoom', { username, room });
  messageInput.focus();
  showToast(`Joining #${room.toLowerCase()} as ${username}...`);
}

function handleJoinSubmit(event) {
  event.preventDefault();

  const username = usernameInput.value.trim();
  const room = roomInput.value.trim();

  if (!username || !room) {
    showToast('Nickname and room are both required.');
    return;
  }

  joinButton.disabled = true;
  joinButton.textContent = state.joined ? 'Switching...' : 'Connecting...';

  const desired = { username, room };

  if (state.joined) {
    state.pendingJoin = desired;
    socket.emit('leaveRoom');
  } else {
    joinChat(desired);
    joinButton.disabled = false;
    joinButton.textContent = 'Enter Chat';
  }
}

function handleLeave() {
  if (!state.joined) {
    overlay.classList.remove('hidden');
    appContainer.classList.add('hidden');
    return;
  }

  state.pendingJoin = null;
  socket.emit('leaveRoom');
}

function handleMessageSubmit(event) {
  event.preventDefault();

  if (!state.joined) {
    showToast('Join a room to start chatting.');
    return;
  }

  const text = messageInput.value.trim();
  if (!text) {
    return;
  }

  socket.emit('chatMessage', text);
  messageInput.value = '';
  messageInput.focus();
}

function handlePendingJoin() {
  const next = state.pendingJoin;
  state.pendingJoin = null;

  if (next) {
    joinChat(next);
  } else {
    state.username = '';
    state.room = '';
    state.joined = false;
    state.roomLabel = '';

    resetChatUi();
    appContainer.classList.add('hidden');
    overlay.classList.remove('hidden');
    overlayHint.textContent = 'Pick a room to jump back in.';
    joinButton.disabled = false;
    joinButton.textContent = 'Enter Chat';
  }
}

presetButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const preset = button.dataset.room ?? '';
    roomInput.value = preset;
    roomInput.focus();
  });
});

joinForm.addEventListener('submit', handleJoinSubmit);
leaveButton.addEventListener('click', handleLeave);
messageForm.addEventListener('submit', handleMessageSubmit);

messageInput.addEventListener('input', () => {
  if (!state.joined) {
    typingIndicator.classList.add('hidden');
    return;
  }

  if (messageInput.value.trim()) {
    typingIndicator.textContent = 'Press Enter to send';
    typingIndicator.classList.remove('hidden');
  } else if (state.roomLabel) {
    typingIndicator.textContent = `Connected as ${state.username}`;
    typingIndicator.classList.remove('hidden');
  } else {
    typingIndicator.classList.add('hidden');
  }
});

socket.on('message', (message) => {
  renderMessage(message);

  if (message.type === 'system') {
    typingIndicator.classList.add('hidden');
  }
});

socket.on('roomUsers', ({ room, users }) => {
  state.roomLabel = room;
  roomNameEl.textContent = room;
  renderUsers(users);

  if (state.username) {
    typingIndicator.textContent = `Connected as ${state.username}`;
    typingIndicator.classList.remove('hidden');
  }

  setStatus('connected');
  joinButton.disabled = false;
  joinButton.textContent = 'Enter Chat';
});

socket.on('notification', ({ username, time }) => {
  if (username && username !== state.username) {
    showToast(`${username} sent a new message - ${time}`);
  }
});

socket.on('errorMessage', (error) => {
  showToast(error);
  setStatus('offline');

  joinButton.disabled = false;
  joinButton.textContent = 'Enter Chat';
  overlay.classList.remove('hidden');
  appContainer.classList.add('hidden');
  state.joined = false;
});

socket.on('leftRoom', () => {
  showToast('You left the room.');
  handlePendingJoin();
});

socket.on('disconnect', () => {
  setStatus('offline');
  if (state.joined) {
    showToast('Connection lost. Attempting to reconnect...');
  }
});

socket.io.on('reconnect', () => {
  if (!state.joined) {
    return;
  }

  showToast('Reconnected to the server.');
  if (state.username && state.room && !state.pendingJoin) {
    socket.emit('joinRoom', { username: state.username, room: state.room });
  }
});

socket.io.on('reconnect_attempt', () => {
  setStatus('connecting');
});

window.addEventListener('beforeunload', () => {
  if (state.joined) {
    socket.emit('leaveRoom');
  }
});

setStatus(socket.connected ? 'connected' : 'offline');
usernameInput.focus();
