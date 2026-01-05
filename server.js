import express from "express";
//import { default as bodyParser, default as express } from "express";
import bodyParser from "express";
import mongoose from "mongoose";
//import { register } from "./Controllers/user.js";
import userRouter from "./Routes/user.js";
import contactRouter from "./Routes/contact.js";
import { config } from "dotenv";

const app=express()
app.use(bodyParser.json())

// .env setup
config({path:".env"})
// home route
app.get("/",(req,res)=>{
    res.json({message:"This is home route working"})
})
 // user router
app.use("/api/user",userRouter)

// contact router
app.use("/api/contact",contactRouter)

mongoose.connect(process.env.MONGO_URI,{
    dbName:"Contact",
}).then(()=>console.log("MongoDB connected...!")).catch((err)=>console.log(err))
const port=process.env.PORT;
app.listen(port,()=>console.log(`Server running at port ${port}`))