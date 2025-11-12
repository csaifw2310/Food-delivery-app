const userModel = require("../models/user.model");
const foodpartnerModel=require('../models/foodpartner.model');
const jwt = require('jsonwebtoken')
const bcryt = require('bcryptjs')


// user register,login, logout controller 
async function registerUser(req,res){

   const {fullName,email,password} = req.body;

   const isUserAlreadyExist = await userModel.findOne({
    email
   })
   if(isUserAlreadyExist){
    return res.status(400).json({
        message:"User Already exists..."
    })
   }
  const hashedPassword = await bcryt.hash(password,10);

  const user = await userModel.create({
    fullName,
    email,
    password: hashedPassword
  })
  const token = jwt.sign({
    id: user._id,
  },process.env.JWT_SECRET)
  
  res.status(201).json({
    message: "User registered successfully",
    user: {
        id: user._id,
        email: user.email,
        fullName: user.fullName
    }
  })
}

async function loginUser(req,res){
    const {email,password}=req.body;
    const user = await userModel.findOne({
        email
    })
    if(!user){
        res.status(400).json({
            message: "Invalid username or password"
        })
    }
    const isPasswordValid = await bcryt.compare(password, user.password);
    if(!isPasswordValid){
        res.status(400).json({
            message:"Invalid username or password"
        })
    }
    const token = jwt.sign({
        id: user._id,
    },process.env.JWT_SECRET)
    
  res.cookie("token",token)
  res.status(200).json({
    message: "User logged In successfully",
    user:{
        id:user._id,
        email: user.email,
        fullName: user.fullName
    }
  })
}

function logoutUser(req,res){
    res.clearCookie("token");
    res.status(200).json({
        message: "User logged out successfully"
    })
}


//food-partner register,login , logout controller
async function registerfoodpartner(req,res) {
    const{name,email,password}= req.body;
     
    const isfoodpartnervalid = await foodpartnerModel.findOne({
        email
    })
    if(isfoodpartnervalid){
        res.status(400).json({
            message:"Foodpartner already exists"
        })
    }
    const hashedPassword = await bcrypt.hash(password,10);
    
    const foodpartner = await foodpartnerModel.create({
        email,
        name,
        password:hashedPassword
    })
const token = jwt.sign({
    id: foodpartner._id,
},process.env.JWT_SECRET)

res.status(200).json({
    message:"Foodpartner registered successfully...",
    foodpartner:{
        id: foodpartner._id,
        email: foodpartner.email,
        name: foodpartner.name
    }
})
}



async function foodpartnerlogin(req,res){
    const {email,password}=req.body;

    const foodpartner = await foodpartnerModel.findOne({
        email
    })
    if(!foodpartner){
        res.status(400).json({
            message:"Invalid foodpartner or password"
        })
    }



}



module.exports = {
    registerUser,
    loginUser,
    logoutUser
    
}