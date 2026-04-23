let express = require('express');
let app = express();
let jwt = require('jsonwebtoken');
require('dotenv').config();
app.use(express.json());


let token = "";
app.get('/register',(req,res)=>{
    let {username,password}= req.query;
    token = jwt.sign({"name":username, "Pass":password},process.env.SECRET);
    let payload = token.split('.')[1];
    console.log(token);
    res.send(token);
})

let authenticate = ((req,res,next)=>{
    jwt.verify(token,process.env.SECRET,(err,user)=>{
        if(err)
            console.log(err)
        req.body=user;
    });
    next();
})

app.get('/order',authenticate,(req,res)=>{
    res.json({
        "message":"valid user"
    })
})

app.listen(process.env.port,()=>{
    console.log('Server is running on port 3000');
})