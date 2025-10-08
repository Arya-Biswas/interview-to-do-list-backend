const mongoose = require("mongoose");

const connectDB = async(req, res)=>{
try{
   await mongoose.connect(process.env.MONGO_URL,{
    useNewUrlParser:true,
    useUnifiedTopology:true
   })
   console.log("Connected to Mongo DB")
}
catch(e)
{
  console.log(e?.message||"")
}
}

module.exports= connectDB