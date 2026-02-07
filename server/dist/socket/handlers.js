"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.socketHandlers = void 0;
const Message_1 = __importDefault(require("../models/Message"));
const userHelpers_1 = require("../utils/userHelpers");
const socketHandlers = (io, socket) => {
    console.log(" Socket connected:", socket.id);
    // JOIN ROOM
    socket.on("joinRoom", async ({ username, room }) => {
        socket.join(room);
        (0, userHelpers_1.addUser)({
            socketId: socket.id,
            username,
            room,
        });
        const messages = await Message_1.default.find({ room })
            .sort({ createdAt: 1 })
            .limit(50);
        socket.emit("chatHistory", messages);
        io.to(room).emit("onlineUsers", (0, userHelpers_1.getUsersInRoom)(room));
    });
    // CHAT MESSAGE
    socket.on("chatMessage", async ({ room, username, text }) => {
        if (!text?.trim())
            return;
        const message = await Message_1.default.create({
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
        const user = (0, userHelpers_1.getUserBySocket)(socket.id);
        if (user) {
            (0, userHelpers_1.removeUser)(socket.id);
            io.to(user.room).emit("onlineUsers", (0, userHelpers_1.getUsersInRoom)(user.room));
        }
    });
};
exports.socketHandlers = socketHandlers;
