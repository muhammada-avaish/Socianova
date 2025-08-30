import express from "express";
import { addMessage, getMessages } from "../controllers/messageController.js";

const router = express.Router();

// Add a new message
router.post("/", addMessage);

// Get messages between two users
router.get("/:conversationId", getMessages); // ✅ conversationId is required

export default router;
