const express = require("express");
const router = express.Router();

const {login, signUp} = require("../controller/auth");
const {auth, isStudent, isAdmin} = require("../middleware/authMiddleware")

router.post("/login", login);
router.post("/signup", signUp);

router.get("/test", auth, (req, res)=>{
    return res.status(200).json({
        success: true,
        massage: "test success full"
    })
});

router.get("/student", auth ,isStudent, (req, res)=>{
    return  res.status(200).json({
        success: true,
        massage: "welcome to student protected route"
    })
});

router.get("/admin", auth ,isAdmin, (req, res)=>{
    return  res.status(200).json({
        success: true,
        massage: "welcome to admin protected route"
    })
});

module.exports = router;