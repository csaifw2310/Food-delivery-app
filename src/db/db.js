const mongoose = require('mongoose');

function mongoDB() {
    mongoose.connect(process.env.MONGODB_URI)
    .then(()=>{
        console.log("MongoDB connected...")
    })
    .catch((err)=>{
        console.log("MongoDB connection error",err)
    })
}

module.exports = mongoDB;