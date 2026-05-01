// importing models

const Post = require("../model/postModel");


exports.likePost = async(req,res)=>{
  try{
    const{post,user}= req.body;
    const like = new Like({
      post,user,
    });
    const savedLike = await like.save();


    // updating post colelction

        const updatedPost = await Post.findByIdAndUpdate(
          post,
          { $push: { likes: savedLike._id } },
          { new: true } // returns updated document
        )
        .populate("likes") .exec();

        res.json({
          post : updatedPost,
        });
  

  }
 catch (error) {
    return res.status(500).json({
      error: "Error while creating comment"
    })
  }
}

// unlike a post
exports.unlikePost = async (req,res)=>{
  try{

    const{post, like} = req.body

    // find and delete the like collection me se
    const deleteLike = await Like.findOneAndDelete({post:post , _id:like})

    //update post colelction

    const updatedPost = await Post.findByIdAndDelete(post,{$pull:{likes:deleteLike._id} }, {new:true});

    res.json({
      post : updatedPost
    })

  }
  catch(error){
     return res.status(500).json({
      error: "Error while creating comment"
    })
  }
}

exports.dummyLink = (req,res)=>{
    res.send("This is your Dummy Page")
}
