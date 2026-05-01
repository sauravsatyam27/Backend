// steps:
/*

1. create a folder
2. move into that folder
3. npm init -y
4. open folder VS code
5. npm i express
6. create server.js

*/

// Server Instantantiate

const express = require('express')
const app = express();


// use to parese req,body in express -> PUT or POST
const bodyParser = require('body-parser');

// specifically parese JSON data $ add it to the request.Body object
app.use(bodyParser.json())

// activate the server on 3000 port
app.listen(3000, ()=>{
  console.log("Server stared at port no : 3000");
})


// creating a get request

//Routes
app.get('/', (request,response)=>{
  response.send("HELLO Ji")
})

app.post('/api/cars', (request,response) => {
  const {name, brand} = request.body;
  console.log(name);
  console.log(brand);
  response.send("Car submitted sucessfully")
})



const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/myDatabase')
.then(()=>{console.log("Connection sucessfully")})
.catch(()=>{console.log("Recieved an Error")})

