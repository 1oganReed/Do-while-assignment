const prompt = require('prompt-sync')();

let i = 100
let sum = 0
do{
    console.log(i)
    sum = i - 10;
    i = sum
} while (i >= 10)