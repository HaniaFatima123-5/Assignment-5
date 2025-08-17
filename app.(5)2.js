
// 1
let city = prompt("Enter city name:");
if (city.toLowerCase() === "karachi") {
    alert("Welcome to city of lights");
}

// 2
let gender = prompt("Enter your gender:");
if (gender.toLowerCase() === "male") {
    alert("Good Morning Sir");
} else if (gender.toLowerCase() === "female") {
    alert("Good Morning Ma'am");
}

// 3
let signalColor = prompt("Enter signal color:");
if (signalColor.toLowerCase() === "red") {
    alert("Must Stop");
} else if (signalColor.toLowerCase() === "yellow") {
    alert("Ready to move");
} else if (signalColor.toLowerCase() === "green") {
    alert("Move now");
}

// 4
let fuel = prompt("Enter remaining fuel in car (in litres):");
if (fuel < 0.25) {
    alert("Please refill the fuel in your car");
}

// 5
// a
var a = 4;
if (++a === 5) {
    alert("given condition for variable a is true");
}

// b
var b = 82;
if (b++ === 83) {
    alert("given condition for variable b is true");
}

// c
var c = 12;
if (c++ === 13) {
    alert("condition 1 is true");
}
if (c === 13) {
    alert("condition 2 is true");
}
if (++c < 14) {
    alert("condition 3 is true");
}
if (c === 14) {
    alert("condition 4 is true");
}

// d
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost) {
    alert("The cost equals");
}

// e
if (true) {
    alert("True");
}
if (false) {
    alert("False");
}

// f
if ("car" < "cat") {
    alert("car is smaller than cat");
}

// 6
let subject1 = parseInt(prompt("Enter marks obtained in subject 1:"));
let subject2 = parseInt(prompt("Enter marks obtained in subject 2:"));
let subject3 = parseInt(prompt("Enter marks obtained in subject 3:"));
let totalMarks = parseInt(prompt("Enter total marks:"));
let obtainedMarks = subject1 + subject2 + subject3;
let percentage = (obtainedMarks / totalMarks) * 100;
let grade;
if (percentage >= 80) {
    grade = "A+";
} else if (percentage >= 70) {
    grade = "A";
} else if (percentage >= 60) {
    grade = "B";
} else if (percentage >= 50) {
    grade = "C";
} else if (percentage >= 40) {
    grade = "D";
} else {
    grade = "F";
}
document.write("Total Marks: " + totalMarks + "<br>");
document.write("Marks Obtained: " + obtainedMarks + "<br>");
document.write("Percentage: " + percentage + "%<br>");
document.write("Grade: " + grade + "<br>");

// 7
let secretNumber = 5;
let guess = parseInt(prompt("Guess the secret number:"));
if (guess === secretNumber) {
    alert("Bingo! Correct answer");
} else if (guess + 1 === secretNumber || guess - 1 === secretNumber) {
    alert("Close enough to the correct answer");
}

// 8
let number = parseInt(prompt("Enter a number:"));
if (number % 3 === 0) {
    alert("The number is divisible by 3");
}

// 9
let num = parseInt(prompt("Enter a number:"));
if (num % 2 === 0) {
    alert("The number is even");
} else {
    alert("The number is odd");
}

// 10
let temperature = parseInt(prompt("Enter temperature:"));
if (temperature > 40) {
    alert("It is too hot outside.");
} else if (temperature > 30) {
    alert("The Weather today is Normal.");
} else if (temperature > 20) {
    alert("Today’s Weather is cool.");
} else if (temperature > 10) {
    alert("OMG! Today’s weather is so Cool.");
}

// 11
let num1 = parseInt(prompt("Enter first number:"));
let num2 = parseInt(prompt("Enter second number:"));
let operation = prompt("Enter operation (+, -, *, /, %):");
let result;
if (operation === "+") {
    result = num1 + num2;
} else if (operation === "-") {
    result = num1 - num}