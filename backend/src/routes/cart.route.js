import express from "express";
import {
  getCart,
  addToCart,
  removeFromCart,
  clearCart
} from "../controllers/cart.controller.js";

const router = express.Router();

// GET /api/cart
router.get("/", getCart);

// POST /api/cart/add
router.post("/add", addToCart);

// POST /api/cart/remove
router.post("/remove", removeFromCart);

// POST /api/cart/clear
router.post("/clear", clearCart);

export default router;
