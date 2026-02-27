const express = require('express');
const app = express();
const cors=require('cors');
const jwt = require('jsonwebtoken');
const connectDB = require('./db');
require('dotenv').config();
connectDB();
const PORT = process.env.PORT||4000;
const blogroutes = require('./routes/blogRoutes')
const blogmodels = require('./models/blogModel')
const userroutes = require('./routes/userRoutes')
const usermodels = require('./models/userModel')
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }))
app.use('/blogs',blogroutes);
app.use('/users',userroutes);
app.listen(PORT,()=>{
    console.log(`Server listening on port ${PORT}`);
})
