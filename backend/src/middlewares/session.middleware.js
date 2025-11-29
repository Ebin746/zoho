import { v4 as uuidv4 } from "uuid";

const COOKIE_NAME = "bot_session_id";
const COOKIE_MAX_AGE = 1000 * 60 * 60 * 24 * 30; // 30 days

export default function sessionMiddleware(req, res, next) {
  try {
    let sessionId = req.cookies[COOKIE_NAME];
    if (!sessionId) {
      sessionId = uuidv4();
      res.cookie(COOKIE_NAME, sessionId, {
        maxAge: COOKIE_MAX_AGE,
        httpOnly: true,
        sameSite: "Lax"
      });
    }
    req.sessionId = sessionId;
    next();
  } catch (err) {
    next(err);
  }
}
