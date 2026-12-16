import mongoose from "mongoose"
let connectionPromise = null
const db = async () => {
  try {
    if (!connectionPromise) {
      connectionPromise = mongoose.connect(process.env.MONGO_URI)
        .then(() => console.log("Database connected"))
        .catch((error) => {
          connectionPromise = null
          throw error
        })
    }

    await connectionPromise

  } catch (error) {
    console.log(error.message, "db not connected")
    throw error
  }
}

export default db