/*
 * Title: Utilities
 * Description: Important Utilities Function
 * Author: Shojib H. Ruhan
 * Date: 27/09/25
 */

//dependencies
const crypto = require("crypto");
const environments = require("./environment");

// module scaffolding
const utilities = {};

// parse JSON string to OBJECT
utilities.hash = (str) => {
  if (typeof str === "string" && str.length > 0) {
    const hash = crypto
      .createHmac("sha256", environments.secretKey)
      .update(str)
      .digest("hex");
    return hash;
  }
  return false;
};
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
