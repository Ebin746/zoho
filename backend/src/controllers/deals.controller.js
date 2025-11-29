// src/controllers/deals.controller.js
import { readDeals } from "../services/googleSheets.service.js";

export async function getDeals(req, res) {
  try {
    const products = await readDeals();
    return res.json({ success: true, products });
  } catch (err) {
    console.error("Deals fetch error:", err);
    return res.status(500).json({ success: false, message: err.message });
  }
}
