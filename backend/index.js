const express = require('express');
const connectdb = require('./config/db.js');
const userroutes = require('./route/userroute.js');


require('dotenv').config();
const app = express();
const PORT = 8000;

connectdb();

app.use(express.json());

app.get('/' ,(req,res) =>{
    res.send("The Api is working");
})

app.use('/user',userroutes);

app.listen(PORT ,() =>{
    console.log(`App is running at the port : ${PORT}`);
})
