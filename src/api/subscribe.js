import emailModel from "../schema/emailschema.js";
import userModel from "../schema/userdetail.js";
import express from "express"


const emailRouter = express.Router();


emailRouter.post("/subscribe", async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) {
            return res.json({
                message: "fill input",
                status: 400
            })
        };
        const emailAlready = await emailModel.findOne({ email });
        if (emailAlready) {
            return res.json({
                message: "Email Already Registered",
                status: 400
            })
        };

        const newEmail = new emailModel({
            email
        });
        await newEmail.save();
        return res.json({
            message: "Subscribe Successfully",
            status: 200
        })
    } catch (error) {
        return res.json({
            message: "Not Subscribe",
            status: 500
        })
    }
});

export default emailRouter;