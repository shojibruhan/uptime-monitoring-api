/*
 * Title: Utilities
 * Description: Important Utilities Function
 * Author: Shojib H. Ruhan
 * Date: 27/09/25
 */

//dependencies
const crypto = require("crypto");

// module scaffolding
const utilities = {};

// parse JSON string to OBJECT
utilities.parseJSON = (jsonString) => {
  let output;
  try {
    output = JSON.parse(jsonString);
  } catch {
    output = {};
  }

  return output;
};

module.exports = utilities;
