import mongoose from "mongoose"

const db = async() => {
    try {
       await mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("Database connected"))
    .catch((error) => console.log(error))
    } catch (error) {
        console.log(error.message,"db no connected")
        throw error
    }
 
}

export default db