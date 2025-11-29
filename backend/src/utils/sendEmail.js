import nodemailer from "nodemailer";

export async function sendEmail({ to, subject, text, html }) {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.warn("Email not configured — skipping sendEmail()");
    return null;
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  return await transporter.sendMail({
    from: `Zoho Bot <${process.env.EMAIL_USER}>`,
    to,
    subject,
    text,
    html
  });
}
