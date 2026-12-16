import express from "express"
import "dotenv/config"
import db from "./config/db.js"
import authRoutes from "./routes/authRoutes.js"
import todoRoutes from "./routes/todoRoutes.js"
import cors from "cors";
// dotenv.config()

const app = express()
// const PORT = 5000
app.use(express.json())
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}))
app.use(async (req, res, next) => {
  try {
    await db()
    next()
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "Database connection failed"
    })
  }
})


app.use("/api/v1/auth", authRoutes)
app.use("/api/v1/todos",todoRoutes)
    
app.get("/", (req, res)=>{
        res.json({
            status:true,
            message:"wel come tho backend",
        })
    })

//     try {
//   await db()

//   app.listen(PORT, () => {
//     console.log(`Server is running on ${PORT}`)
//   })
// } catch (error) {
//   console.log("Server failed:", error.message)
// }



if (process.env.NODE_ENV !== "production") {
  app.listen(5000, () => {
    console.log("Server running on port 5000")
  })
}

export default app