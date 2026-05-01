import express from "express";
const app  =  express();
import cors from "cors";

app.use(express.json({limit: "16kb"}))
app.use(express.urlencoded({extends:true, limit:"16kb"}))
app.use(express.static("public"))
app.use(cors());

app.use(cors({
    origin : process.env.CORS_ORIGIN?.split(",") || "https//localhost:5173",credentials:true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders : ["Autorization", "Content-Type"]
}))

app.get("/", (req,res)=>{
    res.send("welcome to basecoma")
})

export default app;