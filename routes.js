/*
 * Title: Routes
 * Description: Application routes
 * Author: Shojib H. Ruhan
 * Date: 26/09/25
 */

const { sampleHanlder } = require("./handlers/routeHandlers/sampleHandlers");
const { tokenHandler } = require("./handlers/routeHandlers/tokenHandler");
const { userHandler } = require("./handlers/routeHandlers/userHandler");

const routes = {
  sample: sampleHanlder,
  user: userHandler,
  token: tokenHandler,
};

module.exports = routes;
