import mongoose from "mongoose";

const ItemSchema = new mongoose.Schema({
  productId: { type: String, required: true },
  variantId: { type: String },
  title: String,
  price: Number,
  quantity: { type: Number, default: 1 }
}, { _id: false });

const CartSchema = new mongoose.Schema({
  sessionId: { type: String, required: true, unique: true },
  items: { type: [ItemSchema], default: [] },
  updatedAt: { type: Date, default: Date.now }
});

export default mongoose.models.Cart || mongoose.model("Cart", CartSchema);
