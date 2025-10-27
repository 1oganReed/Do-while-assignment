const prompt = require('prompt-sync')();

let i = 1;
let num = 1;

do{
    num=num*2
    console.log(num);
    i++;
} while (i<=6)
console.log("2 to the power of 6 is " + num)