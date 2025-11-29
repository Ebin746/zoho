import express from "express";
import { fetchDeals, getProduct } from "../controllers/product.controller.js";

const router = express.Router();

// GET /api/products/deals
router.get("/", fetchDeals);

// GET /api/products/:id
router.get("/:id", getProduct);

export default router;
