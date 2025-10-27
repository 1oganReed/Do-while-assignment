const prompt = require('prompt-sync')();

let i = 0
let sum = 0
do{
    console.log(i);
    sum = i + 15;
    i = sum
} while (i<=105)