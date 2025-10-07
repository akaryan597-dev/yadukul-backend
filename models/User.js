const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
  name: {type:String, required:true},
  email: {type:String, required:true, unique:true, lowercase:true},
  phone: {type:String},
  role: {type:String, enum:['owner','staff','customer'], default:'customer'},
  passwordHash: {type:String, required:true},
  createdAt: {type:Date, default:Date.now}
});
module.exports = mongoose.model('User', UserSchema);
