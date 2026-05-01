// Import the model

const Todo = require("../models/Todo")

// Define route handler

exports.createTodo = async(req , res)=>{

  try{

    // Extract title and description from request body
    const{title,description}= req.body;

    //create a new Todo obj and insert in DB
    const response = await Todo.create({title,description}); // Todo.create new obj bana dega ".create " and "Todo model ka name'"

    // send a json response with a sucess flag

    res.status(200).json(  //HTTP status code set karta hai. // 200 mtlb OK
      {
        sucess:true,
        data:response,
        message : "Entry created sucessfully"
      }
    )
  }
  catch(err){

    console.error(err);
    console.log(err);
    res.status(500)
    .json({
      sucess:false,
      data: "internal server error",
      message: err.message,
    })
    
  }
}