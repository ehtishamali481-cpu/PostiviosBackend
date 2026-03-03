import mongoose, { Schema } from "mongoose";

const emailSchema = new Schema({
    email: {
        type: String,
        required: true
    }
});

const emailModel = mongoose.model("subscribe Email", emailSchema);

export default emailModel;