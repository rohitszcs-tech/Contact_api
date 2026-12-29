import{Contact} from "../Models/Contact.js"
export const newContact=async (req,res)=>{
      const{name,email,phone,type}=req.body;
      if(name==""|| email==""|| type==""||phone=="")
            return res.json({message:"all fields are required"})
      let saveContact=await Contact.create({
            name,
            email,
            phone,
            type,

      })
      res.json({message:"contact created successfully",success:true,data:saveContact})
}
export const getallContact=async (req,res) => {
      const userContact=await Contact.find();
      if(!userContact)
            return res.json({message:"no contact found",success: false})
      res.json({message:"ALl contct fetched",userContact});

      
}
export const getbyid=async(req,res)=>{
      const id=req.params.id
      const userContact=await Contact.findById(id);
      if(!userContact)
            return res.json({message:"not found",success:false})
      res.json({message:"contact fetched",userContact, success:true})
}