/*
 * Title: Not Found Handlers
 * Description: Not Found Handlers
 * Author: Shojib H. Ruhan
 * Date: 26/09/25
 */

// module scaffolding
const handle = {};

handle.notFoundHandler = (requestProperities, callback) => {
  console.log("Not Found");
  callback(404, {
    message: "Your requested URL was not found",
  });
};

module.exports = handle;
