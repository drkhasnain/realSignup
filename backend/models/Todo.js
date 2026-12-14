import mongoose from "mongoose";


const todos = mongoose.Schema({

    todoTitle:{type:String, required:true},
    todoDesc:{type:String, required:true},
    isComplete:{type:Boolean, default:false},
    user:{type:mongoose.Schema.Types.ObjectId, ref:"user", required:true}

})
  
const TodosModel = mongoose.model( "todosModel", todos,)
export default TodosModel