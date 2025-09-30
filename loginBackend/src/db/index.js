import mongoose from "mongoose";

const connectDB = async () => {
    try{
        const connect = await mongoose.connect(process.env.MONGODB_URI)
        console.log(`Mongo DB connected: ${connect.connection.host}`)
    } catch(err){
        console.log("MongoDB connection failed ", err)
        process.exit(1)
    }
}

export default connectDB