/*
 * Title: User Handlers
 * Description: User Handlers
 * Author: Shojib H. Ruhan
 * Date: 26/09/25
 */

// dependencies
const { hash, parseJSON } = require("../../helpers/utilities");
const data = require("./../../lib/data");
const tokenHandler = require("./tokenHandler");

// module scaffolding
const handler = {};

handler.userHandler = (requestProperities, callback) => {
  const acceptedMethods = ["get", "post", "put", "delete"];
  if (acceptedMethods.indexOf(requestProperities.method) > -1) {
    handler._user[requestProperities.method](requestProperities, callback);
  } else {
    callback(405);
  }
};

handler._user = {};

handler._user.get = (requestProperities, callback) => {
  // check phone number is valid or not

  const phone =
    typeof requestProperities.queryStringObject.phone === "string" &&
    requestProperities.queryStringObject.phone.trim().length === 11
      ? requestProperities.queryStringObject.phone
      : false;
  if (phone) {
    // varify token
    const token =
      typeof requestProperities.headers.token === "string"
        ? requestProperities.headers.token
        : false;

    tokenHandler._token.varify(token, phone, (tokenId) => {
      if (tokenId) {
        data.read("users", phone, (err, u) => {
          const user = { ...parseJSON(u) };
          if (!err && user) {
            delete user.password;
            callback(200, user);
          } else {
            callback(404, {
              error: "Requested User was not found!",
            });
          }
        });
      } else {
        callback(403, {
          error: "Authentication Failed!",
        });
      }
    });
    // lookup the user
  } else {
    callback(404, {
      error: "Requested User was not found!",
    });
  }
};
handler._user.post = (requestProperities, callback) => {
  const firstName =
    typeof requestProperities.body.firstName === "string" &&
    requestProperities.body.firstName.trim().length > 0
      ? requestProperities.body.firstName
      : false;

  const lastName =
    typeof requestProperities.body.lastName === "string" &&
    requestProperities.body.lastName.trim().length > 0
      ? requestProperities.body.lastName
      : false;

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

  const tosAgreement =
    typeof requestProperities.body.tosAgreement === "boolean" &&
    requestProperities.body.tosAgreement
      ? requestProperities.body.tosAgreement
      : false;

  if (firstName && lastName && phone && password && tosAgreement) {
    // make sure user doesn't already exists
    data.read("users", phone, (err, user) => {
      if (err) {
        let userObject = {
          firstName,
          lastName,
          phone,
          password: hash(password),
          tosAgreement,
        };
        // store the user to db
        data.create("users", phone, userObject, (err) => {
          if (!err) {
            callback(200, {
              message: "User was created Successfully",
            });
          } else {
            callback(500, {
              error: "Could not create user",
            });
          }
        });
      } else {
        callback(500, {
          error: "There is an error in server.",
        });
      }
    });
  } else {
    callback(400, {
      error: "You have a proble in your request",
    });
  }
};
handler._user.put = (requestProperities, callback) => {
  const firstName =
    typeof requestProperities.body.firstName === "string" &&
    requestProperities.body.firstName.trim().length > 0
      ? requestProperities.body.firstName
      : false;

  const lastName =
    typeof requestProperities.body.lastName === "string" &&
    requestProperities.body.lastName.trim().length > 0
      ? requestProperities.body.lastName
      : false;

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

  if (phone) {
    if (firstName || lastName || password) {
      const token =
        typeof requestProperities.headers.token === "string"
          ? requestProperities.headers.token
          : false;

      tokenHandler._token.varify(token, phone, (tokenId) => {
        if (tokenId) {
          // lookup the user
          data.read("users", phone, (err, uData) => {
            const userData = { ...parseJSON(uData) };
            if (!err && userData) {
              if (firstName) {
                userData.firstName = firstName;
              }
              if (lastName) {
                userData.lastName = lastName;
              }
              if (password) {
                userData.password = hash(password);
              }

              // update to database
              data.update("users", phone, userData, (err) => {
                if (!err) {
                  callback(200, {
                    message: "User data updated successfully!",
                  });
                } else {
                  callback(500, {
                    error: "There is a problem in server site ! ",
                  });
                }
              });
            } else {
              callback(400, {
                error: "There is a problem in your request! ",
              });
            }
          });
        } else {
          callback(403, {
            error: "Authentication Failed!",
          });
        }
      });
    } else {
      callback(400, {
        error: "There is a problem in your request! ",
      });
    }
  } else {
    callback(400, {
      error: "Invalid Phone number. Please Try again!",
    });
  }
};
handler._user.delete = (requestProperities, callback) => {
  // check phone number is valid or not
  const phone =
    typeof requestProperities.queryStringObject.phone === "string" &&
    requestProperities.queryStringObject.phone.trim().length === 11
      ? requestProperities.queryStringObject.phone
      : false;
  if (phone) {
    // varify token
    const token =
      typeof requestProperities.headers.token === "string"
        ? requestProperities.headers.token
        : false;

    tokenHandler._token.varify(token, phone, (tokenId) => {
      if (tokenId) {
        data.read("users", phone, (err, userData) => {
          if (!err && userData) {
            data.delete("users", phone, (err) => {
              if (!err) {
                callback(200, {
                  message: "User was successfully deleted!",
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
        callback(403, {
          error: "Authentication Failed!",
        });
      }
    });
    // lookup the user
  } else {
    callback(400, {
      error: "There is a problem in your request! ",
    });
  }
};

module.exports = handler;
