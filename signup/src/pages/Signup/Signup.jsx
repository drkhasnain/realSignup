
import { useState } from "react";
import "./Signup.css";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import axios from "axios"

function Signup() {
    const navigate = useNavigate()
    const [fullName, setFullName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
   const [confirmPassword, setConfirmPassword] = useState("")
   const [message, setMessage] = useState("")
   const [errors, setErrors] = useState({})

   const clearInput = () =>{
    setFullName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("")
   }
const signupHandler = async (e) =>{
  e.preventDefault()
  try {
    setMessage("")
    const passwordPattern =
    /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).{6,}$/;

    const signupData = {
      fullName,
      email,
      password
    }
if(!fullName.trim()){
    return setErrors({fullName:"fill the name"})
}
    if(!email.trim() || !password || !confirmPassword){
        return alert("please fill the fields")
    }
if(!passwordPattern.test(password)){
    return alert("Password must contain uppercase, lowercase, number, special character and at least 6 characters")
}
 
    if(password !== confirmPassword){
        return alert("password not matched")
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email.trim())){
        return alert("wrong pattern")

    }

    const response = await axios.post("http://localhost:5000/api/v1/auth/signup",signupData)
    console.log(response.data)
  if(response.data.status){
clearInput()
setMessage("Signup Successfully!")
navigate("/verify-otp",
  {state : {email: response.data?.email}})
  }else {
  setMessage(response.data.message || "Signup failed");
}


  } catch (error) {
    console.log(error)
    setMessage(error.response?.data?.message || "somthing went wrong")
  }
   
}
  return (
    <div className="signup-container">
      <div className="signup-card">
        <h1>Create Account</h1>
        <p className="signup-subtitle">
          Sign up to get started
        </p>

        <form onSubmit={signupHandler}>
          <div className="form-group">
            <label htmlFor="fullname">Full Name</label>
            <input
              type="text"
              id="fullname"
              placeholder="Enter your full name"
              value={fullName}
              onChange={(e)=> { setFullName(e.target.value);setErrors({})}}
              
            />
            {errors.fullName && <p>{errors.fullName}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e)=> {setEmail(e.target.value)}}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e)=> setPassword(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">
              Confirm Password
            </label>
            <input
              type="password"
              id="confirmPassword"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e)=> setConfirmPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="signup-btn">
            Create Account
          </button>
        </form>
        {message && <p> {message}</p>}
        <p className="login-text">
            Already have an account?
            <Link to="/login">Login</Link>
           
        </p>
      </div>
    </div>
  );
}

export default Signup;
