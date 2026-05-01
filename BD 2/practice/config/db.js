const mongoose = require("mongoose");
require('dotenv').config();

module.exports.connect = () => {
  mongoose.connect(process.env.MONGODB_URL)
    .then(() => {
      console.log("✅ MongoDB Connected successfully");
    })
    .catch((error) => {
      console.error("❌ MongoDB server Error", error);
      console.error(error.message);
      process.exit(1);
    });
};
