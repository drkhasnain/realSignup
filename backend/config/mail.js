import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    service:"gmail",
    auth:{
        user: process.env.my_Email,
        pass: process.env.my_Pass
    }
})

transporter.verify((error, success)=>{
if(error){
    console.log("Email connection failed:", error.message)
}else{
console.log("Email server is ready");
}
})

export default transporter