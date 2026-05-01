const mongoose = require("mongoose");
require('dotenv').config()

  module.exports.connect = ()=>{

    mongoose.connect(process.env.MONGODB_URL)
      .then(() => {
      console.log("✅ MongoDB connected successfully")
    })
    .catch((error) => {
      console.error("❌ MongoDB connection error:", error)
      console.error(error.message);
      process.exit(1); // Stop the app if DB connection fails
    });
  }

