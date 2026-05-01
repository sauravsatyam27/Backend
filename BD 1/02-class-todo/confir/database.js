const mongoose = require('mongoose')  // Import mongoose library

// Import dotenv to load environment variables from .env file
require("dotenv").config()

const dbConnect = () => {
  mongoose.connect(process.env.DATABASE_URL)   // Connect using DATABASE_URL from .env
    .then(() => {
      console.log("✅ MongoDB connected successfully")
    })
    .catch((error) => {
      console.error("❌ MongoDB connection error:", error)
      console.error(error.message);
      process.exit(1) // Stop the app if DB connection fails
    })
}

module.exports = dbConnect