const express = require('express');
const router = express.Router();
const User = require('../models/userModel');
const jwt = require('jsonwebtoken');

router.post('/login', async (req, res) => {
    const user = await User.findOne({username:req.body.username});
    if(!user){
     return res.json({message:"User not found"});
    }
   try{
    if (user.password===req.body.password) {
      const payload={uname:req.body.username,pwd:req.body.password};
      const token = jwt.sign(payload, 'secret');
      res.status(200).send({message:"Login successful",usertoken:token});
      }
    } 
   catch (error) {
    res.status(500).json({ message: 'Error logging in' });
  }
});

module.exports = router;
