const app = require("./app");
const { port } = require("./config/index");
const connectDB = require("./config/db");

const startServer = async () => {
  await connectDB();
  app.listen(port, () => {
    console.log(`Server Listening on http://localhost:${port}`);
  });
};

module.exports=startServer;