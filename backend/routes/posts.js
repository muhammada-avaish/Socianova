import express from "express";
import {
  createPost,
  getPost,
  getTimelinePosts,
  likePost
} from "../controllers/postController.js";

const router = express.Router();

// Create a post
router.post("/", createPost);

// Get a single post
router.get("/:id", getPost);

// Timeline posts for a user
router.get("/timeline/:userId", getTimelinePosts);

// Like/unlike a post
router.put("/:id/like", likePost);

export default router;
