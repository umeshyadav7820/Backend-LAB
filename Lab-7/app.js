let express = require('express');
let app = express();
let bcrypt = require('bcrypt');
let path = require('path');
let employe = require('./model/employe');
app.set('view engine','ejs');
app.set('views',path.join(__dirname,'views'));
app.use(express.urlencoded({extended:true})); // to get the data from the form without use body-Parser
app.get('/register',(req,res)=>{ // route where we render or go inside the register page
    res.render('register');
});
app.post("/register",(req,res)=>{
    let {Uname,Upass} = req.body; // get the data from the form
    bcrypt.hash(Upass,10,async (err,hash)=>{ // hash the password
        let e = new employe({
            empName:Uname,
            empPass:hash
        });
        await e.save(); // save the data in the database
        console.log("employee register Successfully !!");
    });
    res.send("registered Successfully !!");
});

mongoose.connect("mongodb://127.0.0.1:27017/3Q")
.then(()=>{
    console.log("connected to database successfully !!");
})
.catch((err)=>{
    console.log(err);
})

async function update(){
     await employe.updateMany({empName:"tejaswi"},{$set:{empName:"Yadav"}});
}
update();

app.listen(4000,()=>{
    console.log("app is running at port 4000")
});