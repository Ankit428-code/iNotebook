const express = require("express");
const router = express.Router();
const bcrypt =require("bcrypt")
const jwt =require("jsonwebtoken")
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const fetchuser = require("../middleware/fetchuser");

const JWT_SECRET='ankitiaagoodb$oy'

//create a USer using : post "/api/auth/createuser". No login required
router.post("/createuser", [
    body("name").isLength({ min: 3 }),
    body("email").isEmail(),
    body("password").isLength({ min: 5 })
], async(req, res) => {
    //if there are errors, return bad request and the errors
    try{
    const errors=validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({errors:errors.array() })
    }
    // check weather the user with this email exists already
    let user= await User.findOne({email:req.body.email})
    if(user){
        return res.status(400).json({error:"sorry a user with this email already exists"})
    }
    const salt=await bcrypt.genSalt(10)
    const secPass=await bcrypt.hash(req.body.password,salt)
    user=await User.create({
        name:req.body.name,
        password:secPass,
        email:req.body.email
    });

    const data={
        user:{
            id:user.id
        }
    }
   const authToken=jwt.sign(data,JWT_SECRET);
   res.json({authToken  })
}catch( error){
   console.log(error.message)
   res.status(500).send("Internal server error") 
}

})

//create a USer using : post "/api/auth/login".

router.post("/login",[
    body('email','Enter a valid email').isEmail(),
    body('password','password cant not be blank').exists(),
],async(req,res)=>{

    //if there  are error, return Bad request and the errors
    const errors=validationResult(req)
    if(!errors.isEmpty()){
        return res.status(400).json({errors:errors.array() })
    }

    const {email,password} = req.body;
    try {
        let user=await User.findOne({email})
        if(!user){
            return res.status(400).json({errors: 'please try to login with correct credentials'})
        }

        const passwordComapare= await bcrypt.compare(password,user.password)
        if(!passwordComapare){
            return res.status(400).json({errors: 'please try to login with correct credentials'})
        }
        const result={
            user:{
                id:user.id
            }
        }
       const authToken=jwt.sign(result,JWT_SECRET);
       res.json({authToken  })

    } catch( error){
        console.log(error.message)
        res.status(500).send("Some Error occured") 
     }
})

//ROUTE-3 Get loggedin user details using: post "/getuser". login require
    router.post("/getuser",fetchuser,async(req,res)=>{
        
        try {
            userId=req.user.id;
            const user=await User.findById(userId).select("-password")
            res.send(user)
        } catch( error){
            console.log(error.message)
            res.status(500).send("internal server error") 
         }
    
    })

module.exports = router;