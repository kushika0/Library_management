const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/libraryDB", {
      serverSelectionTimeoutMS: 5000,
    });
    console.log("MongoDB Connected");
  } catch (error) {
    console.error("MongoDB initial connection error:", error.message);
  }
};

// 👇 VERY IMPORTANT
mongoose.connection.on("error", err => {
  console.error("MongoDB runtime error:", err.message);
});

mongoose.connection.on("disconnected", () => {
  console.error("MongoDB disconnected");
});

module.exports = connectDB;
