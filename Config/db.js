let mongoose = require("mongoose");

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URL || process.env.MONGO_URI || "mongodb://localhost:27017/KEC_DB";

  try {
    await mongoose.connect(mongoUri);
    console.log("Database connected successfully");
  } catch (err) {
    console.log("MongoDB error:", err.message);
  }
};

module.exports = connectDB;