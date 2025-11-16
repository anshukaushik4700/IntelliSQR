import { Router } from "express";
import User from "../models/User";
import { signJwt } from "../utils/jwt";


const router = Router();


router.post("/signup", async (req, res) => {
  const { email, password, name } = req.body;

  const existing = await User.findOne({ email });
  if (existing) return res.status(400).json({ message: "Email already used" });

  const user = await User.create({ email, password, name });
  const token = signJwt({ id: user._id });

  res.json({
    token,
    user: { id: user._id, email: user.email, name: user.name },
  });
});


router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user || !(await user.comparePassword(password))) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  const token = signJwt({ id: user._id });

  res.json({
    token,
    user: { id: user._id, email: user.email, name: user.name },
  });
});

router.post("/forgot", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    
    user.password = password;
    await user.save();

    res.json({ message: "Password updated successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});



export default router;
