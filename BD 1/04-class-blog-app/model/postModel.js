// importing mongoose

const mongoose = require("mongoose");

//route handler

const postSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },

  body: {
    type: String,
    required: true,
  },

  likes: [
    {
      // Array of likes
      type: mongoose.Schema.Types.ObjectId,

      ref: "Like",
    },
  ],

  comments: [
    {
      type: mongoose.Schema.Types.ObjectId,

      ref: "Comment",
    },
  ],
});

// exporting
module.exports = mongoose.model("Post", postSchema);

