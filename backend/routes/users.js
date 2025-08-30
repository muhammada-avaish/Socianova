import express from "express";
import {
  getUser,
  updateUser,
  followUser,
  unfollowUser
} from "../controllers/userController.js";

const router = express.Router();

// Get user by ID
router.get("/:id", getUser); // ✅ Correct parameter name

// Update user info
router.put("/:id", updateUser);

// Follow a user
router.put("/:id/follow", followUser);

// Unfollow a user
router.put("/:id/unfollow", unfollowUser);

export default router;
