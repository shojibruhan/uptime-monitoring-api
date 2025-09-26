/*
 * Title: Uptime Monitoring Application
 * Description: A RESTful API to monitor up or down time of user defined links
 * Author: Shojib H. Ruhan
 * Date: 26/09/25
 */

// Dependencies
const http = require("http");
const { handleReqRes } = require("./helpers/handleReqRes");
const environment = require("./helpers/environment");
const data = require("./lib/data");

// app object= module scaffolding
const app = {};

// testing file system

// 1. testing CREATE operation
// data.create(
//   "test",
//   "newFile",
//   {
//     name: "Bangladesh",
//     language: "Bangla",
//   },
//   function (err) {
//     console.log(`Error: ${err}`);
//   }
// );

// 2. testing READ operation
// data.read("test", "newFile", function (err, data) {
//   console.log(err, data);
// });

// 3. testing UPDATE operation
// data.updata(
//   "test",
//   "newFile",
//   { name: "UPDATE", process: "CRUD" },
//   function (err) {
//     console.log(err);
//   }
// );
// 4. testing DELETE operation

// data.delete("test", "newFile", function (err) {
//   console.log(err);
// });

// configeration

// create server
app.createServer = () => {
  const server = http.createServer(app.handleReqRes);
  server.listen(environment.port, () => {
    console.log(`Listening to port ${environment.port}`);
  });
};

// handle request/response

app.handleReqRes = handleReqRes;
// start the server
app.createServer();
