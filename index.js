/*
 * Title: Initial file
 * Description: Initial file to start the node server and workers
 * Author: Shojib H. Ruhan
 * Date: 26/09/25
 * Update Date: 01/10/25
 */

const server = require("./lib/server");
const workers = require("./lib/worker");

// Dependencies

// app object= module scaffolding
const app = {};

app.init = () => {
  // start the
  server.init();
  // start the workers
  workers.init();
};

app.init();

module.exports = app;
