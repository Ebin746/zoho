// src/routes/deals.routes.js
import express from "express";
import { getDeals } from "../controllers/deals.controller.js";

const router = express.Router();

router.get("/", getDeals);

export default router;
