import mongoose from "mongoose";


const userSchema = mongoose.Schema({
   fullName:{
type:String,
 required:true,
 trim:true,
   },
    email:{
       type: String,
       required:true,
       trim:true,
       lowercase:true,
       unique:true

    },
    password:
    {
        type:String,
        required:true,
    

    },
    isVerified : {
        type:Boolean,
        default:false
    },
    otpHash:{
        type:String,
        default:null,
    },
    otpExpiresAt:{
        type:Date,
        default:null
    },
    otpResendAvailableAt: {
    type: Date,
    default: null
}


},
{timestamps:true}
)

  const UserModel = mongoose.model( "user", userSchema)
  export default UserModel