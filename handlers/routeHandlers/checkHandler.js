/*
 * Title: Check Handlers
 * Description: Handler to handle user defined Checks
 * Author: Shojib H. Ruhan
 * Date: 29/09/25
 */

// dependencies
const { parseJSON, createRandomString } = require("../../helpers/utilities");
const data = require("./../../lib/data");
const tokenHandler = require("./tokenHandler");
const { maxChecks } = require("../../helpers/environment");

// module scaffolding
const handler = {};

handler.checkHandler = (requestProperities, callback) => {
  const acceptedMethods = ["get", "post", "put", "delete"];
  if (acceptedMethods.indexOf(requestProperities.method) > -1) {
    handler._check[requestProperities.method](requestProperities, callback);
  } else {
    callback(405);
  }
};

handler._check = {};

handler._check.get = (requestProperities, callback) => {
  // check id  is valid or not
  const id =
    typeof requestProperities.queryStringObject.id === "string" &&
    requestProperities.queryStringObject.id.trim().length === 20
      ? requestProperities.queryStringObject.id
      : false;

  if (id) {
    // lookup the checks
    data.read("checks", id, (err, checkData) => {
      if (!err && checkData) {
        // varify token
        const token =
          typeof requestProperities.headers.token === "string"
            ? requestProperities.headers.token
            : false;
        const checkDataJson = parseJSON(checkData);
        const userPhone = checkDataJson.userPhone;
        tokenHandler._token.varify(token, userPhone, (tokenIsValid) => {
          if (tokenIsValid) {
            callback(200, checkDataJson);
          } else {
            callback(500, {
              error: `Autentication Failure!`,
            });
          }
        });
      } else {
        callback(403, {
          error: `There was a problem in the sever site!`,
        });
      }
    });
  } else {
    callback(400, {
      error: `You have a proble in your request!`,
    });
  }
};
handler._check.post = (requestProperities, callback) => {
  // validate input
  let protocol =
    typeof requestProperities.body.protocol === "string" &&
    ["http", "https"].indexOf(requestProperities.body.protocol) > -1
      ? requestProperities.body.protocol
      : false;

  let url =
    typeof requestProperities.body.url === "string" &&
    requestProperities.body.url.trim().length > 0
      ? requestProperities.body.url
      : false;

  let method =
    typeof requestProperities.body.method === "string" &&
    ["GET", "POST", "PUT", "DELETE"].indexOf(requestProperities.body.method) >
      -1
      ? requestProperities.body.method
      : false;

  let successCodes =
    typeof requestProperities.body.successCodes === "object" &&
    requestProperities.body.successCodes instanceof Array
      ? requestProperities.body.successCodes
      : false;
  let timeOutSeconds =
    typeof requestProperities.body.timeOutSeconds === "number" &&
    requestProperities.body.timeOutSeconds % 1 === 0 &&
    requestProperities.body.timeOutSeconds >= 1 &&
    requestProperities.body.timeOutSeconds <= 5
      ? requestProperities.body.timeOutSeconds
      : false;

  if (protocol && url && method && successCodes && timeOutSeconds) {
    // varify token
    const token =
      typeof requestProperities.headers.token === "string"
        ? requestProperities.headers.token
        : false;

    // lookup the user phone by reading the token
    data.read("tokens", token, (err, tokenData) => {
      if (!err && tokenData) {
        let parseToken = parseJSON(tokenData);
        const userPhone = parseToken.phone;
        // lookup the user data
        data.read("users", userPhone, (err, userData) => {
          if (!err && userData) {
            tokenHandler._token.varify(token, userPhone, (tokenIsValid) => {
              if (tokenIsValid) {
                let userObject = parseJSON(userData);
                let userChecks =
                  typeof userObject.checks === "object" &&
                  userObject.checks instanceof Array
                    ? userObject.checks
                    : [];

                if (userChecks.length < maxChecks) {
                  let checkId = createRandomString(20);
                  let checkObject = {
                    id: checkId,
                    userPhone,
                    protocol,
                    url,
                    method,
                    successCodes,
                    timeOutSeconds,
                  };

                  // save the object
                  data.create("checks", checkId, checkObject, (err) => {
                    if (!err) {
                      // add checkId to the user's object
                      userObject.checks = userChecks;
                      userObject.checks.push(checkId);

                      // save the new user data
                      data.update("users", userPhone, userObject, (err) => {
                        if (!err) {
                          callback(200, checkObject);
                        } else {
                          callback(500, {
                            error: `There was a problem in the sever site! ${err}`,
                          });
                        }
                      });
                    } else {
                      callback(500, {
                        error: `There was a problem in the sever site! Success: ${err}`,
                      });
                    }
                  });
                } else {
                  callback(401, {
                    error: "User has already reached max check limits.",
                  });
                }
              } else {
                callback(403, {
                  error: `Authentication problem!`,
                });
              }
            });
          } else {
            callback(403, {
              error: `User not found !`,
            });
          }
        });
      } else {
        callback(403, {
          error: `Authentication problem!`,
        });
      }
    });
  } else {
    callback(400, {
      error: `You have a problem in your request!`,
    });
  }
};
handler._check.put = (requestProperities, callback) => {
  const id =
    typeof requestProperities.body.id === "string" &&
    requestProperities.body.id.trim().length === 20
      ? requestProperities.body.id
      : false;

  // validate input
  let protocol =
    typeof requestProperities.body.protocol === "string" &&
    ["http", "https"].indexOf(requestProperities.body.protocol) > -1
      ? requestProperities.body.protocol
      : false;

  let url =
    typeof requestProperities.body.url === "string" &&
    requestProperities.body.url.trim().length > 0
      ? requestProperities.body.url
      : false;

  let method =
    typeof requestProperities.body.method === "string" &&
    ["GET", "POST", "PUT", "DELETE"].indexOf(requestProperities.body.method) >
      -1
      ? requestProperities.body.method
      : false;

  let successCodes =
    typeof requestProperities.body.successCodes === "object" &&
    requestProperities.body.successCodes instanceof Array
      ? requestProperities.body.successCodes
      : false;
  let timeOutSeconds =
    typeof requestProperities.body.timeOutSeconds === "number" &&
    requestProperities.body.timeOutSeconds % 1 === 0 &&
    requestProperities.body.timeOutSeconds >= 1 &&
    requestProperities.body.timeOutSeconds <= 5
      ? requestProperities.body.timeOutSeconds
      : false;

  if (id) {
    if (protocol || url || method || successCodes || timeOutSeconds) {
      data.read("checks", id, (err, checkData) => {
        if (!err && checkData) {
          let checkObject = parseJSON(checkData);
          const userPhone = checkObject.userPhone;
          const token =
            typeof requestProperities.headers.token === "string"
              ? requestProperities.headers.token
              : false;

          tokenHandler._token.varify(token, userPhone, (tokenIsValid) => {
            if (tokenIsValid) {
              if (protocol) checkObject.protocol = protocol;
              if (url) checkObject.url = url;
              if (method) checkObject.method = method;
              if (successCodes) checkObject.successCodes = successCodes;
              if (timeOutSeconds) checkObject.timeOutSeconds = timeOutSeconds;

              // store the checkObject
              data.update("checks", id, checkObject, (err) => {
                if (!err) {
                  callback(200, {
                    message: "Successfull",
                  });
                } else {
                  callback(500, {
                    error: `There was a problem in server site! ${err}`,
                  });
                }
              });
            } else {
              callback(403, {
                error: `Authentication error`,
              });
            }
          });
        } else {
          callback(500, {
            error: `There was a problem in server site! Error: ${err}`,
          });
        }
      });
    } else {
      callback(400, {
        error: `You must provide at least one field to update!`,
      });
    }
  } else {
    callback(400, {
      error: `You have a problem in your request`,
    });
  }
};
handler._check.delete = (requestProperities, callback) => {
  // check id  is valid or not
  const id =
    typeof requestProperities.queryStringObject.id === "string" &&
    requestProperities.queryStringObject.id.trim().length === 20
      ? requestProperities.queryStringObject.id
      : false;

  if (id) {
    // lookup the checks
    data.read("checks", id, (err, checkData) => {
      if (!err && checkData) {
        // varify token
        const token =
          typeof requestProperities.headers.token === "string"
            ? requestProperities.headers.token
            : false;
        const checkDataJson = parseJSON(checkData);
        const userPhone = checkDataJson.userPhone;
        tokenHandler._token.varify(token, userPhone, (tokenIsValid) => {
          if (tokenIsValid) {
            // delete the check data
            data.delete("checks", id, (err) => {
              if (!err) {
                data.read("users", userPhone, (err, userData) => {
                  let userObject = parseJSON(userData);
                  if (!err && userData) {
                    let userChecks =
                      typeof userObject.checks === "object" &&
                      userObject.checks instanceof Array
                        ? userObject.checks
                        : [];

                    // remove the delete check id from user's list of checks
                    let checkPosition = userChecks.indexOf(id);
                    if (checkPosition > -1) {
                      userChecks.splice(checkPosition, 1);
                      // receive the user data
                      userObject.checks = userChecks;
                      data.update(
                        "users",
                        userObject.phone,
                        userObject,
                        (err) => {
                          if (!err) {
                            callback(200, {
                              message: `Successfully deleted!`,
                            });
                          } else {
                            callback(500, {
                              error: `There was a problem in the sever site!`,
                            });
                          }
                        }
                      );
                    } else {
                      callback(500, {
                        error: `The check id that you are trying to delete is not found in user!`,
                      });
                    }
                  } else {
                    callback(500, {
                      error: `There was a problem in the sever site!`,
                    });
                  }
                });
              } else {
                callback(500, {
                  error: `There was a problem in the sever site!`,
                });
              }
            });
            callback(200, checkDataJson);
          } else {
            callback(500, {
              error: `Autentication Failure!`,
            });
          }
        });
      } else {
        callback(403, {
          error: `There was a problem in the sever site!`,
        });
      }
    });
  } else {
    callback(400, {
      error: `You have a problem in your request!`,
    });
  }
};

module.exports = handler;
