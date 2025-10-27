const prompt = require('prompt-sync')();

let i = 1
let sum = 0

do{
    sum = i++;
    i = sum

} while (sum<=210)
    console.log(sum)