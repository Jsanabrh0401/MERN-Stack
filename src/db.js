import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect('mongodb+srv://juanhoyos0422:juan123456789@mernstack.anazi9g.mongodb.net/');
        console.log('>>>>>Database connected');
    } catch (error) {
        console.log(error);
    }
}