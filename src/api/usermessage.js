import userModel from "../schema/userdetail.js";
import express from "express"



const router = express.Router();

router.post("/message", async (req, res) => {
    try {
        const { question, name, email, message } = req.body;
        if (!question || !name || !email || !message) {
            return res.json({
                message: "Please filed all fileds",
                status: 400
            })
        };
        const exitEmail = await userModel.findOne({ email });
        if (exitEmail) {
            return res.json({
                message: "email already registered",
                status: 400
            })
        };
        const newUser = new userModel({
            question,
            name,
            email,
            message
        });
        await newUser.save();
        return res.json({
            message: "send message successfully",
            status: 200
        });
    } catch (error) {
        return res.json({
            message: "user message not sent",
            status: 500
        })
    }
});


export default router;

