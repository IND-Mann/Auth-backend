const express = require("express");
const app = express();

app.use(express.json());

require("dotenv").config()

const user = require("./routes/user")

app.use("/api",user)

const PORT = process.env.PORT || 4000;
app.listen(PORT,()=>{
    console.log(`started at ${PORT}`)
})

const dbConnect = require("./config/db");
dbConnect();