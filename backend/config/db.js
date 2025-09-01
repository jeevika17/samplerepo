const mongoose = require('mongoose');

const connectdb = async() =>{
    try{
       await mongoose.connect('mongodb://localhost:27017/fooddelivery'); 
       console.log("mongo DB connected");
    }catch(err){
        console.error("Failed to connect", err.message);
        process.exit(1);
    }
};

module.exports = connectdb;