const mongoose = require("mongoose");
const { dbUri } = require("./index");

const connectDB = async () => {
  try {
    await mongoose.connect(dbUri);
    console.log("✅ MongoDB Connected");
  } catch (err) {
    console.error("❌ DB connection failed:", err.message);
    process.exit(1);
  }
};

module.exports=connectDB;