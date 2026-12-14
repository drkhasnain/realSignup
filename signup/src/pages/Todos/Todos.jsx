
  // import { useContext } from "react";
  import "./todos.css";
import TodoCard from "../../Component/Todocard/TodoCard";
import TodoStats from "../../Component/Todocard/TodosStats/TodoStats";
import TodoForm from "../../Component/Todocard/TodoForm/TodoForm";
import useTodos from "../../Contextt/useTodos";
import { useContext } from "react";
import AuthContext from "../../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
  const Todos = () => {
 const {user, setIsLogin, setUser} = useContext(AuthContext)
 console.log("user ....", user)
  const {todos,filtering, setFiltering,deletAllHandler, todosLoading, todosError} = useTodos()
  const navigate = useNavigate()

const logoutHandler = () => {
  localStorage.removeItem("fullName")
  localStorage.removeItem("email")
  localStorage.removeItem("password")
  localStorage.removeItem("token")

  setIsLogin(false)
  setUser(null)

  navigate("/login")
}

const filteredTodos = filtering === "all" ? todos : filtering === "completed" ?  todos.filter((item)=>{return item.isComplete}) : filtering === "pending" ? todos.filter((item)=> {return !item.isComplete}):todos
const groupedTodos = {}
filteredTodos.forEach((item)=> {
  if(!groupedTodos[item.user._id]){
  groupedTodos[item.user._id] = [];
  }
  groupedTodos[item.user._id].push(item)
});
const userTodos = Object.values(groupedTodos).sort((a, b) => {
  if (a[0].user._id === user?._id) return -1
  if (b[0].user._id === user?._id) return 1
  return 0
})
  return (
    <div className="todos-page">
      
      <aside className="todos-sidebar">
        <h2 className="todos-logo">My Dashboard</h2>

        <nav className="todos-nav">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/dashboard"> My Profile</Link>
          <Link to="/todos">Todos</Link>
          <Link to="/settings">Settings</Link>
        </nav>

        <button className="todos-logout-btn" onClick={logoutHandler}>Logout</button>
      </aside>

      <main className="todos-main">
        <header className="todos-header">
          <div>
            <h1>My Todos</h1>
            <p>Manage your tasks and stay productive.</p>
          </div>
          <div className="todos-avatar">H</div>
        </header>

        <section className="todos-welcome-card">
          <h2>Manage Your Tasks 👋</h2>
          <p>
            Create tasks, track your progress, and complete your daily goals.
          </p>
        </section>

       <TodoStats />
        <section className="todos-form-card">
          <h2>Add a New Task</h2>

<TodoForm />
        </section>

        <section className="todos-list-section">
          <div className="todos-list-header">
             <div className="todo-filters">
  <button
    className={filtering === "all" ? "active" : ""}
    onClick={() => setFiltering("all")}
  >
    All
  </button>

  <button
    className={filtering === "completed" ? "active" : ""}
    onClick={() => setFiltering("completed")}
  >
    Completed
  </button>

  <button
    className={filtering === "pending" ? "active" : ""}
    onClick={() => setFiltering("pending")}
  >
    Pending
  </button>
</div>

            <button className="todos-delete-all-btn" onClick={()=>deletAllHandler()}>
              Delete All
            </button>
          </div>

        {todosLoading ?(<h1>Loading...</h1>) : todosError ? (<h3>{todosError}</h3>): ( <div className="todos-empty-state">
           {todos.length > 0 ? (
  filteredTodos.length > 0 ? (
    userTodos.map((userTodoGroup) => (
      <div className="user-todo-group" key={userTodoGroup[0].user._id}>
        <div className="user-group-heading">
  <span className="user-group-avatar">
    {userTodoGroup[0].user.fullName.charAt(0).toUpperCase()}
  </span>

  <h3>{userTodoGroup[0].user.fullName}</h3>

  <span className="user-todo-count">
    {userTodoGroup.length} Todos
  </span>
</div>
        {/* <div>{userTodoGroup[0].user.fullName}</div> */}
        <div className="user-todos-grid">
  {userTodoGroup.map((item) => (
    <TodoCard
      key={item._id}
      item={item}
      isOwner={item.user._id === user?._id}
    />
  ))}
</div>
        {/*  */}
      </div>
    ))
  ) : (
    <div>
      <h3>No Matching Todos Found</h3>
    </div>
  )
) : (
  <div>
    <h3>No Todos Yet</h3>
    <p>Add your first Todo!</p>
  </div>
)}     
            
          </div>)}
        </section>
      </main>
    </div>
  );
};

export default Todos;
