const mongoose = require('mongoose');
const ProductSchema = new mongoose.Schema({
  name:String, price:Number, unit:String, qty:Number, img:String, type:String
},{timestamps:true});
module.exports = mongoose.model('Product', ProductSchema);
