import * as cartService from "../services/cart.service.js";

export async function getCart(req, res, next) {
  try {
    const cart = await cartService.getCartBySession(req.sessionId);
    res.json({ success: true, cart });
  } catch (err) {
    next(err);
  }
}

export async function addToCart(req, res, next) {
  try {
    const { productId, variantId, title, price, quantity } = req.body;
    const cart = await cartService.addItem(req.sessionId, {
      productId, variantId, title, price, quantity: quantity || 1
    });
    res.json({ success: true, cart });
  } catch (err) {
    next(err);
  }
}

export async function removeFromCart(req, res, next) {
  try {
    const { productId } = req.body;
    const cart = await cartService.removeItem(req.sessionId, productId);
    res.json({ success: true, cart });
  } catch (err) {
    next(err);
  }
}

export async function clearCart(req, res, next) {
  try {
    await cartService.clearCart(req.sessionId);
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
}
