const mongoose=require("mongoose");
const  Chat=require("./models/chat.js");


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


let chats=[
    {
     from:"neha",
     to:"ram",
     msg:"send me new book",
     created_at: new Date(),
   
    },
    {
     from:"rahul",
     to:"nita",
     msg:"how are you",
     created_at: new Date(),
    
    },
    {
     from:"govind",
     to:"ravindra",
     msg:"toad is collge",
     created_at: new Date(),
    
    },
    {
     from:"prakash",
     to:"vinod",
     msg:"you can see my phone",
     created_at: new Date(),
    
    },
    {
     from:"vinayak",
     to:"ramesh",
     msg:"hi toady yo free",
     created_at: new Date(),
    
    }
];


Chat.insertMany(chats)
 .then((res)=>{
    console.log(res);
 });