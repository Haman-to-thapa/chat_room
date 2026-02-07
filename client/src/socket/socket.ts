import { io, Socket } from "socket.io-client";

const SOCKET_URL = "https://chat-room-x0ga.onrender.com";

export const socket: Socket = io(SOCKET_URL, {
  autoConnect: false,
});

