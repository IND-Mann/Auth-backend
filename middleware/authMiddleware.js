const jwt = require("jsonwebtoken");
require("dotenv").config();

exports.auth = async (req, res, next)=>{
    try{
    
        const token = req.body.token;

        if(!token){
            return res.status(400).json({
                success: false,
                massage: "token missing "
            });
        }

        try{
const decode = jwt.verify(token, process.env.JWT_SECRET);
console.log(decode);
req.user = decode;

        }catch(err){
  return res.status(400).json({
                success: false,
                massage: "token is invalid "
            });
        }

        next();
    }catch(err){
        return res.status(400).json({
                success: false,
                massage: "internal server error, token cant verify"
            });
    }
}


exports.isStudent =async( req, res,next)=>{
    try{
        if(req.user.role !== "Student"){
            return res.status(400).json({
                success: false,
                massage: "this is protected route for student you cant enter"
            });
        }

        next();
    }catch(err){
        return res.status(400).json({
                success: false,
                massage: "user role not match"
            });

    }
}

exports.isAdmin = async( req, res, next)=>{
    try{
 if(req.user.role !== "Admin"){
            return res.status(400).json({
                success: false,
                massage: "this is protected route for Admin"
            });
        }
        next();
    }catch(err){
        return res.status(400).json({
                success: false,
                massage: "user role not match"
            });
    }
}