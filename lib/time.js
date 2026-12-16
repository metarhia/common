'use strict';

// Compare time1 and time2
//   time1 - <string>, time or milliseconds
//   time2 - <string>, time or milliseconds
// Returns: <boolean>
//
// Example: isTimeEqual(sinceTime, buffer.stats.mtime)
const isTimeEqual = (time1, time2) =>
  new Date(time1).getTime() === new Date(time2).getTime();

const pad2 = (n) => (n < 10 ? `0${n}` : `${n}`);

// Get current date in YYYY-MM-DD format
// Signature: [date]
//   date - <Date>, (optional), default: `new Date()`
// Returns: <string>
const nowDate = (date) => {
  if (!date) date = new Date();
  const year = date.getUTCFullYear();
  const month = pad2(date.getUTCMonth() + 1);
  const day = pad2(date.getUTCDate());
  return `${year}-${month}-${day}`;
};

// Get current date in YYYY-MM-DD hh:mm format
// Signature: [date]
//   date - <Date>, (optional), default: `new Date()`
// Returns: <string>
const nowDateTime = (date) => {
  if (!date) date = new Date();
  const hours = pad2(date.getUTCHours());
  const minutes = pad2(date.getUTCMinutes());
  return `${nowDate(date)} ${hours}:${minutes}`;
};

module.exports = {
  isTimeEqual,
  nowDate,
  nowDateTime,
};
