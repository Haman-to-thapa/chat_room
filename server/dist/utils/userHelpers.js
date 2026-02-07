"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserBySocket = exports.getUsersInRoom = exports.removeUser = exports.addUser = void 0;
const socketUsers_1 = require("../socketUsers");
const addUser = (user) => {
    const index = socketUsers_1.socketUsers.findIndex((u) => u.socketId === user.socketId);
    if (index !== -1) {
        socketUsers_1.socketUsers.splice(index, 1);
    }
    socketUsers_1.socketUsers.push(user);
};
exports.addUser = addUser;
const removeUser = (socketId) => {
    const index = socketUsers_1.socketUsers.findIndex((u) => u.socketId === socketId);
    if (index !== -1)
        socketUsers_1.socketUsers.splice(index, 1);
};
exports.removeUser = removeUser;
const getUsersInRoom = (room) => {
    return socketUsers_1.socketUsers.filter((u) => u.room === room);
};
exports.getUsersInRoom = getUsersInRoom;
const getUserBySocket = (socketId) => {
    return socketUsers_1.socketUsers.find((u) => u.socketId === socketId);
};
exports.getUserBySocket = getUserBySocket;
