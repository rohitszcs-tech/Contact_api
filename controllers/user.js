import {User} from '../Models/User.js'
import bcrypt from 'bcryptjs'
import jwt from'jsonwebtoken'
export const register=async(req,res)=>{
      const{name,email,password}=req.body;
      if(name == "" || email==""|| password=="")
            return res.json({message:"all fiels are mandatory"})
      let user=await User.findOne({email})
      if(user)
             return res.json({message:"user already exists",succes:false})


      console.log("printing data",req.body)
      const hashpass=await bcrypt.hash(password,12)


   user=await User.create({name,email,password:hashpass});
    
    
      res.json({message:"user created successfully",success:true,user})

}
export const login= async(req,res)=>{
      const {email,password}=req.body
      if(email=='' || password =="")
            return res.json({message:"all fields are required"})
      const user=await User.findOne({email})
      if(!user) return res.json({message:"user does not exist",succes:false})

            const validpasss=await bcrypt.compare(password,user.password);
            if(!validpasss) return res.json({message:"invalid password",succes:false});

const token=jwt.sign({user:user},process.env.JWT,{expiresIn:'1d'})

            res.json({message:`welcome ${user.name}`,token,success:true})


}