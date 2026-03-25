import express from "express"
import dotenv from "dotenv"
dotenv.config() //we keep avobe because we want earlier
import connectDb from "./config/db.js"
import authRouter from "./routes/authroutes.js" // Corrected import path
import cookieParser from "cookie-parser"
import cors from "cors" // Added missing import for cors
import userRouter from "./routes/user.routes.js"
import websiteRouter from "./routes/website.routes.js"

const app = express()
const port = process.env.PORT || 5000
const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174"
]

app.use(express.json()) //middleware used for sending data and 
app.use(cookieParser()) //for passing cookies correctly
app.use(cors({
    origin:(origin, callback)=>{
        if(!origin || allowedOrigins.includes(origin)){
            return callback(null, true)
        }
        return callback(new Error("Not allowed by CORS"))
    },
    credentials:true
})) //used for security so that ano other url or website do not access our data 
app.use("/api/auth",authRouter) //for adding this rout before all
app.use("/api/user",userRouter)
app.use("/api/website",websiteRouter)
app.listen(port,()=>{
    console.log("server is running")
    connectDb()
})
 
