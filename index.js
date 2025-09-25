/*
 * Title: Uptime Monitoring Application
 * Description: A RESTful API to monitor up or down time of user defined links
 * Author: Shojib H. Ruhan
 * Date: 26/09/25
 */

// Dependencies
const http = require("http");
const { StringDecoder } = require("string_decoder");
const url = require("url");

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
  // request handling
  // get the url and parse it
  const parseUrl = url.parse(req.url, true);
  const path = parseUrl.path;
  const trimmedPath = path.replace(/^\+|\/+$/g, "");
  const method = req.method.toLowerCase();
  const queryStringObject = parseUrl.query;
  const headers = req.headers;

  const decoder = new StringDecoder("utf-8");
  let realData = "";

  req.on("data", (buffer) => {
    realData += decoder.write(buffer);
  });

  req.on("end", () => {
    realData += decoder.end();
    console.log(realData);
    res.end("Hello something");
  });

  //   console.log(headers);
  //   console.log(method, queryStringObject);
  //   console.log(trimmedPath);
  // response handling
};

// start the server
app.createServer();
// /^\+|\/+$/g
