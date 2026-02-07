import { Server, Socket } from "socket.io";
import Message from "../models/Message";
import {
  addUser,
  removeUser,
  getUsersInRoom,
  getUserBySocket,
} from "../utils/userHelpers";

export const socketHandlers = (io: Server, socket: Socket) => {
  console.log(" Socket connected:", socket.id);

  // JOIN ROOM
socket.on("joinRoom", async ({ username, room }) => {
  socket.join(room);

  addUser({
    socketId: socket.id,
    username,
    room,
  });

  
  const messages = await Message.find({ room })
    .sort({ createdAt: 1 })
    .limit(50);

  
  socket.emit("chatHistory", messages);


  io.to(room).emit("onlineUsers", getUsersInRoom(room));
});


  // CHAT MESSAGE
  socket.on("chatMessage", async ({ room, username, text }) => {
    if (!text?.trim()) return;

    const message = await Message.create({
      room,
      username,
      text,
    });

    io.to(room).emit("chatMessage", message);
  });

  // TYPING
  socket.on("typing", ({ room, username }) => {
    socket.to(room).emit("typing", { username });
  });

  // DISCONNECT
  socket.on("disconnect", () => {
    const user = getUserBySocket(socket.id);

    if (user) {
      removeUser(socket.id);
      io.to(user.room).emit(
        "onlineUsers",
        getUsersInRoom(user.room)
      );
    }
  });
};
