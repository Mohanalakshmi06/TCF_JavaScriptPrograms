const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter a number: ", function(num) {
    num = Number(num);
    let sum = 0;
    let temp = num;

    while (temp > 0) {
        sum += temp % 10;
        temp = Math.floor(temp / 10);
    }

    console.log("Sum of digits of " + num + " = " + sum);
    rl.close();
});
