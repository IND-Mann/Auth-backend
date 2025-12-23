const bcrypt = require("bcrypt");
const User = require("../models/userModel");
const  jwt = require("jsonwebtoken");
const { options } = require("../routes/user");
require("dotenv").config();

exports.signUp = async (req, res)=>{
    try{
const {name, email, password, role}= req.body;
const checkEmail = await User.findOne({email});

if(checkEmail){
    return res.status(400).json({
        success:false,
        massage: "User Found already please Login directly"
    })
}
  
let hashPass;
try{
    hashPass =await bcrypt.hash(password, 10)
}catch(err){
return res.staus(400).json({
        success:false,
        massage: "Password not hashed"
    })
}


const user = await User.create({
    name, email,password: hashPass, role
})

res.status(200).json({
    success: true,
    massage:"user details created sucessfully"
})

}catch(err){
console.error(err);
return res.status(500).json({
    success:false,
    massage: 'internal server error'

})
    }
}

exports.login =async (req, res)=>{
    try{

        const {email , password}=req.body;
    if(!email || !password){
        return res.status(400).json({
            success: false,
            massage: "fill the detail carefully"
        })
    }
    let user = await User.findOne({email});

if(!user){
    return res.status(400).json({
        success: false,
        massage: "User Not found Please Sign Up"
    })
}
const payload ={
    email: user.email,
    id: user._id,
    role: user.role
}
if(await bcrypt.compare(password, user.password)){


let token = jwt.sign(payload, process.env.JWT_SECRET,{expiresIn: "2h"});


user = user.toObject();

user.token = token;
user.password= undefined;


const options ={
expires: new Date(Date.now() + 3 * 24 * 60 *60 *1000),
httpOnly: true
}
res.cookie("token", token, options).status(200).json({
    success: true,
    user,
    massage: "successfully Login"
})

}else{
    return res.status(400).json({
        success: false,
        massage: "password does not match"
    })
}
    }catch(err){
  return res.status(400).json({
        success: false,
        massage: "Login Faliure"
    })
    }
}