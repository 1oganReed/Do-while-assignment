const prompt = require('prompt-sync')();

let i = 10
let num = 2
sum = 0
do{
    console.log(i);
    sum = i + num;
    i = sum
} while(i<=30)