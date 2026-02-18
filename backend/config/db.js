import mongoose from "mongoose";
import dotenv from "dotenv"

//creating function to connect mongoDB
const connectDb = async () => {
    try {
        //connect mongodb
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.error("MongoDb Connection failed: ", error.message);
        process.exit(1); //stops entire app, 0 means success, 1 means error
    }
}

export default connectDb