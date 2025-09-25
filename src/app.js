const express = require("express");
const cors = require("cors");
const userRoutes = require("./modules/user/user.routes");
const iotDevicesRoutes = require("./modules/iot_Devices/iot_Devices.routes");
const waterSourcesRoutes = require("./modules/waterSources/waterSources.routes");
const rolesRoutes = require('./modules/role/roles.route');

const app = express();

app.use(cors());
app.use(express.json());


app.get("/api/v1/health",(_,res)=>{
    res.status(200).json({message:"Health OK"});
});

app.use("/api/v1/users",userRoutes);
app.use("/api/v1/devices", iotDevicesRoutes);
app.use("/api/v1/water-sources", waterSourcesRoutes);
app.use('/api/v1/roles', rolesRoutes);

module.exports=app;