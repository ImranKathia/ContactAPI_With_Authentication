import bcrypt from "bcryptjs";
import { User } from "../Models/User.js";
import jwt from "jsonwebtoken";
export const register=async(req,res)=>{
    const {name,email,password}=req.body;
    if(name=="" || email=="" || password=="") return res.json({message:"All fields are required"})
          
        let user=await User.findOne({email})
        if(user) return res.json({message:"User already exists with this email",success:false})

            const hashPassword=await bcrypt.hash(password,10)
         user=await User.create({name,email,password:hashPassword})
        res.json({message:"User created successfully...!",success:true,user})
   // console.log("print req body",req.body);
    //res.json({message:"User registered successfully",data:req.body})
}
export const login=async(req,res)=>{
    const {email,password}=req.body;
    if(email=="" || password=="") return res.json({message:"All fields are required"})
        const user=await User.findOne({email});
    if(!user) return res.json({message:"User not exist",success:false})

        const ValidPass=await bcrypt.compare(password,user.password)

        if(!ValidPass) return res.json({message:"Invalid password",success:false})

            const token=jwt.sign({userId:user._id},process.env.JWT,{
                expiresIn:"15d"
            })

            res.json({message:`Welcome ${user.name}`,token,success:true})
          
}