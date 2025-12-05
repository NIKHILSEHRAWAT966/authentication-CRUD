require("dotenv").config()
const cors = require("cors")
const express = require("express")
const userRouter = require("./routes/userRoutes");
const connectDb = require("./config/db");
const { logging } = require("./middlewares/application/loggingMiddleware");
const morgan = require("morgan");
const productrouter = require("./routes/productRouter");
console.clear()
const app = express();
app.use(morgan("dev"))
app.use(cors({
    origin:["http://localhost:5000","http://localhost:5173"]
}))
app.use(express.json())
app.use(logging)
app.use("/api/v1/users", userRouter) //http://localhost:5000//api/v1/users
app.use("/api/v1/products", productrouter)
app.get("/", (req,res)=>res.send("running server"))

const PORT = process.env.PORT
connectDb().then(()=>{
app.listen(PORT, ()=>{
    console.log("connected server 5000"); 
})})