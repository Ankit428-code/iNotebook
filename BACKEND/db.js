const mongoose=require("mongoose");

const mongoURI='mongodb://localhost:27017/iNotebook'

const connectToMongo=async()=>{
     await mongoose.connect(mongoURI).then(()=>{
        console.log("mongo connected to successfully")
     }).catch((err)=>{
        console.log(err.message)
     })
}
module.exports=connectToMongo;