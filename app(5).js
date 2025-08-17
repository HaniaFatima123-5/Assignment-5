// 1. Age Group Identifier
let age = prompt("Enter your age:");
if (age >= 0 && age <= 12) {
    alert("Child");
} else if (age >= 13 && age <= 19) {
    alert("Teenager");
} else if (age >= 20 && age <= 59) {
    alert("Adult");
} else if (age >= 60) {
    alert("Senior Citizen");
} else {
    alert("Invalid Input");
}

// 2. Even or Odd Number
let num = prompt("Enter a number:");
if (num % 2 == 0) {
    alert("Even");
} else if (num % 2 == 1) {
    alert("Odd");
} else {
    alert("Invalid Input");
}

// 3. Positive, Negative, or Zero
let number = prompt("Enter a number:");
if (number > 0) {
    alert("Positive");
} else if (number < 0) {
    alert("Negative");
} else if (number == 0) {
    alert("Zero");
}

// 4. Vowel or Consonant Checker
let letter = prompt("Enter a letter:").toLowerCase();
if (letter == 'a' || letter == 'e' || letter == 'i' || letter == 'o' || letter == 'u') {
    alert("Vowel");
} else if (letter.match(/[a-z]/)) {
    alert("Consonant");
} else {
    alert("Invalid Input");
}

// 5. Simple Calculator
let num1 = parseFloat(prompt("Enter first number:"));
let operator = prompt("Enter operator (+, -, *, /):");
let num2 = parseFloat(prompt("Enter second number:"));
if (operator == '+') {
    alert(num1 + num2);
} else if (operator == '-') {
    alert(num1 - num2);
} else if (operator == '*') {
    alert(num1 * num2);
} else if (operator == '/') {
    if (num2 != 0) {
        alert(num1 / num2);
    } else {
        alert("Error: Division by zero");
    }
}

// 6. Leap Year Checker
let year = prompt("Enter a year:");
if ((year % 4 == 0 && year % 100 != 0) || year % 400 == 0) {
    alert("Leap Year");
} else {
    alert("Not a Leap Year");
}

// 7. Temperature Checker
let temp = prompt("Enter temperature:");
if (temp >= 30) {
    alert("It's Hot");
} else if (temp >= 20 && temp < 30) {
    alert("It's Warm");
} else if (temp >= 10 && temp < 20) {
    alert("It's Cool");
} else if (temp < 10) {
    alert("It's Cold");
}

// 8. Grade Calculator
let marks = prompt("Enter marks:");
if (marks >= 90 && marks <= 100) {
    alert("A Grade");
} else if (marks >= 80 && marks < 90) {
    alert("B Grade");
} else if (marks >= 70 && marks < 80) {
    alert("C Grade");
} else if (marks >= 60 && marks < 70) {
    alert("D Grade");
} else if (marks >= 50 && marks < 60) {
    alert("E Grade");
} else if (marks < 50) {
    alert("Fail");
} else {
    alert("Invalid Input");
}

// 9. Largest of Three Numbers
let n1 = prompt("Enter first number:");
let n2 = prompt("Enter second number:");
let n3 = prompt("Enter third number:");
if (n1 > n2 && n1 > n3) {
    alert("Largest number is " + n1);
} else if (n2 > n1 && n2 > n3) {
    alert("Largest number is " + n2);
} else if (n3 > n1 && n3 > n2) {
    alert("Largest number is " + n3);
} else {
    alert("All numbers are equal");
}

// 10. Login System
let username = prompt("Enter username:");
let password = prompt("Enter password:");
if (username == "admin" && password == "12345") {
    alert("Login Successful");
} else if (username == "" || password == "") {
    alert("Please enter all details");
} else {
    alert("Incorrect Credentials");
}
