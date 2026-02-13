const mongoose = require("mongoose");
require("dotenv").config();

console.log("DB URI IS:",
process.env.MONGO_URI)

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected successfully");
  } catch (err) {
    console.error("MongoDB connection error:", err);
  }
}

module.exports = connectDB;