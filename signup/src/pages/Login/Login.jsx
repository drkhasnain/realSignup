
import { Link } from "react-router-dom";
import "./Login.css";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthContext from "../../context/AuthContext";
import axios from "axios";


function Login() {
  const { setIsLogin} = useContext(AuthContext)

const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  
  const loginHandler = async(e) =>{
 e.preventDefault()
 try {
  if(!email.trim() || !password.trim()){
  return alert("fill the fields")
 }

const response = await axios.post("http://localhost:5000/api/v1/auth/login", {
  email,
  password
})
console.log(response.data)
if(response.data.status){
  localStorage.setItem("token", response.data.token)
  alert("login")
  setIsLogin(true)
  navigate("/dashboard")
}else{
  alert(response.data.message)
}
 } catch (error) {
  alert(error?.response.data.message || "somthing went wrong")
 }
 
 
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Welcome Back!</h1>
        <p className="login-subtitle">
          Login to your account
        </p>

        <form onSubmit={loginHandler}>
          <div className="login-form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e)=> setEmail(e.target.value)}
            />
          </div>

          <div className="login-form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e)=> setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>

        <p className="login-footer">
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
