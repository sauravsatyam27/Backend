const Post = require("../model/postModel");

exports.createPost = async (req,res) =>{
  try{

    const {title,body}= req.body;
    const post = new Post({
      title,body,
    })

    const savePost = await post.save();

    res.json({
      post:savePost,
    });
  }
  catch(error){

    return res.status(400).json({
      error:"Erroe While creating post"
    });
  }
}


exports.getAllPosts = async(req,res)=>{
  try{
     const posts = await Post.find().populate("likes").populate("comments").exex();
  res.json({
    posts,
   })
  }
  catch(error){

    return res.status(400).json({
      error:"Erroe While creating post"
    });
  }
 
}