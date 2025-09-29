/*
 * Title: Token Handlers
 * Description: Token Handlers
 * Author: Shojib H. Ruhan
 * Date: 28/09/25
 */

// dependencies
const {
  hash,
  parseJSON,
  createRandomString,
} = require("../../helpers/utilities");
const data = require("./../../lib/data");

// module scaffolding
const handler = {};

handler.tokenHandler = (requestProperities, callback) => {
  const acceptedMethods = ["get", "post", "put", "delete"];
  if (acceptedMethods.indexOf(requestProperities.method) > -1) {
    handler._token[requestProperities.method](requestProperities, callback);
  } else {
    callback(405);
  }
};

handler._token = {};

handler._token.get = (requestProperities, callback) => {
  // check id  is valid or not
  const id =
    typeof requestProperities.queryStringObject.id === "string" &&
    requestProperities.queryStringObject.id.trim().length === 20
      ? requestProperities.queryStringObject.id
      : false;
  if (id) {
    // lookup the Token
    data.read("tokens", id, (err, tokenData) => {
      const token = { ...parseJSON(tokenData) };
      if (!err && token) {
        callback(200, token);
      } else {
        callback(404, {
          error: `Requested Token was not found! ${err}`,
        });
      }
    });
  } else {
    callback(404, {
      error: `Requested Token was not found! ${id}`,
    });
  }
};
handler._token.post = (requestProperities, callback) => {
  const phone =
    typeof requestProperities.body.phone === "string" &&
    requestProperities.body.phone.trim().length === 11
      ? requestProperities.body.phone
      : false;

  const password =
    typeof requestProperities.body.password === "string" &&
    requestProperities.body.password.trim().length > 0
      ? requestProperities.body.password
      : false;

  if (phone && password) {
    data.read("users", phone, (err1, userData) => {
      let hashedPassword = hash(password);
      if (hashedPassword === parseJSON(userData).password) {
        let tokenId = createRandomString(20);
        let expires = Date.now() + 60 * 60 * 1000;
        let tokenObject = {
          phone: phone,
          id: tokenId,
          expires: expires,
        };

        // store the token
        data.create("tokens", tokenId, tokenObject, (err) => {
          if (!err) {
            callback(200, tokenObject);
          } else {
            callback(500, {
              error: `There is a problem in Server site! ${err}`,
            });
          }
        });
      } else {
        callback(400, {
          error: "Password is not valid!",
        });
      }
    });
  } else {
    callback(400, {
      error: "There is a problem in your request!",
    });
  }
};
handler._token.put = (requestProperities, callback) => {
  const id =
    typeof requestProperities.body.id === "string" &&
    requestProperities.body.id.trim().length === 20
      ? requestProperities.body.id
      : false;

  const extend =
    typeof requestProperities.body.extend === "boolean" &&
    requestProperities.body.extend === true
      ? true
      : false;

  if (id && extend) {
    data.read("tokens", id, (err, tokenData) => {
      let tokenObject = parseJSON(tokenData);
      if (tokenObject.expires > Date.now()) {
        tokenObject.expires = Date.now() + 60 * 60 * 1000;

        // store the updated token
        data.update("tokens", id, tokenObject, (err) => {
          if (!err) {
            callback(200, {
              message: "token time extended!",
            });
          } else {
            callback(500, {
              error: "There was a server side error",
            });
          }
        });
      } else {
        callback(400, {
          error: "Token already expires!",
        });
      }
    });
  } else {
    callback(400, {
      error: "There is a problem in your request!",
    });
  }
};
handler._token.delete = (requestProperities, callback) => {
  // check id is valid or not
  const id =
    typeof requestProperities.queryStringObject.id === "string" &&
    requestProperities.queryStringObject.id.trim().length === 20
      ? requestProperities.queryStringObject.id
      : false;
  if (id) {
    // lookup the user
    data.read("tokens", id, (err, tokenData) => {
      if (!err && tokenData) {
        data.delete("tokens", id, (err) => {
          if (!err) {
            callback(200, {
              message: "Token was successfully deleted!",
            });
          } else {
            callback(500, {
              error: "There is a problem in Server! ",
            });
          }
        });
      } else {
        callback(500, {
          error: "There is a problem in Server! ",
        });
      }
    });
  } else {
    callback(400, {
      error: "There is a problem in your request! ",
    });
  }
};

handler._token.varify = (id, phone, callback) => {
  data.read("tokens", id, (err, tokenData) => {
    if (!err && tokenData) {
      let token = parseJSON(tokenData);
      if (token.phone === phone && token.expires > Date.now()) {
        callback(true);
      } else {
        callback(false);
      }
    } else {
      callback(false);
    }
  });
};

module.exports = handler;
