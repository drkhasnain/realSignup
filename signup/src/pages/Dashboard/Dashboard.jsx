import { useNavigate } from "react-router-dom";
import "./Dashboard.css";
import { useContext ,useEffect, useState} from "react";
import AuthContext from "../../context/AuthContext";
import { Link } from "react-router-dom";
import axios from "axios";

function Dashboard() {  
    const {isLogin, setIsLogin,user,setUser} = useContext(AuthContext)
    const navigate = useNavigate()
    const [stats, setStats] = useState({
  totalTodos: 0,
  completedTodos: 0,
  pendingTodos: 0,
  totalUsers: 0
})


    const dashboardHandler = () =>{
        localStorage.removeItem("fullName")
        localStorage.removeItem("email")
        localStorage.removeItem("password")
        setIsLogin(false)
        setUser(null)
        localStorage.removeItem("token");
        navigate("/login")
    }

  useEffect(() => {
  const getStats = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:5000/api/v1/todos/dashboardStats",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
console.log("STATS API RESPONSE:", response.data);
if(response.data.status){
      setStats(response.data.data);
}
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
    }
  };

  if (isLogin) {
    getStats();
  }
}, [isLogin]);
  return (
    <div className="dashboard">
      <aside className="sidebar">

        <nav className="sidebar-nav">
          <Link to="/dashboard" className="nav-link">Dashboard</Link>
        <Link to="/myProfile" className="nav-link">My Profile</Link>
          <Link to="/todos" className="nav-link">Todos</Link>
          <Link to="/settings" className="nav-link">Settings</Link>
        </nav>
        <h1>{isLogin? "Welcome! You are logged in! " : "Please log in!"}</h1>
{/* <button type="button" onClick={checkStat}>{isLogin ? "Log Out" : "Login"}</button> */}
        <button className="logout-btn"  onClick={dashboardHandler}>Logout</button>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <h1>{user?.fullName}</h1>
            {/* <h1>{contextApi}</h1> */}
            <p>Welcome back Hasnain! Here's your overview.</p>
          </div>

          <div className="user-avatar">{user?.fullName?.slice(0,1).toUpperCase()}</div>
        </header>

        <section className="welcome-card">
          <h2>Welcome {user?.fullName} 👋</h2>
          <p>
            Manage your account and explore your dashboard.
          </p>
        </section>

        <section className="dashboard-stats">
  <div className="stat-card">
    <p>Total Todos</p>
    <h2>{stats.totalTodos}</h2>
    <span>Your total tasks</span>
  </div>

  <div className="stat-card">
    <p>Completed Tasks</p>
    <h2>{stats.completedTodos}</h2>
    <span>Tasks completed</span>
  </div>

  <div className="stat-card">
    <p>Pending Tasks</p>
    <h2>{stats.pendingTodos}</h2>
    <span>Tasks remaining</span>
  </div>

  <div className="stat-card">
    <p>Total Users</p>
    <h2>{stats.totalUsers}</h2>
    <span>Registered users</span>
  </div>
</section>

        <section className="activity-card">
          <h2>Recent Activity</h2>
          <p>You successfully logged in to your account.</p>
          <p>Your dashboard UI is ready to customize.</p>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;