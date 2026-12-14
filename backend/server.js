import express from "express"
import "dotenv/config"
import db from "./config/db.js"
import authRoutes from "./routes/authRoutes.js"
import todoRoutes from "./routes/todoRoutes.js"
import cors from "cors";
// dotenv.config()

const app = express()
const PORT = 5000
app.use(express.json())
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}))

app.use("/api/v1/auth", authRoutes)
app.use("/api/v1/todos",todoRoutes)
    
app.get("/", (req, res)=>{
        res.json({
            status:true,
            message:"wel come tho backend",
        })
    })

    try {
  await db()

  app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`)
  })
} catch (error) {
  console.log("Server failed:", error.message)
}





