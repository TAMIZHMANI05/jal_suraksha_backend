const app = require("./app");
const {port} = require("./config/index");

app.listen(port,()=>{
    console.log(`Server Listening on http://localhost:${port}`);
});