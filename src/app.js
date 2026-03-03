import express from "express"
import router from "./api/usermessage.js";
import cors from "cors"
import emailRouter from "./api/subscribe.js";


const app = express();
app.use(express.json());
app.use(cors());



app.use("/api/usermessage", router);
app.use("/api/email", emailRouter)




export default app;