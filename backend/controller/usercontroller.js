const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userModel = require('../model/usermodel.js');

const login = async (req,res) =>{
    try{
        const {phone,password} = req.body;
        const user = await userModel.findOne({ phone });
        if(!user){
            return res.status(404).send({ message: "User not found" });
        }
        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(401).send({ message:"Invalid credentials" });
        }
        const token = jwt.sign(
            {_id : user._id.toString()},
            process.env.JWT_KEY
        );
        return res.status(200).send({ user,token, message: "Sucessfully logged in" });

    }catch(err){
        res.status(400).send({ message: err.message });
    }
    
};

const signup = async(req,res) => {
    try{
        const { name,email,phone,password} = req.body;
        const existing = await userModel.findOne({ phone });
        if(existing){
            res.status(400).send({ message: "user already exits" });
        }
        const newuser = new userModel({ name,email,phone,password});
        await newuser.save();
    }
    catch(err){
        res.status(400).send({ message: err.message});
    }
};

module.exports = { login,signup };