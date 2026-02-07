import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { socket } from "../socket/socket";

const Login = () => {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const handleJoin = () => {
    if (!username.trim()) {
      alert("Username required");
      return;
    }

    localStorage.setItem("username", username);

    if (!socket.connected) {
      socket.connect();
    }

    navigate("/chat");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Join Chat</h2>

      <input
        type="text"
        placeholder="Enter username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <br /><br />

      <button onClick={handleJoin}>Enter</button>
    </div>
  );
};

export default Login;
