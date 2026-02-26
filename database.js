import mongoose from "mongoose";

const databaseConnection = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/crud-operation");
    console.log("Database connected successfully");
  } catch (error) {
    console.error("Database connection failed:", error.message);
  }
};

export default databaseConnection;
