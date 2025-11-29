import express from "express";
import {
  
  trackOrders,
  scheduleOrder,
  getOrderDetails,
  requestReturn
} from "../controllers/order.controller.js";

const router = express.Router();

// ----- NEW ENDPOINTS -----
router.get("/details/:orderId", getOrderDetails);
router.post("/return", requestReturn);
// POST /api/orders/create
router.post("/schedule", scheduleOrder);

// GET /api/orders/track?email=...
router.get("/track", trackOrders);

export default router;
