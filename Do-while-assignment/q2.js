const prompt = require('prompt-sync')();

let i = 5
let num = 5
let sum = 0
do{
    console.log(i);
    sum = i + num
    i = sum
} while (sum <= 50)