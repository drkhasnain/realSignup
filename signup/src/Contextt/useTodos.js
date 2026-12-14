import { useContext } from "react"
import TodosContext from "./ContextTodos"
const useTodos = () =>{
return useContext(TodosContext)
}

export default useTodos