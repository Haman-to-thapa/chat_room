import { Server } from "socket.io";
import http from "http";
import { socketHandlers } from "./handlers";

export function initSocket(server: http.Server) {
  const io = new Server(server, {
    cors: { origin: "*" },
  });

  io.on("connection", (socket) => {
    socketHandlers(io, socket);
  });

  return io;
}
