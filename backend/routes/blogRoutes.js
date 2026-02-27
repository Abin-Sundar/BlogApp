const express = require('express');
const router = express.Router();
const Blog = require('../models/blogModel');
const jwt = require('jsonwebtoken');
function verifyToken(req, res, next) {
  const token = localStorage.getItem('usertoken');
  try{
    if(!token) throw 'Unauthorized Access'
    let payload=jwt.verify(token,'secret')
    if(!payload) throw 'Unauthorized Access'
    next()
  }catch(err){
    res.json({message:err})
  }
}

router.get('/viewblogs', async (req, res) => {
  const blogs = await Blog.find();
  res.json(blogs);
});

router.post('/addblogs', verifyToken, async (req, res) => {
  const blog = new Blog(req.body);
  await blog.save();
  res.status(201).json(blog);
});

router.put('/updateblogs/:id', verifyToken, async (req, res) => {
  await Blog.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: 'Blog updated' });
});

router.delete('/deleteblogs/:id',verifyToken, async (req, res) => {
  await Blog.findByIdAndDelete(req.params.id);
  res.json({ message: 'Blog deleted' });
});

module.exports = router;
