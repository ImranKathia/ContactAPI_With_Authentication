import jwt from "jsonwebtoken";
import { User } from "../Models/User.js";
export const isAuthentication=async(req,res,next)=>{
    const token=req.header("Auth")

    //console.log("Check token",token)
if(!token) return res.json({message:"Login First",success:false})

    const decoded=jwt.verify(token,process.env.JWT);

    //console.log("Decoded Token",decoded)

    const id=decoded.userId;

    let user=await User.findById(id);

    if(!user) return res.json({message:"User not found",success:false})
        req.user=user;
         next();
}