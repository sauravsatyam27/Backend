const express = require("express");
const { connect } = require("mongoose");
const app = express();

require('dotenv').config();

const PORT = process.env.PORT || 4000;

app.use(express.json());

require("./config/db").connect()


// routes

const user = require("./routes/user");
app.use("/api/v1", user);

app.get("/test", (req,res) =>{
  res.send("✅ Test route working Mr. Satyam");
});

app.listen(PORT, ()=>{
  console.log(`App is listening at PORT ${PORT}`);
  
});