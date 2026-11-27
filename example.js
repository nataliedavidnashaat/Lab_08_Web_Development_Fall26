// const fs = require("fs");

// console.log("1. Starting to read file ... ");

// fs.readFile("example.txt", "utf8", (err, data) => {
// if (err) {
// return console.log("Error:", err);
// }
// console.log("2. File contents:");
// console. log(data);
// });

// console.log("3. Done!");

// const fs = require("fs/promises");

// console.log("1. Starting to read file ... ");

// async function run() {
//     try {
//         const data = await fs.readFile("example.txt", "utf8");
//         console.log("2. File contents:", data);
//         console.log("3. Done!")
//     } catch (err) {
//         console.log("Error:", err);
//     }
// }
// run();

const express = require("express");
const app = express();

app.get("/", (req, res) => {
res.send("Hello from Express!");
});

app.listen(3000,()=>{
console. log("Server running on http://localhost:3000");
});