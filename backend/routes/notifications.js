import express from "express";
import { getNotifications, markAsRead } from "../controllers/notificationController.js";

const router = express.Router();

// Get notifications for a user
router.get("/:userId", getNotifications);

// Mark a notification as read
router.put("/:id/read", markAsRead);

export default router;
