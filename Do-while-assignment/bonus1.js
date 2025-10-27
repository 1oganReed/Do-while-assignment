const prompt = require('prompt-sync')();

let i = 7;
let sum = 0;
do{
    console.log(i)
    sum = i + 7;
    i = sum
} while (i<=70)