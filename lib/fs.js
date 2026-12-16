'use strict';

const fs = require('fs');
const pathModule = require('path');
const { promisify } = require('util');

const MKDIRP_DEFAULT_MODE = 0o777;

const recursivelyListDirs = (dir) => {
  const list = [dir];
  let nextDir = dir;
  const root = pathModule.parse(dir).root || '.';
  while ((nextDir = pathModule.dirname(nextDir)) !== root) list.push(nextDir);
  return list;
};

const rmdirp = (dir, cb) => {
  const dirs = recursivelyListDirs(dir);
  let i = 0;
  rmNextDir();
  function rmNextDir() {
    fs.rmdir(dirs[i], (err) => {
      if (err) {
        cb(err);
        return;
      }
      if (++i === dirs.length) {
        cb();
      } else {
        rmNextDir();
      }
    });
  }
};

const mkdirp = (dir, mode, cb) => {
  if (typeof mode === 'function') fs.mkdir(dir, { recursive: true }, mode);
  else fs.mkdir(dir, { recursive: true, mode }, cb);
};

const mkdirpPromise = (dir, mode = MKDIRP_DEFAULT_MODE) =>
  fs.promises.mkdir(dir, { recursive: true, mode });

const isNotDirectoryError = (err) =>
  err.code === 'ENOTDIR' ||
  (process.platform === 'win32' && err.code === 'ENOENT');

// Recursively remove directory
//   path <string> path to a file or directory to be removed
//   callback <Function> callback
const rmRecursive = (path, callback) => {
  fs.readdir(path, (err, files) => {
    if (err) {
      if (isNotDirectoryError(err)) fs.unlink(path, callback);
      else callback(err);
      return;
    }
    if (files.length === 0) {
      fs.rmdir(path, callback);
      return;
    }

    let errored = false;
    let counter = files.length;
    const cb = (err) => {
      if (errored) return;
      if (err) {
        errored = true;
        callback(err);
      } else if (--counter === 0) {
        fs.rmdir(path, callback);
      }
    };
    files.forEach((f) => rmRecursive(pathModule.join(path, f), cb));
  });
};

const rmRecursiveAsync = promisify(rmRecursive);

// Recursively remove directory
//   path <string> path to a file or directory to be removed
// Returns: <Promise>
const rmRecursivePromise = (path) => rmRecursiveAsync(path);

module.exports = {
  mkdirp,
  mkdirpPromise,
  rmdirp,
  rmRecursive,
  rmRecursivePromise,
};
