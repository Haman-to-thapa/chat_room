import { useEffect, useState } from "react";
import { socket } from "../socket/socket";
import { type Message, type OnlineUser } from "../types/chat";
import { useNavigate } from "react-router-dom";

import RoomsPanel from "../components/RoomsPanel";
import ChatBox from "../components/ChatBox";
import OnlineUsers from "../components/OnlineUsers";

const Chat = () => {
  const navigate = useNavigate();
  const username = localStorage.getItem("username");

  const [rooms, setRooms] = useState<string[]>([
    "general",
    "tech",
    "random",
  ]);
  const [newRoom, setNewRoom] = useState("");

  const [room, setRoom] = useState("general");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [onlineUsers, setOnlineUsers] = useState<OnlineUser[]>([]);
  const [typingUser, setTypingUser] = useState<string | null>(null);

  // Guard
  useEffect(() => {
    if (!username) navigate("/");
  }, [username, navigate]);

  // Socket logic
  useEffect(() => {
    if (!socket.connected) socket.connect();

    setMessages([]);
    socket.emit("joinRoom", { username, room });

    socket.on("chatHistory", (history: Message[]) => {
      setMessages(history);
    });

    socket.on("chatMessage", (msg: Message) => {
      setMessages((prev) => [...prev, msg]);
    });

    socket.on("onlineUsers", (users: OnlineUser[]) => {
      setOnlineUsers(users);
    });

    socket.on("typing", ({ username }) => {
      setTypingUser(username);
      setTimeout(() => setTypingUser(null), 1500);
    });

    return () => {
      socket.off("chatHistory");
      socket.off("chatMessage");
      socket.off("onlineUsers");
      socket.off("typing");
    };
  }, [room, username]);

  const createRoom = () => {
    if (!newRoom.trim()) return;
    if (rooms.includes(newRoom)) return alert("Room exists");

    setRooms((prev) => [...prev, newRoom]);
    setRoom(newRoom);
    setNewRoom("");
  };

  const sendMessage = () => {
    if (!message.trim()) return;

    socket.emit("chatMessage", {
      room,
      username,
      text: message,
    });

    setMessage("");
  };

  const logout = () => {
    socket.disconnect();
    localStorage.removeItem("username");
    navigate("/");
  };

  return (
    <div style={{ display: "flex", padding: 20 }}>
      <RoomsPanel
        rooms={rooms}
        currentRoom={room}
        newRoom={newRoom}
        setNewRoom={setNewRoom}
        onRoomSelect={setRoom}
        onCreateRoom={createRoom}
        onLogout={logout}
      />

      <ChatBox
        room={room}
        messages={messages}
        message={message}
        typingUser={typingUser}
        onMessageChange={(v) => {
          setMessage(v);
          socket.emit("typing", { room, username });
        }}
        onSend={sendMessage}
      />

      <OnlineUsers users={onlineUsers} />
    </div>
  );
};

export default Chat;
