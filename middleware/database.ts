import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

let isConnected = false;

const connectDatabase = async () => {
  if (!MONGODB_URI) {
    throw new Error("MONGODB_URI is missing");
  }

  if (isConnected) {
    return;
  }

  if (mongoose.connections[0].readyState) {
    isConnected = true;
    return;
  }

  await mongoose.connect(MONGODB_URI);
  isConnected = true;
};

export default connectDatabase;