import Cart from "../models/Cart.js";

export async function getCartBySession(sessionId) {
  let cart = await Cart.findOne({ sessionId });
  if (!cart) {
    cart = await Cart.create({ sessionId, items: [] });
  }
  return cart;
}

export async function addItem(sessionId, item) {
  const cart = await getCartBySession(sessionId);
  const existing = cart.items.find(i => i.productId === item.productId);
  if (existing) {
    existing.quantity = Number(existing.quantity) + Number(item.quantity || 1);
  } else {
    cart.items.push(item);
  }
  cart.updatedAt = new Date();
  await cart.save();
  return cart;
}

export async function removeItem(sessionId, productId) {
  const cart = await getCartBySession(sessionId);
  cart.items = cart.items.filter(i => i.productId !== productId);
  cart.updatedAt = new Date();
  await cart.save();
  return cart;
}

export async function clearCart(sessionId) {
  await Cart.findOneAndUpdate({ sessionId }, { items: [], updatedAt: new Date() }, { upsert: true });
}
