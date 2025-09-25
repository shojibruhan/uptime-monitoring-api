/*
 * Title: Sample Handlers
 * Description: Sample Handlers
 * Author: Shojib H. Ruhan
 * Date: 26/09/25
 */

// module scaffolding
const handle = {};

handle.sampleHanlder = (requestProperities, callback) => {
  console.log(requestProperities);
  callback(200, {
    message: "This is a sample url",
  });
};

module.exports = handle;
