import express from 'express'
import cors from 'cors'
import morgan from "morgan"
import router from './routes/employees.js'
import mongoose from "mongoose"
const app = express();

async function connectToMongoDB(){
    try {
        mongoose.set("bufferCommands",false);
        mongoose.set("strictQuery",true);
        const mongoDB = "mongodb://127.0.0.1/Employees"
        await mongoose.connect(mongoDB, {
            dbName:"Employees",
        })
        console.log("Connected to MongoDB")
    } catch (error) {
        console.log(error)
        process.exit(1);
    }
}
connectToMongoDB()
app.use(express.json())
app.use(morgan("dev"));
app.use(cors())

app.use("/",router)

app.listen(1234,()=>{
    console.log("Working fine")
})
