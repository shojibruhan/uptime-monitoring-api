/*
 * Title: Uptime Monitoring Application
 * Description: A RESTful API to monitor up or down time of user defined links
 * Author: Shojib H. Ruhan
 * Date: 26/09/25
 */

// Dependencies
const http = require("http");

// app object= module scaffolding
const app = {};

// configeration
app.config = {
  port: 3000,
};

// create server
app.createServer = () => {
  const server = http.createServer(app.handleReqRes);
  server.listen(app.config.port, () => {
    console.log(`Listening to port ${app.config.port}`);
  });
};

// handle request/response

app.handleReqRes = (req, res) => {
  res.end("Hello something");
};

// start the server
app.createServer();
