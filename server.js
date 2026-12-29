import express from 'express'
import mongoose from 'mongoose';
import bodyParser from 'express'
import{register,login} from  './controllers/user.js'
import router from './Routes/user.js'
import contactRouter from'./Routes/contact.js'
import {config} from "dotenv"

const app=express();
app.use(bodyParser.json())
//env setupp
config({path:'.env'})
app.get('/',(req,res)=>{
      res.json("home route")
})
app.use('/api/user',router);
      
app.use('/api/contact',contactRouter)
     



app.use(express.urlencoded({extended:true}))


mongoose.connect(process.env.MONGO_URI,{
      dbName:"NodeJs_course"
}).then(()=>console.log("mongo db connected")).catch((err)=>console.log(err))
const port=process.env.PORT;
app.listen(port,()=>console.log("server is running"))