import  express from "express"
import signup,{login, getProfile, verifyOtp, resendOtp, getOtpStatus,  changePassword
} from "../controllers/authController.js"
import authMiddleware from "../middleware/authMiddleware.js"



const route = express.Router()

route.post("/signup", signup)
route.post("/login", login)
route.get("/getProfile",authMiddleware, getProfile)
route.post("/verifyOtp", verifyOtp)
route.post("/resendOtp", resendOtp)
route.post("/getOtpStatus", getOtpStatus)
route.put("/changePassword", authMiddleware, changePassword)

export default route