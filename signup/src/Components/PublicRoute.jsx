import { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import AuthContext from '../context/AuthContext'

const PublicRoute = ({children}) => {
const {isLogin} = useContext(AuthContext)
    if(isLogin){
    return <Navigate to="/dashboard" replace/>
}

  return (
    children
)
}

export default PublicRoute