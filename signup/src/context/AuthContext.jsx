import { createContext, useState, useEffect } from "react";
import axios from "axios";

const AuthContext = createContext()





const AuthProvider = ({children}) =>{
    const isUserExsist = localStorage.getItem("token")
const [isLogin, setIsLogin] = useState(()=>{
    if(isUserExsist){
        return true
    }else{
        return false
    }
})
const [user, setUser] = useState(null);
const [authLoading, setAuthLoading] = useState(true)
useEffect(() => {
  const getProfile = async () => {
  try {
    const token = localStorage.getItem("token");

    const response = await axios.get(
      "http://localhost:5000/api/v1/auth/getProfile",
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    setUser(response.data.data);

  } catch (error) {
    console.log(error.response?.data?.message || error.message);

    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      setIsLogin(false);
      setUser(null);
    }

  } finally {
    setAuthLoading(false);
  }
};

  if (isLogin) {
    getProfile();
  }else{
    setAuthLoading(false)
  }
}, [isLogin]);
return(
    
       <AuthContext.Provider value={{isLogin, setIsLogin, user, setUser, authLoading}}>
        {children}
       </AuthContext.Provider>
    
)
}

export default AuthContext
export  {AuthProvider}



