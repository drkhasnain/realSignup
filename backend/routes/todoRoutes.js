import express from "express"
import createTodo, { getALLTodos, updateTodo ,toggleCompleteTodo, deleteTodo, deleteAllTodos,getDashboardStats} from "../controllers/todoController.js"
import authMiddleware from "../middleware/authMiddleware.js"
const route = express.Router()


route.post("/createTodo", authMiddleware, createTodo )
route.get("/getAllTodos", authMiddleware, getALLTodos)
route.put("/updateTodo/:id", authMiddleware, updateTodo)
route.put("/completeTodo/:id", authMiddleware, toggleCompleteTodo);
route.delete("/deleteTodo/:id", authMiddleware, deleteTodo);
route.delete("/deleteAllTodos", authMiddleware, deleteAllTodos)
route.get("/dashboardStats", authMiddleware, getDashboardStats)


export default route