import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  conversationId: {
    type: String, // Unique identifier for a conversation between users
    required: true
  },
  sender: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  receiver: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  text: {
    type: String,
    default: ""
  },
  media: {
    type: String, // Optional image/file URL
    default: ""
  },
  read: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

export default mongoose.model("Message", messageSchema);
