import express from "express"
import dotenv from "dotenv"
import dbConnection from "./src/lib/dbConnection.js";
import app from "./src/app.js";

dotenv.config();
dbConnection();


const port = process.env.PORT || 3000


app.listen(port, () => {
    console.log(`Server is start on ${port}`)
})