const prompt = require('prompt-sync')();

let i = 2
let sum = 0
do{
    console.log(i)
    sum= i+2
    i=sum
} while (sum<=420)
    console.log("The sum is " + sum)