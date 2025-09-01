const mongoose = require('mongoose');
const productmodel = require('./productmodel.js');
const bcrypt = require('bcrypt');

const cartItem = new mongoose.Schema({
    product : {type:mongoose.Types.ObjectId, ref: productmodel},
    quantity : {type: Number,default: 1},
    total : {type:Number}
});

const orders = new mongoose.Schema({
    product : {type:mongoose.Types.ObjectId, ref: productmodel},
    quantity : {type: Number},
    status: {type:String},
    total : {type:Number},
    location: {type:String},
    deliveryPartner: {type:String}

})

const userSchema = new mongoose.Schema({
    name: {type:String,required:true,trim:true},
    email: {type:String,required:true,trim:true,unique:true},
    phone: {type:Number,required:true,unique:true},
    password: {type:String,required:true},
    state: {type:String},
    age:{type:Number},
    cart: [cartItem],
    orders: [orders]
},{timestamps:true});

userSchema.pre('save' , async function (next){
    if(! this.isModified('password')) return next();
    try{
        this.password = await bcrypt.hash(this.password,8);
    }catch(err){
        next(err);
    }
});

const userModel = mongoose.model('user',userSchema);
module.exports = userModel;
