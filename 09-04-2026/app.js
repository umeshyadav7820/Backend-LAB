let express = require('express');
let mongoose = require('mongoose');
let path = require('path');
let product = require('./model/product');
let bodyparser = require('body-parser');
let methodOverride = require('method-override');
let app=express();
app.use(methodOverride("_method"));

let p = require('./seed');


app.use(bodyparser.urlencoded({extended:true}));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

mongoose.connect("mongodb://127.0.0.1:27017/3Q")
.then(()=>{
    console.log("connected to Mongodb");    
})
.catch((err)=>{
    console.log(err);
})

app.get('/products',async (req,res)=>{
    let p = await product.find();
    console.log(p);
    res.render('index',{p});
})

app.get('/products/new',(req,res)=>{
    res.render('new');
})

app.post('/products/new',async (req,res)=>{
    let {Pname,Pimg,Pprice,Pdesc}=req.body;
    let p1 = new product({
        name:Pname,
        price:Pprice,
        img:Pimg,
        description:Pdesc
    });
    await p1.save();
    console.log("product added to db");
    res.redirect('/products');
})

app.get('/products/:id',async (req,res)=>{
    let id = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).send('Product not found');
    }
    let productItem = await product.findById(id);
    if (!productItem) {
        return res.status(404).send('Product not found');
    }
    console.log(productItem);
    res.render('show',{product: productItem});                                            
})
app.get('/products/:id/edit',async (req,res)=>{
    let id = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).send('Product not found');
    }
    let productItem = await product.findById(id);
    if (!productItem) {
        return res.status(404).send('Product not found');
    }
    console.log(productItem);
    res.render('edit',{product: productItem});                                            
})

app.post('/products/:id/edit',async (req,res)=>{
    let id = req.params.id;
    let {Ename, Eprice, Eimg, Erating} = req.body;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).send('Product not found');
    }
    await product.findByIdAndUpdate(id, {
        name: Ename,
        price: Eprice,
        rating: Erating,
        img: Eimg
    });
    res.redirect(`/products/${id}`);
});

app.delete('/products/:id',async (req,res)=>{
    let id = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).send('Product not found');
    }
    let d = await product.deleteOne({_id:id});
    console.log("d");
    res.send("This is a delete Route ",id);
})
async function seeddb(){
    await product.insertMany(p);
    console.log("inserted into db");
}

app.listen(3000,()=>{
    console.log("app is running on port 3000");
})