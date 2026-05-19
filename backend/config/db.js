const mongoose = require("mongoose");

const connectDb = async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDb Connected Successfully");
    }
    catch(err){
        console.err("MongoDb is not Connected");
        console.err(message.err);
        process.exit(1);
    }
}

module.exports =  connectDb;