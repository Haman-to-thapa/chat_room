interface Props {
  rooms: string[];
  currentRoom: string;
  newRoom: string;
  setNewRoom: (v: string) => void;
  onRoomSelect: (room: string) => void;
  onCreateRoom: () => void;
  onLogout: () => void;
}

const RoomsPanel = ({
  rooms,
  currentRoom,
  newRoom,
  setNewRoom,
  onRoomSelect,
  onCreateRoom,
  onLogout,
}: Props) => {
  return (
    <div style={{ width: 180 }}>
      <h3>Rooms</h3>

      {rooms.map((r) => (
        <button
          key={r}
          onClick={() => onRoomSelect(r)}
          style={{
            display: "block",
            width: "100%",
            marginBottom: 6,
            padding: 6,
            fontWeight: currentRoom === r ? "bold" : "normal",
          }}
        >
          {r}
        </button>
      ))}

      <hr />

      <input
        placeholder="New room"
        value={newRoom}
        onChange={(e) => setNewRoom(e.target.value)}
        style={{ padding: 6, width: "100%", marginBottom: 6 }}
      />

      <button
        onClick={onCreateRoom}
        style={{ padding: 6, width: "100%" }}
      >
        Create Room
      </button>

      <hr />

      <button
        onClick={onLogout}
        style={{
          marginTop: 10,
          padding: 6,
          width: "100%",
          background: "#e74c3c",
          color: "#fff",
          border: "none",
          cursor: "pointer",
        }}
      >
        Logout
      </button>
    </div>
  );
};

export default RoomsPanel;
