function greet(name) {
    return "Hello " + name;
}                                 // Part 1

console.log(greet("Navjot"));


function addNumbers(num1, num2) {
    return num1 + num2;
}                                       // Part 2

console.log(addNumbers(15, 23));


let x = 10;

function changeValue() {
    let x = 15;
    console.log("Inside function:", x);
}                                              // Part 3

changeValue();
console.log("Outside function:",x);


function outerFunction() {
    let count = 0;
    return function() {
        count++;
        console.log("Count:", count);
    };
}                                           // Part 4

const counter = outerFunction();
counter();
counter();
counter();