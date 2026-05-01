// Import the model

const Todo = require("../models/Todo")

//define route handler

exports.deleteTodo = async(req, res)=>{
  try {
      const {id} = req.params;
      await Todo.findByIdAndDelete(id)

      res.json({
        sucess: true,
        messgae : "ToDo deleted sucessfully"
      })
  }

  catch(err){

    console.error(err);
    res.status(500)
    .json({
      sucess:false,
      data: "internal server error",
      message: err.message,
    });

  }
}