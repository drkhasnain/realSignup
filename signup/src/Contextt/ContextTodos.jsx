import axios from "axios"
import { createContext } from "react"
import { useState, useEffect } from "react"

const TodosContext = createContext()
 
const TodosProvider = ({children}) =>{
    const [todoTitle, setTodoTitle] = useState("")
  const [todoDesc, setTodoDesc] = useState("")
  const [todos, setTodos] = useState([])
  const [filtering, setFiltering] = useState("all")
  const [todosLoading, setTodosLoading] = useState(true)
  const [todosError, setTodosError] = useState("")

  const getAllTodos = async () =>{
    setTodosError("")
    try {
      const response = await axios.get("http://localhost:5000/api/v1/todos/getAllTodos",{ headers:{Authorization : `Bearer ${localStorage.getItem("token")}`}})
      if(response.data.status){
        setTodos(response.data.data)
      }
    } catch (error) {
      setTodosError(error.response?.data?.message || error.message)
      console.log(error.response?.data?.message || error.message)
      console.log("TODOS API ERROR:", error.message)
    }finally{
      setTodosLoading(false)
    }

  }
    useEffect(()=>{
      getAllTodos()

},[])

const todosHandler = async() =>{      
if(!todoTitle.trim() || !todoDesc.trim()){
return alert("please enter todo and Desc")}
        try {
          const response = await axios.post("http://localhost:5000/api/v1/todos/createTodo" , {todoTitle,todoDesc}, {headers:{"Content-Type" : "application/json", Authorization: `Bearer ${localStorage.getItem("token")}`}})
          if(response.data.status){
            console.log("todoCreated")
setTodos([...todos, response.data.data])
setTodoTitle("")
setTodoDesc("")
          }
        } catch (error) {
          console.log(error.response?.data?.message  || error.message)
        }
 

      }
    const deleteHandler = async(id) =>{
    try {
      const response = await axios.delete(`http://localhost:5000/api/v1/todos/deleteTodo/${id}`,{headers:{Authorization : `Bearer ${localStorage.getItem("token")}`}})
      if(response.data.status){
        setTodos((prevTodo)=>{
          return prevTodo.filter((item) =>item._id !== id)
        })
      }
    } catch (error) {
      console.log(error.response?.data?.message || error.message)
    }
  }
  const editHandler = async(id) => {
    const findTodo = todos.find((item)=>{ return item._id === id })
    const todoTitle = prompt("Title",findTodo.todoTitle)
    const todoDesc = prompt("Des", findTodo.todoDesc)
    
       if(todoTitle === null || todoDesc === null){
      return
    }
    if(todoTitle.trim() === "" || todoDesc.trim() === ""){
      return alert("please fill the fields")
    }
try {
    const response = await axios.put(`http://localhost:5000/api/v1/todos/updateTodo/${id}`,{todoTitle, todoDesc}, {headers:{"Content-Type" : "application/json", Authorization:`Bearer ${localStorage.getItem("token")}`}
  })
   if(response.data.status){
   setTodos((prevTodo)=>{
   return prevTodo.map((item)=> item._id === id ? response.data.data : item)
     })

   }
    
    } catch (error) {
      console.log("Server Error:", error.response?.data);
      console.log(error.response?.data?.message || error.message)
    }
   
   
}
const completedHandeler =  async(id) => {
  try {

    const response = await axios.put(`http://localhost:5000/api/v1/todos/completeTodo/${id}`,{}, {headers:{Authorization: `Bearer ${localStorage.getItem("token")}`}})
    console.log("btn was click", id)
    if(response.data.status){
      setTodos((prevTodo)=>{
        return prevTodo.map((item)=> item._id === id? response.data.data : item)
      })
    }

  } catch (error) {
    console.log(error.response?.data?.message || error.message)
  }
  
}
const deletAllHandler = async () =>{
  const result = confirm("Are you sure to Delete All Todos")
  if(!result) return
  try {
    const response = await axios.delete("http://localhost:5000/api/v1/todos/deleteAllTodos", {headers:{ Authorization : `Bearer ${localStorage.getItem("token")}`}})
    if(response.data.status){
      await getAllTodos()
      alert(`${response.data.deletedCount} todos are deleted successfully`)
    }
  } catch (error) {
    console.log(error.response?.data?.message || error.message)
  }

}
  return  <TodosContext.Provider value={{todoTitle, setTodoTitle,todoDesc, setTodoDesc,todos, setTodos,filtering, setFiltering,todosHandler,deleteHandler,editHandler,completedHandeler,deletAllHandler,todosLoading, todosError, setTodosError}}>
 {children}
    </TodosContext.Provider>
}


export default TodosContext
export {TodosProvider, }