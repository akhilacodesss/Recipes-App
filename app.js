const express = require("express");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const recipeRoutes = require("./routes/recipeRoutes");

dotenv.config();

const app = express();

app.use(express.json());

app.get("/" , (req,res) => {
    res.send("API is running")
})
connectDB();

// routes
app.use("/", recipeRoutes);

app.listen(process.env.PORT, ()=>{
    console.log("server running");
});