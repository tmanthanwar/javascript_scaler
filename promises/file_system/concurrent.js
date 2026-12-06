const fs = require("fs");

const p1 = fs.promises.readFile('f1.txt', 'utf-8');
const p2 = fs.promises.readFile('f2.txt', 'utf-8');
const p3 = fs.promises.readFile('f3.txt', 'utf-8');

p1.then((data) => {
    console.log(data);
});

p2.then((data) => {
    console.log(data);
});

p3.then((data) => {
    console.log(data);
});

// To read the files in sequence use the below code

// Promise.all([p1, p2, p3]).then((values) => {
//     values.forEach((data) =>{
//         console.log(data);
//     });
// }).catch((error) => {
//     console.error("Error reading files:", error.message);
// });