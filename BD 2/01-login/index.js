const express = require("express")
const app = express();

require('dotenv').config();
const PORT = process.env.PORT || 4000;

app.use(express.json());

// connect DB
require("./config/database").connect()



// routes
const user = require("./routes/user");
app.use("/api/v1", user);

app.get("/test", (req,res) => {
  res.send("✅ Test route working");
});

// activation

app.listen(PORT, ()=> {
  console.log(`App is listening at port : ${PORT}`);
});

