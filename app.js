require("dotenv").config();

const userRouter = require('./routes/user.routes');
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser');
const express = require('express');
const IndexRouter = require('./routes/index.route');
const app = express();


app.use(cookieParser());

const connectToDB = require('./config/db');
connectToDB();



app.set('view engine', 'ejs');
app.use(express.json());
app.use('/',IndexRouter);
app.use(express.urlencoded({extended:true}));
app.use('/user',userRouter);

app.listen(3000,()=>{
    console.log('Server is running on port 3000');
})