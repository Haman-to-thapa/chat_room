import { type OnlineUser } from "../types/chat";

interface Props {
  users: OnlineUser[];
}

const OnlineUsers = ({ users }: Props) => {
  return (
    <div style={{ width: 160 }}>
      <h3>Online</h3>
      {users.map((u) => (
        <p key={u.socketId}>{u.username}</p>
      ))}
    </div>
  );
};

export default OnlineUsers;
