const prompt = require('prompt-sync')();

let i = 1
let m = 6
let sum = 0
do{
    sum = i * m;
    console.log(sum);
    i++
} while(i<=10);