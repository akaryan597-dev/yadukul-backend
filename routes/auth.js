const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

router.post('/register', async (req,res)=>{
  try{
    const {name,email,password,role,phone} = req.body;
    if(!email||!password||!name) return res.status(400).json({msg:'Missing fields'});
    const exists = await User.findOne({email});
    if(exists) return res.status(400).json({msg:'Email exists'});
    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({name,email,phone,role,passwordHash:hash});
    res.json({ok:true, user:{id:user._id,name:user.name,email:user.email,role:user.role}});
  }catch(e){ console.error(e); res.status(500).json({msg:'Server error'})}
});

router.post('/login', async (req,res)=>{
  try{
    const {email,password} = req.body;
    if(!email||!password) return res.status(400).json({msg:'Missing'});
    const user = await User.findOne({email});
    if(!user) return res.status(400).json({msg:'Invalid'});
    const match = await bcrypt.compare(password, user.passwordHash);
    if(!match) return res.status(400).json({msg:'Invalid'});
    const token = jwt.sign({id:user._id,role:user.role}, process.env.JWT_SECRET || 'secretkey', {expiresIn:'7d'});
    res.json({ok:true, token, user:{id:user._id,name:user.name,email:user.email,role:user.role}});
  }catch(e){ console.error(e); res.status(500).json({msg:'Server error'})}
});

module.exports = router;
