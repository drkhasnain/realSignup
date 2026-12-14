import jwt from "jsonwebtoken"
const authMiddleware = async (req, res, next) =>{
    try {
        if(!req.headers.authorization){
            return res.status(401).json({
                status:false,
                message:"Unauthorized: Token missing"
            })
        }
        const verify = req.headers.authorization.split(" ")[1]
    const token = jwt.verify(verify, process.env.JWT_SECURET_KEY)
       req.userId = token.userId
    next()
    } catch (error) {
        res.status(401).json({
            status:false,
            message:error.message || "somthing went wrong"
        })
    }
    

}

export default authMiddleware