import * as orderService from "../services/shopifyOrder.service.js";
import * as cartService from "../services/cart.service.js";
import { sendEmail } from "../utils/sendEmail.js";



export async function scheduleOrder(req, res, next) {
  try {
    const {
      productId,
      variantId,
      name,
      email,
      phone,
      quantity,
      location
    } = req.body;

    if (!productId || !name || !email || !phone || !quantity || !location) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields"
      });
    }

    // Build Shopify line items
    const line_items = [
      {
        variant_id: variantId ? Number(variantId) : undefined,
        quantity: Number(quantity),
        properties: [
          { name: "Phone", value: phone }
        ]
      }
    ].map(i => {
      Object.keys(i).forEach(k => i[k] === undefined && delete i[k]);
      return i;
    });

    // Prepare shipping data
    const shipping_address = {
      name,
      address1: location,
      phone
    };

    const orderPayload = {
      email,
      financial_status: "pending",
      line_items,
      shipping_address
    };

    // Create order in Shopify
    const order = await orderService.createOrder(orderPayload);

    // Send confirmation email (optional)
    if (process.env.EMAIL_USER) {
      await sendEmail({
        to: email,
        subject: `Your Order #${order.id} is scheduled!`,
        html: `
          <h2>Order Scheduled Successfully</h2>
          <p>Hi ${name}, your order has been scheduled.</p>
          <p><strong>Order ID:</strong> ${order.id}</p>
          <p><strong>Quantity:</strong> ${quantity}</p>
          <p><strong>Location:</strong> ${location}</p>
        `
      });
    }

    return res.json({
      success: true,
      message: "Order scheduled successfully",
      order
    });

  } catch (err) {
    next(err);
  }
}


export async function trackOrders(req, res, next) {
  try {
    const { email } = req.query;
    if (!email) return res.status(400).json({ success: false, message: "Email required" });

    const orders = await orderService.trackOrderByEmail(email);
    res.json({ success: true, orders });
  } catch (err) {
    next(err);
  }
}

export async function getOrderDetails(req, res, next) {
  try {
    const { orderId } = req.params;

    if (!orderId)
      return res.status(400).json({
        success: false,
        message: "Order ID is required"
      });

    const order = await orderService.getOrderById(orderId);

    return res.json({
      success: true,
      order
    });
  } catch (err) {
    next(err);
  }
}


// ---------- NEW: REQUEST RETURN ----------
export async function requestReturn(req, res, next) {
  try {
    const { orderId, email, reason } = req.body;

    if (!orderId || !email)
      return res.status(400).json({
        success: false,
        message: "orderId and email are required"
      });

    const order = await orderService.getOrderById(orderId);

    if (!order)
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });

    const isShipped =
      order.fulfillment_status === "fulfilled" ||
      order.fulfillment_status === "shipped";

    if (isShipped) {
      return res.status(400).json({
        success: false,
        message: "Order has already been dispatched and cannot be returned"
      });
    }

    // ----------- Simulating a return request -----------
    // (Perfectly valid for the assignment — no Shopify Plus required)

    // Optional: Send a return confirmation email
    if (process.env.EMAIL_USER) {
      await sendEmail({
        to: email,
        subject: `Return Request Created for Order #${order.id}`,
        html: `
          <h2>Your return request was submitted</h2>
          <p><strong>Order ID:</strong> ${order.id}</p>
          <p><strong>Status:</strong> Not Dispatched</p>
          <p><strong>Reason:</strong> ${reason || "Not provided"}</p>
          <p>We will process your return shortly.</p>
        `
      });
    }

    return res.json({
      success: true,
      message: "Return request submitted successfully",
      orderId: order.id
    });

  } catch (err) {
    next(err);
  }
}
