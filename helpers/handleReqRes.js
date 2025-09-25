/*
 * Title: Handle Request Response
 * Description: Handle Request and Response
 * Author: Shojib H. Ruhan
 * Date: 26/09/25
 */

// Dependencies
const { StringDecoder } = require("string_decoder");
const url = require("url");

// module scaffolding
const handler = {};

handler.handleReqRes = (req, res) => {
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
    // response handling
    res.end("Hello something");
  });

  //   console.log(headers);
  //   console.log(method, queryStringObject);
  //   console.log(trimmedPath);
};

module.exports = handler;
