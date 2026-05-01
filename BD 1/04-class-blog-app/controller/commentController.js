const Post = require("../model/postModel");
const Comment = require("../model/commentModel");
// bussiness Logic

exports.createComment = async (req, res) => {
  try {
    //fetch data from request body

    const { post, user, body } = req.body;

    // creating a new comment Object
    const comment = new Comment({
      post,
      user,
      body,
    });

    // save the new comment into the database

    const savedComment = await comment.save();

    //find the post by id and add the new comments to its comment Array
    const updatedPost = await Post.findByIdAndUpdate(
      post,
      { $push: { comments: savedComment._id } },
      { new: true } // returns updated document
    )
    .populate("comments")// populate the comments array with comment document
    .exec();
    
    res.json({
      post:updatedPost,

    });

  } catch (error) {
    return res.status(500).json({
      error: "Error while creating comment"
    })
  }
};
