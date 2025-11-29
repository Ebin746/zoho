import twilio from "twilio";

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

// 📌 Send OTP to a phone number
export async function sendOtp(phone) {
  const verification = await client.verify.v2
    .services(process.env.TWILIO_VERIFY_SERVICE_SID)
    .verifications
    .create({
      to: phone,
      channel: "sms"
    });

  return {
    status: verification.status,   // pending
    to: phone
  };
}

// 📌 Verify OTP
export async function verifyOtp(phone, code) {
  const check = await client.verify.v2
    .services(process.env.TWILIO_VERIFY_SERVICE_SID)
    .verificationChecks
    .create({
      to: phone,
      code
    });

  return {
    status: check.status, // approved / failed
    to: phone
  };
}
