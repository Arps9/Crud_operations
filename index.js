const express=require("express");
const app=express();
const path=require("path");
const methodOverride=require('method-override');
const mongoose=require("mongoose");
const  Chat=require("./models/chat.js");
const ExpressError=require("./ExpreeError");

const port=3000;

app.set("view engine" ,"ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));
app.use(methodOverride("_method"));

main()
 .then((res)=>{
    console.log("connection set");
 })
 .catch((err)=>{
    console.log()
 });


async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/fakewhatapp' );
}





app.get("/chat", async(req,res)=>{
     let chats= await Chat.find();
    res.render("home.ejs",{chats});
   
})

app.get("/chat/add",(req,res)=>{
     
    res.render("new.ejs");
    
   
    
});

app.post("/chat/add",async(req,res)=>{
    let {from,to,msg}=req.body;
    const newc=new Chat({
        from:from,
        to:to,
        msg:msg,
      created_at:new Date(),
    });
    await newc.save(); 
    res.redirect("/chat");
});

app.get("/chat/:id", async(req,res)=>{
    let {id}=req.params;
    let c=await Chat.findById(id);
    if(!c){
        throw new ExpressError(401,"err");
    }
    res.render("edit.ejs",{c});
})

app.get("/chat/edit/:id",async(req,res)=>{
    let {id}=req.params;
    let c=await Chat.findById(id);
    res.render("edit.ejs",{c});
});

app.patch("/chat/edit/:id",async(req,res)=>{
    let{id}=req.params;
    let {msg}=req.body;
    await Chat.findByIdAndUpdate(id,{msg:msg});
    res.redirect("/chat");
});

app.delete("/chat/delete/:id",async(req,res)=>{
    let {id}=req.params;
    
    await Chat.findByIdAndDelete(id);
    res.redirect("/chat");
})

app.use((err,req,res,next)=>{
    let{status=500,message="error"}=err;
    res.status(status).send(message);
})
app.listen(port,()=>{
    console.log("server work on the port 3000");
})