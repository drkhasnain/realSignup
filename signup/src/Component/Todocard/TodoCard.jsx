import "./TodoCard.css";
import useTodos from "../../Contextt/useTodos";

const TodoCard = ({ item, isOwner }) => {
   const { editHandler, deleteHandler, completedHandeler}= useTodos()
  return (
    <div className={`todo-card ${item.isComplete ? "is-completed" : ""}`}>
      <h3>{item.todoTitle}</h3>

      <p>{item.todoDesc}</p>
{isOwner && (
      <div className="todo-actions">
        <button className="edit-btn" onClick={() => editHandler(item._id)}>
          Edit
        </button>

        <button className="delete-btn" onClick={() => deleteHandler(item._id)}>
          Delete
        </button>

        <button
          className="complete-btn"
          onClick={() => completedHandeler(item._id)}
        >
          {item.isComplete ? "Completed" : "Pending"}
        </button>
      </div>
      )}
    </div>
  );
};

export default TodoCard;