import './loadEnv.js'
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import dealsRoutes from "./routes/deals.route.js"
import productRoutes from "./routes/product.route.js";
import cartRoutes from "./routes/cart.route.js";
import orderRoutes from "./routes/order.route.js";
import otpRoutes from "./routes/otp.route.js";


import sessionMiddleware from "./middlewares/session.middleware.js";
import errorHandler from "./utils/errorHandler.js";
import connectDb from "./config/db.js";

import { sendEmail } from './utils/sendEmail.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(cookieParser());
app.use(sessionMiddleware); // ensures sessionId cookie

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});
// routes
app.use("/api/deals",dealsRoutes)
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/otp", otpRoutes);

// health


// global error handler
app.use(errorHandler);
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
     connectDb()
      console.log(`Server running on port ${PORT}`);
     
    });
