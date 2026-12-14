
import { useContext } from "react"
import { Navigate } from "react-router-dom"
import AuthContext from "../context/AuthContext"



const ProtectedRoute = ({children}) => {
    const {isLogin, authLoading} = useContext(AuthContext)
    if(authLoading){
        return <p>Loading....</p>
    }
    if(!isLogin){
        return <Navigate to="/login" replace/>
    }

    return children
}

export default ProtectedRoute