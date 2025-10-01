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
            callback("Error writing to new file.");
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

// updata/Retrive data from file
lib.update = function (dir, file, data, callback) {
  // file open for writing
  fs.open(
    `${lib.basedir + dir}/${file}.json`,
    "r+",
    function (err, fileDescriptor) {
      if (!err && fileDescriptor) {
        // converting data to string
        const stringData = JSON.stringify(data);

        // truncate the file
        fs.ftruncate(fileDescriptor, function (err) {
          if (!err) {
            // write to the file and close it
            fs.writeFile(fileDescriptor, stringData, (err) => {
              if (!err) {
                // close the file
                fs.close(fileDescriptor, (err) => {
                  if (!err) {
                    callback(false);
                  } else {
                    callback("Error closing file");
                  }
                });
              } else {
                callback("Error writting file");
              }
            });
          } else {
            callback("Error truncating file.");
          }
        });
      } else {
        callback("Error Updating. File may not exits");
      }
    }
  );
};

// DELETE existing file
lib.delete = function (dir, file, callback) {
  // unlink file
  fs.unlink(`${lib.basedir + dir}/${file}.json`, (err) => {
    if (!err) {
      callback(false);
    } else {
      callback(`Error deleting file: ${err}`);
    }
  });
};

// list all the items in a directory
lib.list = (dir, callback) => {
  fs.readdir(`${lib.basedir + dir}/`, (err, fileNames) => {
    if (!err && fileNames && fileNames.length > 0) {
      let trimmedFileNames = [];
      trimmedFileNames.forEach((fileName) => {
        trimmedFileNames.push(fileName.replace(".json", ""));
      });
      callback(false, trimmedFileNames);
    } else {
      callback("Error reading directory!");
    }
  });
};

module.exports = lib;
