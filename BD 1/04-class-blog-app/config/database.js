const mongoose = require('mongoose');  // Import mongoose library
require("dotenv").config();            // Load environment variables

const connectWithDb = () => {
  mongoose.connect(process.env.DATABASE_URL)
    .then(() => {
      console.log("✅ MongoDB connected successfully")
    })
    .catch((error) => {
      console.error("❌ MongoDB connection error:", error)
      console.error(error.message);
      process.exit(1); // Stop the app if DB connection fails
    });
}

module.exports = connectWithDb;  // ✅ export the correct function
