// Import the model

const Todo = require("../models/Todo")

//define route handler

exports.getTodo = async(req, res)=>{
  try {
      // fetch all todo item 
      const todos = await Todo.find({});

      // response
      res.status(200).json({
        sucess : true,
        data:todos,
        message: "Entire Todo Data is featched",
      });

  }

  catch(err){

    console.error(err);
    res.status(500)
    .json({
      sucess:false,
      data: "internal server error",
      message: err.message,
    })

  }
}


exports.getTodoById = async(req, res)=>{
  try {

    const id = req.params.id;
    const todo = await Todo.findById( {_id: id} ) // jaha pe _id ki value id ho vo value return kar do

    // data forgiven is not found

    if(!todo){
      return res.status(404).json({
        sucess : false,
        message:"No data found by this id",
      })
    }

    // data found

  
        res.status(200).json({
        sucess : true,
        data:todo,
        message: `Todo data found for id :  ${id}`,
      });
    

  }
  
  catch(err){

    
    console.error(err);
    res.status(500)
    .json({
      sucess:false,
      data: "internal server error",
      message: err.message,
    })

  }
}