const prompt = require('prompt-sync')();

let i = 2
let m = 3
let sum = 0
do{
    console.log(i);
    sum = i * 3;
    i = sum
} while(i<=200)