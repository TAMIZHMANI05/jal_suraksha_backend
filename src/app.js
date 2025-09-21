const express = require("express");
const cors = require("cors");
const userRoutes = require("./modules/user/user.routes");

const app = express();

app.use(cors());
app.use(express.json());


app.get("/api/v1/health",(_,res)=>{
    res.status(200).json({message:"Health OK"});
});

app.use("/api/v1/users",userRoutes);

module.exports=app;