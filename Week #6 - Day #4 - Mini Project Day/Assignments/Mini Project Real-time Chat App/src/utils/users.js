const rooms = new Map();

function addUser({ id, username, room }) {
  const roomLabel = room.trim();
  const normalizedRoom = roomLabel.toLowerCase();
  const sanitizedUsername = username.trim();

  if (!rooms.has(normalizedRoom)) {
    rooms.set(normalizedRoom, new Map());
  }

  const roomUsers = rooms.get(normalizedRoom);
  roomUsers.set(id, {
    id,
    username: sanitizedUsername,
    room: normalizedRoom,
    roomLabel
  });

  return roomUsers.get(id);
}

function removeUser(id) {
  let removedUser = null;

  rooms.forEach((roomUsers, roomName) => {
    if (roomUsers.has(id)) {
      removedUser = roomUsers.get(id);
      roomUsers.delete(id);

      if (roomUsers.size === 0) {
        rooms.delete(roomName);
      }
    }
  });

  return removedUser;
}

function getUser(id) {
  for (const roomUsers of rooms.values()) {
    if (roomUsers.has(id)) {
      return roomUsers.get(id);
    }
  }

  return null;
}

function getRoomUsers(room) {
  const normalizedRoom = room.trim().toLowerCase();
  if (!rooms.has(normalizedRoom)) {
    return [];
  }

  return Array.from(rooms.get(normalizedRoom).values());
}

module.exports = {
  addUser,
  removeUser,
  getUser,
  getRoomUsers
};
