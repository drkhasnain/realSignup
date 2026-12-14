import './App.css'
import Signup from './pages/Signup/Signup'
import Login from "./pages/Login/Login"
import {Routes, Route} from 'react-router-dom'
import Dashboard from './pages/Dashboard/Dashboard'
import ProtectedRoute from './Components/ProtectedRoute'
import PublicRoute from './Components/PublicRoute'
import Todos from './pages/Todos/Todos'
import VerifyOtp from "./pages/VerifyOtp/VerifyOtp"
import { TodosProvider } from './Contextt/ContextTodos'
import { AuthProvider } from './context/AuthContext'
import MyProfile from './pages/MyProfile/MyProfile'
import Settings from './pages/Settings/Settings'

function App () {
  
  return (
    <>
    <AuthProvider>
    <TodosProvider>
    <Routes>
      <Route path="/" element={<PublicRoute><Signup /></PublicRoute>}/>
      <Route path="/signup" element={<PublicRoute><Signup /></PublicRoute>}/>
      <Route path="/login" element={
        <PublicRoute>
          <Login /> 
        </PublicRoute>
      }/>
      <Route path='/myProfile' element={<ProtectedRoute><MyProfile /></ProtectedRoute>}/>
      <Route path='/todos' element={<ProtectedRoute><Todos /></ProtectedRoute>}/>
      <Route path='/dashboard' element={
       <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute >} />
        <Route path='/verify-otp' element={<VerifyOtp />} />
        <Route path='/settings' element={<ProtectedRoute><Settings /></ProtectedRoute>}/>
    </Routes>
    </TodosProvider>
    </AuthProvider>
    </>
  )
}

export default App




