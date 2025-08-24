const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter the number of terms for Fibonacci series: ", function(n) {
    n = Number(n);
    let a = 0, b = 1, nextTerm;
    let series = "Fibonacci Series: ";

    for (let i = 1; i <= n; i++) {
        series += a + " ";
        nextTerm = a + b;
        a = b;
        b = nextTerm;
    }

    console.log(series);
    rl.close();
});
