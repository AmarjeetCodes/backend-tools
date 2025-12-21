import express from "express";

import cookieParser from "cookie-parser";
import cors from cors;



const app = express();

// middlewares lets add cors

app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credential : true
}))

app.use(express.json({limit:"16kb"}))
app.use(express.urlencoded({limit:"16kb", extended:true}))
app.use(express.static("public"));
app.use(cookieParser());


export { app };