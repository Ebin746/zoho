import * as shopifyProductService from "../services/shopifyProduct.service.js";

export async function fetchDeals(req, res, next) {
  try {
    const products = await shopifyProductService.fetchDeals();
    res.json({ success: true, products });
  } catch (err) {
    next(err);
  }
}

export async function getProduct(req, res, next) {
  try {
    const { id } = req.params;
    const product = await shopifyProductService.getProductById(id);
    res.json({ success: true, product });
  } catch (err) {
    next(err);
  }
}
