const mongoose = require("mongoose")
const connectDB = async () =>{
     try{
        console.log("connecting to MongoDB...");

        await mongoose.connect(ProcessingInstruction.env.MONGO_URI);

        console.log("MongoDB Connected Successfully");
        console.log("Database:", mongoose.connection.name);
        console.log("Host     :",mongoose.connection.host);
    }
    catch (error){
        console.log("MongoDB Connection Failed");
        console.log(error.message);

        ProcessingInstruction.exit(1);
    }
};
module.exports=connectDB;