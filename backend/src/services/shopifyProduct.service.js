import { shopify } from "../config/shopify.js";

/**
 * Format Shopify product into a clean object for Deals section
 */
function formatProduct(p) {
  return {
    id: p.id,
    title: p.title,
    description: p.body_html || "",
    image: p.image?.src || (p.images?.length ? p.images[0].src : null),
    product_url: `https://${process.env.SHOPIFY_STORE_DOMAIN}/products/${p.handle}`,
    variants: p.variants.map(v => ({
      id: v.id,
      title: v.title,
      price: v.price,
      compare_at_price: v.compare_at_price,
      sku: v.sku,
      available: v.available
    }))
  };
}

/**
 * fetchDeals
 * Fetch limited products, clean them, and return minimal required info.
 */
export async function fetchDeals(limit = 12) {
  const res = await shopify.get(`/products.json?limit=${limit}`);
  const products = res.data.products || [];
  return products.map(formatProduct);
}

/**
 * getProductById
 * Fetch a single product and return cleaned minimal info.
 */
export async function getProductById(productId) {
  const res = await shopify.get(`/products/${productId}.json`);
  const p = res.data.product;

  return formatProduct(p);
}
