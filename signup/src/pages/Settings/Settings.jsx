import "./Settings.css";
import AuthContext from "../../context/AuthContext";
import { useContext, useState } from "react";
import axios from "axios";

const Settings = () => {
    const [showPasswordForm, setShowPasswordForm] = useState(false)
    const {user} = useContext(AuthContext)
    const [password, setPassword] = useState({
        currentPassword : "",
        newPassword : "",
        confirmPassword : ""

    })

    const passwordChangeHandle = (name, value) =>{
setPassword((prev)=>({
    ...prev,
    [name]:value
}))
    }
    const  handlePasswordSubmit =  async () => {
if(!password.currentPassword || !password.newPassword || !password.confirmPassword){
    return alert("Enter your password")
}
if(password.newPassword !== password.confirmPassword){
    return alert("confirm pass not matched")
}
if(password.newPassword.length < 8){
return alert("password should be greater then 8 character")
}
try {
    const passData = {
        currentPassword : password.currentPassword,
        newPassword : password.newPassword,
        confirmPassword : password.confirmPassword
    }
    const response  = await axios.put("http://localhost:5000/api/v1/auth/changePassword", passData, {headers : { Authorization : `Bearer ${localStorage.getItem("token")}` } })
if(response.data.status){
alert("password changed successfully..!")
setPassword({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });

}
    
} catch (error) {
    alert(error.response?.data?.message || error.message);
}

};
  return (
    <div className="settings-page">
      <h1>Settings</h1>
      <div className="settings-card">
  <h2>Account Information</h2>

  <div>
    <label>Full Name</label>
    <p>{user?.fullName}</p>
  </div>

  <div>
    <label>Email Address</label>
    <p>{user?.email}</p>
  </div>
  <button
  type="button"
  onClick={() => setShowPasswordForm(!showPasswordForm)}
>
  {showPasswordForm ? "cancel" : "change password"}
</button>
</div>
{showPasswordForm && (
  <div className="settings-card">
    <h2>Change Password</h2>

    <div className="password-field">
      <label>Current Password</label>
      <input type="password" placeholder="Enter current password" value={password.currentPassword} onChange={(e) => passwordChangeHandle("currentPassword" , e.target.value)}/>
    </div>

    <div className="password-field">
      <label>New Password</label>
      <input type="password" placeholder="Enter new password" value={password.newPassword} onChange={(e) => passwordChangeHandle("newPassword" , e.target.value)}/>
    </div>

    <div className="password-field">
      <label>Confirm New Password</label>
      <input type="password" placeholder="Confirm new password" value={password.confirmPassword} onChange={(e) => passwordChangeHandle("confirmPassword" , e.target.value)}/>
    </div>

    <button type="button" onClick={handlePasswordSubmit}>Update Password</button>
  </div>
)}
    </div>
  );
};

export default Settings;