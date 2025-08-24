const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter a word or number: ", function(str) {
    let reversed = str.split("").reverse().join("");

    if (str === reversed) {
        console.log(str + " is a Palindrome");
    } else {
        console.log(str + " is NOT a Palindrome");
    }

    rl.close();
});
