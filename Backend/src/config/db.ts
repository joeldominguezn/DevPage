import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        const uri = process.env.MONGO_URI;
        const { connection } = await mongoose.connect(uri)
        const temp = `${connection.host}:${connection.port}/${connection.name}`;
        console.log(`MongoDB connected: ${temp}`);
    } catch (error)
    {
        console.log(error);
        process.exit(1);
    }
}