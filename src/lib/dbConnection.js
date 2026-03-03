import mongoose from "mongoose";



const dbConnection = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL);
    } catch (error) {
        process.exit[1]
    }
};

export default dbConnection;