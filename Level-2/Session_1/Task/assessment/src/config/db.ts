import mongoose from "mongoose";
import "dotenv/config";

export const connectDB = async (): Promise<void> => {
  // TODO: read process.env.MONGO_URI
  // TODO: connect with mongoose, log success
  // TODO: on failure log the error and exit the process (process.exit(1))

  try {
    const uri = process.env.MONGO_URI;
    if (!uri) throw new Error("MONGO URI is not defined.");

    await mongoose.connect(uri);
    console.log("Connected to database successfully.");
  } catch (error) {
    console.error("Could not connect to MONGODB: " + error);
    process.exit(1);
  }
};
