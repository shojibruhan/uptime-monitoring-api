// dependencies
const fs = require("fs");
const path = require("path");

const lib = {};

// base directory of data folder
lib.basedir = path.join(__dirname, "/../.data/"); // check the dir

// write data to file
lib.create = function (dir, file, data, callback) {
  fs.open(
    `${lib.basedir + dir}/${file}.json`,
    "wx",
    function (err, fileDescriptor) {
      if (!err && fileDescriptor) {
        // convert data to string
        const stringData = JSON.stringify(data);

        // write data to file and then close it
        fs.writeFile(fileDescriptor, stringData, function (err) {
          if (!err) {
            fs.close(fileDescriptor, function (err) {
              if (!err) {
                callback("No Error. File create successfully.");
              } else {
                callback("Error closing the new file.");
              }
            });
          } else {
            console.log("Error writing to new file.");
          }
        });
      } else {
        callback(`Can not create new file, Error: ${err}`);
      }
    }
  );
};

// read data from file
lib.read = function (dir, file, callback) {
  fs.readFile(
    `${lib.basedir + dir}/${file}.json`,
    "utf8",
    function (err, data) {
      callback(err, data);
    }
  );
};

module.exports = lib;
