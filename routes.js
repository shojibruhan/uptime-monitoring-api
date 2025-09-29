/*
 * Title: Routes
 * Description: Application routes
 * Author: Shojib H. Ruhan
 * Date: 26/09/25
 */

const { checkHandler } = require("./handlers/routeHandlers/checkHandler");
const { sampleHanlder } = require("./handlers/routeHandlers/sampleHandlers");
const { tokenHandler } = require("./handlers/routeHandlers/tokenHandler");
const { userHandler } = require("./handlers/routeHandlers/userHandler");

const routes = {
  sample: sampleHanlder,
  user: userHandler,
  token: tokenHandler,
  check: checkHandler,
};

module.exports = routes;
