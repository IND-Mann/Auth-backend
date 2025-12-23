
const mongoose = require("mongoose");

require("dotenv").config();
const dbConnect = ()=>{
    mongoose.connect(process.env.MONGO_URL,{
        //  useNewUrlParser: true,
        // useUnifiedTopology: true,
    }).then(()=>{
        console.log("db connected");
    }).catch((err)=>{
        console.error(err);
        process.exit(1);
    })
}

module.exports = dbConnect;