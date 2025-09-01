const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    productname:{type:String},
    location:{type:String},
    restaturant :{type:String},
    price:{type:Number},
    available:{type:Boolean}
});

const productModel = mongoose.model('productmodel',productSchema);
module.exports = productModel;