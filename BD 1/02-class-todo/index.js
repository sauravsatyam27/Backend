const express = require("express")
const app = express();

//load config file
require("dotenv").config()

const PORT = process.env.PORT || 4000;

// middle ware to parse  json request body

app.use(express.json());


// import routes for TODO API
const todoRoutes = require("./routes/todos");

// mount or add the todo Api's routes

app.use("/api/v1", todoRoutes); // base url + /api/v1  // base url = 

// start the server

app.listen(PORT,()=>{
  console.log(`server is running at poort no : ${PORT}`);
})

// connect to database

const dbConnect = require("./confir/database");  // require is like import in Express
dbConnect();

// default route

app.get("/", (req,res)=>{
  res.send(`<h1> This is your home Page </h1>`)
})