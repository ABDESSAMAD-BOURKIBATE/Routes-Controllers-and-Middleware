const path = require('path');
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const { formatMessage } = require('./utils/messages');
const { addUser, removeUser, getUser, getRoomUsers } = require('./utils/users');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3002;
const BOT_NAME = 'OrbitBot';

app.use(express.static(path.join(__dirname, '..', 'public')));

function emitRoomUsers(room, roomLabel) {
  io.to(room).emit('roomUsers', {
    room: roomLabel,
    users: getRoomUsers(room).map(({ id, username }) => ({ id, username }))
  });
}

io.on('connection', (socket) => {
  socket.on('joinRoom', ({ username, room }) => {
    if (typeof username !== 'string' || typeof room !== 'string') {
      socket.emit('errorMessage', 'Invalid payload provided.');
      return;
    }

    const trimmedUsername = username.trim();
    const trimmedRoom = room.trim();

    if (!trimmedUsername || !trimmedRoom) {
      socket.emit('errorMessage', 'Username and room are required.');
      return;
    }

    const user = addUser({ id: socket.id, username: trimmedUsername, room: trimmedRoom });

    socket.join(user.room);

    socket.emit(
      'message',
      formatMessage({
        username: BOT_NAME,
        text: `Welcome to ${user.roomLabel} room, ${user.username}!`,
        type: 'system'
      })
    );

    socket.broadcast
      .to(user.room)
      .emit(
        'message',
        formatMessage({
          username: BOT_NAME,
          text: `${user.username} has joined the chat.`,
          type: 'system'
        })
      );

    emitRoomUsers(user.room, user.roomLabel);
  });

  socket.on('chatMessage', (message) => {
    const user = getUser(socket.id);
    if (!user) {
      return;
    }

    const text = typeof message === 'string' ? message.trim() : '';
    if (!text) {
      return;
    }

    const formattedMessage = formatMessage({ username: user.username, text });
    io.to(user.room).emit('message', formattedMessage);

    socket.broadcast
      .to(user.room)
      .emit('notification', { username: user.username, time: formattedMessage.time });
  });

  socket.on('leaveRoom', () => {
    const user = removeUser(socket.id);
    if (!user) {
      return;
    }

    socket.leave(user.room);

    io.to(user.room).emit(
      'message',
      formatMessage({
        username: BOT_NAME,
        text: `${user.username} has left the chat.`,
        type: 'system'
      })
    );

    emitRoomUsers(user.room, user.roomLabel);
    socket.emit('leftRoom');
  });

  socket.on('disconnect', () => {
    const user = removeUser(socket.id);
    if (!user) {
      return;
    }

    io.to(user.room).emit(
      'message',
      formatMessage({
        username: BOT_NAME,
        text: `${user.username} has disconnected.`,
        type: 'system'
      })
    );

    emitRoomUsers(user.room, user.roomLabel);
  });
});

server.listen(PORT, () => {
  console.log(`Real-time chat server listening on port ${PORT}`);
});
