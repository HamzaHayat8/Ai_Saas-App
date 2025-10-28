import User from "../models/user.js";

// Get the user data
export const getUser = async (req, res) => {
  try {
    const { userId } = req.auth();
    const user = await User.find({ userId }).sort({ createdAt: -1 });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ success: true, user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// fixed the Public data
export const getPublicData = async (req, res) => {
  try {
    const { userId } = req.auth();
    const user = await User.find({ userId, publish: true });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
