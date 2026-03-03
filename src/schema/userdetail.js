import mongoose, { Schema } from "mongoose";




const userSchema = new Schema({
    question: {
        type: String,
        anum: ["new", "quote"]
    },
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    message: {
        type: String,
        required: true
    }
});


const userModel = mongoose.model("userDetails", userSchema);


export default userModel;