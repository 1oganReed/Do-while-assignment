const prompt = require('prompt-sync')();

let i = 20;
sum = 0
do{
    console.log(i)
    sum = i - 1
    i=sum 
} while (sum >= 10)