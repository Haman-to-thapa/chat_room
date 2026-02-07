import { type Message } from "../types/chat";

interface Props {
  room: string;
  messages: Message[];
  message: string;
  typingUser: string | null;
  onMessageChange: (v: string) => void;
  onSend: () => void;
}

const ChatBox = ({
  room,
  messages,
  message,
  typingUser,
  onMessageChange,
  onSend,
}: Props) => {
  return (
    <div style={{ flex: 1, margin: "0 20px" }}>
      <h2>Room: {room}</h2>

      <div
        style={{
          minHeight: 300,
          border: "1px solid #ccc",
          padding: 10,
          marginBottom: 10,
        }}
      >
        {messages.map((m) => (
          <p key={m._id}>
            <b>{m.username}:</b> {m.text}
          </p>
        ))}

        {typingUser && (
          <p style={{ fontStyle: "italic", color: "#666" }}>
            {typingUser} is typing...
          </p>
        )}
      </div>

      <input
        value={message}
        onChange={(e) => onMessageChange(e.target.value)}
        placeholder="Type message..."
        style={{ padding: 6, width: "80%" }}
      />

      <button
        onClick={onSend}
        style={{ padding: 6, marginLeft: 5 }}
      >
        Send
      </button>
    </div>
  );
};

export default ChatBox;
