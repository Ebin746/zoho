import mongoose from "mongoose";

const connectDb = async () => {
  try {
    const base = await mongoose.connect(process.env.MONGODB_URL);

    console.log("Connected to MongoDB on port", base.connection.port);
  } catch (error) {
    console.error("Connection failed:", error.message);
  }
};

export default connectDb;
