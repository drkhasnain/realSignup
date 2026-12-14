import UserModel from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"
import transporter from "../config/mail.js";
import crypto from "crypto"
import nodemailer from "nodemailer";
const signup = async (req, res) =>{
try {
        const {fullName, email,password} = req.body
        if(!fullName?.trim() || !email?.trim() || !password?.trim()){
        return res.status(400).json({
         status: false,
    message: "Please fill all required fields"
    })}
    const otp = crypto.randomInt(100000, 1000000)
    const otpHash =await bcrypt.hash(otp.toString(),10)
    const hashPassword = await bcrypt.hash(password, 10)
    const normalizedEmail = email.trim().toLowerCase()
    const otpExpiresAt = new Date(Date.now() + 1 * 60 * 1000)
    const data = await UserModel.create({fullName, email:normalizedEmail,password:hashPassword, otpExpiresAt:otpExpiresAt ,
        otpHash:otpHash })
 await transporter.sendMail({
    from:process.env.my_Email,
    to:normalizedEmail,
    subject:"Email Verification",
    text:`your OTP is ${otp}.It is valid for 5 mintues`
 });
 data.otpResendAvailableAt = new Date(Date.now() + 60 * 1000)
await data.save()
    res.status(201).json({
        status:true,
        message:"OTP send successgully",
        fullName:data.fullName,
        email:data.email,  
         
    })

        
    } catch (error) {
   if(error.code === 11000){
    return res.status(409).json({
        status: false,
    message: "Email already exists"
    })
   } 

  res.status(500).json({
     status:false,
            message:"Server Error"
  })      
        
    }
    
}

export const login = async (req, res) =>{
    try {
        const {email, password} = req.body
        if(!email?.trim() || !password?.trim()){
            return res.json({
                status:false,
                message:"fill the field"
            })
        }
        const normalizedEmail = email.trim().toLowerCase()
        const data =await UserModel.findOne({email:normalizedEmail})
        if(!data){
           return res.json({
                status:false,
                message:"user not found"
            })
        }
    
        const comparePass = await bcrypt.compare(password, data.password)
        if(!comparePass){
      return res.json({
                status:false,
                message:"Wrong email or password"
            })
        }

        if (!data.isVerified) {
    return res.status(403).json({
        status: false,
        message: "Please verify your email first"
    })
}
        const token = jwt.sign({userId : data._id},process.env.JWT_SECURET_KEY, {expiresIn:"1d"} )
    
        res.json({
            status:true,
            message:"login successfully",
            data:{
                fullName : data.fullName,
                email : data.email
            },
            token:token
        })
    
    
    
    } catch (error) {
        res.json({
            status:false,
            message: error?.message ||  "something went wrong"   })
    }

}
export const getProfile = async (req, res) =>{
   try {
        const userId =  req.userId
   const data = await UserModel.findOne({_id : userId})
   if(!data){
    return res.json({
        status:false,
        message:"no user found"
    })}
    res.json({
        status:true,
        message:"Profile fetched successfully",
        data:{
            fullName : data.fullName,
            email:data.email,
            _id : data._id
        }
    }) }
     catch (error) {
        res.json({
            status:false,
            message:error.message ||"somthing went wrog"
        })
    }
    
}
export const verifyOtp = async(req, res) =>{
    try {
        
const {email, otp} = req.body
    const data = await UserModel.findOne({email})
    if(!data){
return res.status(404).json({
status:false,
message:"user not found"
})
    }


if (!data.otpHash || !data.otpExpiresAt) {
    return res.status(400).json({
        status: false,
        message: "OTP not found. Please request a new OTP"
    })
}

if(Date.now() > data.otpExpiresAt.getTime()){
        return res.status(400).json({
            status:false,
            message: "your otp has expired!"
        })
    }
   const verifyHash =await bcrypt.compare(otp.toString(), data.otpHash)
   if(!verifyHash){
    return res.status(400).json({
        status:false,
        message: "Invalid OTP"
    })
}
    

    data.isVerified = true,
    data.otpHash = null,
    data.otpExpiresAt = null
    data.otpResendAvailableAt = null
    await data.save()

res.status(200).json({
status:true,
message:"Email verified successfully"
})
    } catch (error) {
       res.status(500).json({
status:false,
message: error.message || "somthing went wrong"
       }) 
    }
}
export const resendOtp = async (req, res) =>{
    try {
         const {email} = req.body
    const data = await UserModel.findOne({email})
    if(!data){
     return   res.status(404).json({
     status:false,
     message:"user not found"
        })
    }
    if(data.isVerified){
     return   res.status(400).json({
     status:false,
     message:"Email already verified"
        })
    }
    
    if (
    data.otpResendAvailableAt &&
    Date.now() < data.otpResendAvailableAt.getTime()
) {
    return res.status(429).json({
        status: false,
        message: "Please wait before requesting another OTP"
    })
}
    const otp = crypto.randomInt(100000, 1000000)
    const otpHash =await bcrypt.hash(otp.toString(), 10)


    await transporter.sendMail({
    to:email,
    from:process.env.my_Email,
    subject:"to verify otp",
    text:`resnd otp ${otp}`
 })

    
    data.otpExpiresAt = new Date(Date.now() + 1 * 60 * 1000)
    data.otpHash = otpHash
    await data.save()

    data.otpResendAvailableAt = new Date(Date.now() + 60 * 1000)

 res.status(200).json({
status:true,
message:"new Otp send successfully"
 })

    } catch (error) {
            console.log("RESEND ERROR:", error.message);

        res.status(400).json({
            status:false,
            message:"somthing went wrong"
        })
    }
   

}
export const getOtpStatus = async (req, res) => {
    try {
         const {email} = req.body
    const data = await UserModel.findOne({email})
    if(!data){
        return res.status(404).json({
            status:false,
            message:"no use found"
        })
    }

      if (!data.otpResendAvailableAt) {
            return res.status(200).json({
                status: true,
                remainingSeconds: 0
            })
        }

    const remainingMs = data.otpResendAvailableAt.getTime() - Date.now()
    const remainingSeconds = Math.max(0, Math.ceil(remainingMs / 1000))

    res.status(200).json({
      status:true,
      remainingSeconds
    })

    } catch (error) {
        res.status(500).json({
            status:false,
            message: error.message || "somthing went wrong"
        })
    }
   

}

export const changePassword = async (req, res) => {
    const userId = req.userId
    const password = req.body.currentPassword
    const newPassword = req.body.newPassword
try {
    const data = await UserModel.findById(userId)
    if(!data){
        return res.status(400).json({
            status:false,
            message:"user not found"
        })
    }

    
    const comparePass = await bcrypt.compare(password , data.password)
    if(!comparePass){
        return res.status(400).json({
            status:false,
            message:"Current password is incorrect"

        })
    } 
    if(newPassword.length < 8){
         return res.status(400).json({
            status:false,
            message:"Password must be at least 8 characters"
        })
    }
    if(newPassword !== req.body.confirmPassword){
        return res.status(400).json({
            status:false,
            message:"password not matched"
        })
    }
  const updeted = await bcrypt.hash(newPassword,10)
   data.password = updeted
 await data.save()
    res.status(200).json({
status:true,
message:"Password updated successfully",

    })
} catch (error) {
    res.status(500).json({
       status:false,
            message:error.message  
    })
}
}
export default signup

