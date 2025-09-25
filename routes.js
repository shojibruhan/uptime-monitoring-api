/*
 * Title: Routes
 * Description: Application routes
 * Author: Shojib H. Ruhan
 * Date: 26/09/25
 */

const { sampleHanlder } = require("./handlers/routeHandlers/sampleHandlers");

const routes = {
  sample: sampleHanlder,
};

module.exports = routes;
