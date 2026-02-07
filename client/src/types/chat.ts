export interface Message {
  _id?: string;
  room: string;
  username: string;
  text: string;
}

export interface OnlineUser {
  socketId: string;
  username: string;
  room: string;
}
