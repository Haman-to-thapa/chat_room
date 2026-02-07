import { socketUsers, SocketUser } from "../socketUsers";

export const addUser = (user: SocketUser) => {
  const index = socketUsers.findIndex(
    (u) => u.socketId === user.socketId
  );

  if (index !== -1) {
    socketUsers.splice(index, 1);
  }

  socketUsers.push(user);
};


export const removeUser = (socketId: string) => {
  const index = socketUsers.findIndex(
    (u) => u.socketId === socketId
  );
  if (index !== -1) socketUsers.splice(index, 1);
};

export const getUsersInRoom = (room: string) => {
  return socketUsers.filter((u) => u.room === room);
};

export const getUserBySocket = (socketId: string) => {
  return socketUsers.find((u) => u.socketId === socketId);
};
