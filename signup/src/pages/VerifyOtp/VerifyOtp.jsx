import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import "./VerifyOtp.css";

const VerifyOtp = () => {
    const navigate = useNavigate()
    const [otp , setOtp] = useState("")
    const [message, setMessage] = useState("")
    const [loading, setLoading] = useState(false)
    const [resendTimer, setResendTimer] = useState(0)
    const location = useLocation()
    const email = location.state?.email

    const getOtpStatus = async () =>{
try {
    const response = await axios.post("http://localhost:5000/api/v1/auth/getOtpStatus", {email})
    if(response.data.status){
setResendTimer(response.data.remainingSeconds)    }
} catch (error) {
    setMessage(error.message)
}
    }
    useEffect(()=> {
        getOtpStatus() }, [])
    useEffect(()=>{
        if(resendTimer === 0){
            return
        }
const interval = setInterval(()=>{
    setResendTimer((prev) =>  prev - 1)
},1000)
        

return () => clearInterval(interval)
    },[resendTimer])
    const verifyHandler = async (e) =>{
    e.preventDefault() 
    if (!otp?.trim()) {
    setMessage("Please enter your OTP")
    return
}
try {
setLoading(true)
const response = await axios.post("http://localhost:5000/api/v1/auth/verifyOtp",{otp,email})
 console.log(response.data)
if(response.data.status){
    setMessage("your Otp has corccted")
    navigate("/login")
    
}else{
    console.log("api not working")
}
} catch (error) {
    setMessage(error.response?.data?.message || error.message)
}finally{
    setLoading(false)
}
   } 

   const resendHandler = async () =>{
    console.log("resendOtp route hit")
    try {
         if(!email){
        return console.log("no user found")
    }
    const response = await axios.post("http://localhost:5000/api/v1/auth/resendOtp",{email})

if(response.data.status){    
    setMessage(response.data.message)
    setResendTimer(60)
}else{
    setMessage(response.data?.message)
}
    } catch (error) {
        setMessage(error.response?.data?.message|| error.message)
    }

   }
 return (
  <div className="verify-container">
    <div className="verify-card">
      <h1>Verify Your Email</h1>

      <p>OTP sent to: {email}</p>

      <form onSubmit={verifyHandler}>
        <input
          type="text"
          placeholder="Enter 6 digit OTP"
          value={otp}
          maxLength={6}
          onChange={(e) => setOtp(e.target.value)}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Verifying..." : "Verify OTP"}
        </button>
        <button type='button' disabled={resendTimer > 0} onClick={()=> resendHandler()}>{resendTimer > 0 ? `resnd Otp (${resendTimer}s)`: "resnd Otp"}</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  </div>
);
}

export default VerifyOtp