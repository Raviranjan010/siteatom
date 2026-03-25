import mongoose from "mongoose"
const connectDb= async()=>{
    try {
        const mongoUrl = process.env.MONGO_URL || process.env.MONGODB_URL
        if (!mongoUrl) {
            throw new Error("MongoDB connection string not found in MONGO_URL or MONGODB_URL")
        }
        await mongoose.connect(mongoUrl)
        console.log("db connected")


    }catch(error){
        console.log("db server", error.message)
    }
}
export default connectDb
