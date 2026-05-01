const express = require("express")

const app = express()

app.use(express.json());

app.get("/",(req,res)=>{
  res.send(`<h1> This is your haome page </h1>`)
})

app.post("/cars", (req, res) => {
  console.log(req.body); // This will print your JSON in the console
  res.send("Received a Post"); // Keep your original response
});


app.listen(4000,()=>{
  console.log("Sterded");
  
})