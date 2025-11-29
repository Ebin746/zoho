import * as otpService from "../services/otp.service.js";

export async function sendOtp(req, res, next) {
  try {
    const { phone } = req.body;
    if (!phone) {
      return res.status(400).json({ success: false, message: "phone required" });
    }

    const result = await otpService.sendOtp(phone);
    return res.json({ success: true, result });
  } catch (err) {
    next(err);
  }
}

export async function verifyOtp(req, res, next) {
  try {
    const { phone, code } = req.body;
    if (!phone || !code) {
      return res.status(400).json({ success: false, message: "phone + code required" });
    }

    const verified = await otpService.verifyOtp(phone, code);
    return res.json({ success: true, verified });
  } catch (err) {
    next(err);
  }
}
