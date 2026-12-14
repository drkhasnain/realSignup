import "./TodoStats.css";
import useTodos from "../../../Contextt/useTodos";
const TodoStats = () => {
    const {todos} = useTodos()
  return (
    <div className="todo-stats">
      <div className="stat-card">
        <h3>Total Todos</h3>
        <h2>{todos.length}</h2>
      </div>

      <div className="stat-card">
        <h3>Completed</h3>
        <h2>{todos.filter((item)=> item.isComplete).length}</h2>
      </div>

      <div className="stat-card">
        <h3>Pending</h3>
        <h2>{todos.filter((item)=> !item.isComplete).length}</h2>
      </div>
    </div>
  );
};

export default TodoStats;