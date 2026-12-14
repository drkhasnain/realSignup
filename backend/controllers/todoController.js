import TodosModel from "../models/Todo.js"
import UserModel from "../models/User.js"


const createTodo = async (req, res) =>{
    try {
        const userId = req.userId
        const { todoTitle, todoDesc} = req.body
        if(!todoTitle?.trim() || !todoDesc?.trim()){
           return res.status(400).json(
            {status:false,
            message:"Please fill the fields"
        })}
    const newData  = await TodosModel.create({user:userId, todoTitle:todoTitle.trim(), todoDesc:todoDesc.trim() })
    console.log("new data", newData)
    await newData.populate("user", "fullName")
res.status(201).json({
    status:true,
    data:newData
})
    } catch (error) {
        res.status(500).json({
status:false,
message:error.message
        })
    }
    

}
export const getALLTodos = async (req, res) =>{
try {
    const data = await TodosModel.find().populate("user", "fullName")

    if(data.length === 0){
      return res.status(500).json({
            status:false,
            message:"No todos found"
        })
    }

    res.status(200).json({
status:true,
message:"get All Todos",
data
    })
} catch (error) {
    res.status(500).json({
    status:false,
    message:error.message || "there is no data"
    })
}
}
export const updateTodo = async (req, res) =>{
    const userId = req.userId
    const {id} = req.params
    const {todoTitle, todoDesc} = req.body
try {
const data = await TodosModel.findOne({_id : id , user:userId})
if(!data){
    return res.status(404).json({
   status:false,
   message:"todo not found or not authorized"
    })
}
data.todoTitle = todoTitle.trim()
data.todoDesc = todoDesc.trim()
await data.save()
await data.populate("user", "fullName")
    res.status(200).json({
    status:true,
    message:"Todos update successfully",
    data
    })
} catch (error) {
    res.status(500).json({
status:false,
message:error.message|| "somthing went wrong"
    })
}
}
export const toggleCompleteTodo = async (req, res) => {
    try {
        const userId = req.userId
        const {id} = req.params


        const data = await TodosModel.findOne({_id: id, user:userId})
        if(!data){
            return res.status(404).json({
        status: false,
        message: "Todo not found or not authorized"
            })
        }
      data.isComplete = !data.isComplete
    await data.save()

    await data.populate("user", "fullName")
    return res.status(200).json({
      status: true,
      message: "Todo status updated",
      data
    });

    } catch (error) {
      return res.status(500).json({
      status: false,
      message: error.message
    });

    }
}

export const deleteTodo = async (req, res) => {
    const userId = req.userId
    const {id} = req.params
    try {
        const data = await TodosModel.findOne({user: userId, _id:id})
        if(!data){
            return res.status(403).json({
            status:false,
            message:"You are not authorized to delete this todo"
            })
        }

        await TodosModel.findByIdAndDelete(id)
      return res.status(200).json({
        status:true,
        message:"todo deleted successfully"
        })


    } catch (error) {
         return res.status(500).json({
    status: false,
    message: error.message
  });
    }

}
export const deleteAllTodos = async (req, res) =>{
    try {
        const userId = req.userId
        const result =await TodosModel.deleteMany({user : userId})

 return res.status(200).json({
            status: true,
            message: "Your todos deleted successfully",
            deletedCount: result.deletedCount
 })


        
    } catch (error) {
         return res.status(500).json({
            status: false,
            message: error.message
        })
    }
}

export const getDashboardStats = async (req, res) => {
    try {
        const userId = req.userId

        const [totalTodos, completedTodos, pendingTodos, totalUsers] =
            await Promise.all([
            TodosModel.countDocuments({ user: userId }),
            TodosModel.countDocuments({ user: userId, isComplete: true }),
            TodosModel.countDocuments({ user: userId, isComplete: false }),
            UserModel.countDocuments()
            ])

        return res.status(200).json({
            status: true,
            data: {
                totalTodos,
                completedTodos,
                pendingTodos,
                totalUsers
            }
        })

    } catch (error) {
        return res.status(500).json({
            status: false,
            message: error.message
        })
    }
}
export default createTodo