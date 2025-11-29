import express from "express";
import { sendOtp, verifyOtp } from "../controllers/otp.controller.js";

const router = express.Router();

// POST /api/otp/send
router.post("/send", sendOtp);

// POST /api/otp/verify
router.post("/verify", verifyOtp);

export default router;
