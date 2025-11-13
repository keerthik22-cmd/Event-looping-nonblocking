const fs = require("fs");

console.log("Start");

// Blocking File Read
try {
    console.time("blocking-time");
  const dataSync = fs.readFileSync("example.txt", "utf-8");
  console.log("File content:");
  console.log(dataSync);
  console.timeEnd("blocking-time");
} catch (err) {
  console.error("Error in blocking file read:", err);
}

// Non-blocking File Read
console.time("non-blocking-time");
fs.readFile("example2.txt", "utf-8", (err, data) => {
  if (err) {
    console.error("Error reading file:", err);
    return;
  }
  console.log("File content:");
  console.log(data);
  console.timeEnd("non-blocking-time");
});

// Event Loop Demonstration

setTimeout(() => {
  console.log("setTimeout callback executed");
}, 0);

setImmediate(() => {
  console.log("setImmediate callback executed");
});

process.nextTick(() => {
  console.log("process.nextTick callback executed");
});

let count = 0;
const interval = setInterval(() => {
  console.log("setInterval callback executed");
  count++;
  if (count === 2) clearInterval(interval);
}, 5000);

console.log("End");