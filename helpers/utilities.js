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

// create random string
utilities.createRandomString = (strLength) => {
  let length = strLength;
  length = typeof strLength === "number" && strLength > 0 ? strLength : false;

  if (length) {
    let possibleCharecters = "abcdefghijklmnopqrstuvwxyz0123456789";
    let output = "";
    for (let i = 0; i <= length; i++) {
      let randomCharecter = possibleCharecters.charAt(
        Math.floor(Math.random() * possibleCharecters.length)
      );
      output += randomCharecter;
    }
    return output;
  } else {
    return false;
  }
};

module.exports = utilities;
