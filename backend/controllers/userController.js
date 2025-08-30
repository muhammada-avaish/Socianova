import User from "../models/User.js";
import bcrypt from "bcryptjs";

export const getUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateUser = async (req, res) => {
  try {
    const updates = { ...req.body };
    if (updates.password) {
      const salt = await bcrypt.genSalt(10);
      updates.password = await bcrypt.hash(updates.password, salt);
    }
    const updatedUser = await User.findByIdAndUpdate(req.params.id, updates, { new: true });
    res.status(200).json(updatedUser);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const followUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    const currentUser = await User.findById(req.body.currentUserId);
    if (!user.followers.includes(req.body.currentUserId)) {
      user.followers.push(req.body.currentUserId);
      currentUser.followings.push(req.params.id);
      await user.save();
      await currentUser.save();
      res.status(200).json({ message: "User followed" });
    } else {
      res.status(400).json({ message: "Already following" });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const unfollowUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    const currentUser = await User.findById(req.body.currentUserId);
    if (user.followers.includes(req.body.currentUserId)) {
      user.followers.pull(req.body.currentUserId);
      currentUser.followings.pull(req.params.id);
      await user.save();
      await currentUser.save();
      res.status(200).json({ message: "User unfollowed" });
    } else {
      res.status(400).json({ message: "Not following" });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
