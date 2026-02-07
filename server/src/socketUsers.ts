export interface SocketUser {
  socketId: string;
  username: string;
  room: string;
}

export const socketUsers: SocketUser[] = [];
