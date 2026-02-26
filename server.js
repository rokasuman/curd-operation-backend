import express from "express";
import databaseConnection from "./database.js";
import bookRoutes from "./Routes/bookRoutes.js"
import cors from "cors"

//Connection for the db
const PORT = 8000;

// calling the express
const app = express()

//connectioin the database 
databaseConnection()

// middleware for taking the data in json formate
app.use(express.json());
app.use(cors())

// routes  //http://localhost:8000/book/
app.get("/",(req,res)=>{
    res.send("Hello world!")
})
app.use("/book",bookRoutes)

app.listen(PORT,()=>{
    console.log(`Server is running on the Port${PORT}`)
})



