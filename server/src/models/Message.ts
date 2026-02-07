import mongoose, { Schema, Document } from "mongoose";

export interface IMessage extends Document {
  room: string;
  username: string;
  text: string;
}

const MessageSchema: Schema = new Schema(
  {
    room: {
      type: String,
      required: true,
    },
    username: {
      type: String,
      required: true,
    },
    text: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model<IMessage>("Message", MessageSchema);
