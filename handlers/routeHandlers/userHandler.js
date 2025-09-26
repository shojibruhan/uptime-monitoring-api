/*
 * Title: User Handlers
 * Description: User Handlers
 * Author: Shojib H. Ruhan
 * Date: 26/09/25
 */

// dependencies
const { hash } = require("../../helpers/utilities");
const data = require("./../../lib/data");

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
  callback(200);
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

  if (firstName && lastName && phone && phone && password && tosAgreement) {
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
handler._user.put = (requestProperities, callback) => {};
handler._user.delete = (requestProperities, callback) => {};

module.exports = handler;
