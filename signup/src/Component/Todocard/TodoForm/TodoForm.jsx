import "./TodoForm.css";
import useTodos from "../../../Contextt/useTodos";
const TodoForm = () => {
    const {todoTitle,setTodoTitle,setTodoDesc,todoDesc,todosHandler} = useTodos()
  return (
    <div className="todo-form">
      <input type="text" placeholder="Enter Todo Title" value={todoTitle} onChange={(e)=> setTodoTitle(e.target.value)}/>

      <textarea placeholder="Enter Todo Description" value={todoDesc} onChange={(e)=> setTodoDesc(e.target.value)}/>

      <button type="button" onClick={todosHandler}>Add Todo</button>
    </div>
  );
};

export default TodoForm;