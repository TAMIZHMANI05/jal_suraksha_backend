const express = require("express");

const app = express();

app.get("/api/v1/health",(_,res)=>{
    res.status(200).json({message:"Health OK"});
});

module.exports=app;