import express from "express"
const app = express()
import authRoutes from "./routes/auth.js"
import postsRoutes from "./routes/posts.js"
import userRoutes from "./routes/users.js"
import commentRoutes from "./routes/comments.js"
import likeRoutes from "./routes/likes.js"
import cookieParser from "cookie-parser"
import cors from "cors"
//middleware
app.use(express.json())
app.use((req,res,next)=>{
    res.header("Access-Control-Allow-Credentials",true)
    next()
})

app.use(cors({
    origin :"http://localhost:5173",
    credentials:true
}))
app.use(cookieParser())

app.use("/api/auth",authRoutes)
app.use("/api/users",userRoutes)
app.use("/api/posts",postsRoutes)
app.use("/api/comments",commentRoutes)
app.use("/api/likes",likeRoutes)


app.listen(8800 , () => {
    console.log("API working");
    
})