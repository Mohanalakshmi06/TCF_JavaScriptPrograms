const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


rl.question("Enter length of rectangle: ", function(length) {
    rl.question("Enter width of rectangle: ", function(width) {
        length = Number(length);
        width = Number(width);

        let area = length * width;
        let perimeter = 2 * (length + width);

        console.log("Rectangle Area = " + area);
        console.log("Rectangle Perimeter = " + perimeter);

        rl.question("Enter radius of circle: ", function(radius) {
            radius = Number(radius);

            let circleArea = Math.PI * radius * radius;
            let circlePerimeter = 2 * Math.PI * radius;

            console.log("Circle Area = " + circleArea.toFixed(2));
            console.log("Circle Perimeter = " + circlePerimeter.toFixed(2));

            rl.close();
        });
    });
});
