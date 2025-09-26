/*
 * Title: User Handlers
 * Description: User Handlers
 * Author: Shojib H. Ruhan
 * Date: 26/09/25
 */

// module scaffolding
const handler = {};

handler.userHandler = (requestProperities, callback) => {
  const acceptedMethods = ["get", "post", "put", "delete"];
  if (acceptedMethods.indexOf(requestProperities.method) > -1) {
    handler._user[requestProperities.method](requestProperities, callback);
  } else {
    callback(405);
  }

  callback(200, {
    message: "This is a User url",
  });
};

handler._user = {};

handler._user.get = (requestProperities, callback) => {
  callback(200);
};
handler._user.post = (requestProperities, callback) => {};
handler._user.put = (requestProperities, callback) => {};
handler._user.delete = (requestProperities, callback) => {};

module.exports = handler;
