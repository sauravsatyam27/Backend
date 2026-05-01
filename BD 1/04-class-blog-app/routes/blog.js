const express = require("express");   
const mongoose = require('mongoose')  
const router = express.Router();

// Importing Controller
const {dummyLink, likepost, unlikePost} = require("../controller/likeController")
const {createComment} = require("../controller/commentController");
const { createPost, getAllPosts } = require("../controller/postController");

// Mapping Create

router.get("/dummyroute", dummyLink)
router.post("/comments/create",createComment)
router.post("/posts/create", createPost)
router.get("./posts",getAllPosts)
router.post("/likes/like", likepost)
router.post(".likes/unlike", unlikePost)


//export

module.exports = router;
