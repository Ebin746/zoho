import { shopify } from "../config/shopify.js";

export async function createOrder(orderPayload) {
  const res = await shopify.post(`/orders.json`, { order: orderPayload });
  return res.data.order;
}

export async function trackOrderByEmail(email) {
  const res = await shopify.get(`/orders.json?email=${encodeURIComponent(email)}`);
  return res.data.orders || [];
}

// ------- NEW: FETCH ORDER BY ID -------
export async function getOrderById(orderId) {
  const res = await shopify.get(`/orders/${orderId}.json`);
  return res.data.order;
}
