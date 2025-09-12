const connectToMongo=require("./db");
const express=require("express")
const app=express()


const authRouter=require('./routes/auth')
const notesRouter=require('./routes/notes')
app.use(express.json())




app.use(authRouter)
app.use(notesRouter)


app.listen(2000,()=>{
    console.log("server is ready-http://localhost:2000")
})

connectToMongo()