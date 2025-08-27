let num = parseInt(prompt("Enter a Number"));

if(num % 2 == 0){
    console.log(`${num} is a Even Number`);
}else{
    console.log(`${num} is an Odd Number`);
}

function add(num1, num2){
    return `The Addition of the Given Numbers is ${num1 + num2}`;
}

function subtract(num1, num2){
    return `The Subtraction of the Given Numbers is ${num1 - num2}`;
}

function multiply(num1, num2){
    return `The Multiplication of the Given Numbers is ${num1 * num2}`;
}

function divide(num1, num2){
    return `The Division of the Given Numbers is ${num1 / num2}`;
}

var operator = prompt("Enter the Operation (e.g., + , - , * , /)");
var number1 = parseInt(prompt("Enter the First Number"));
var number2 = parseInt(prompt("Enter the Second Number"));

let result;

if(isNaN(number1) || isNaN(number2)) {
    alert("Please enter valid numbers!");
}else if(operator == "+"){
    result = add(number1, number2);
} else if(operator == "-"){
    result = subtract(number1, number2);
} else if(operator == "*"){
    result = multiply(number1, number2);
} else if(operator == "/"){
    if(number2 == 0){
        result = "Cannot divide by zero!";
    } else {
        result = divide(number1, number2);
    }
} else {
    result = "Invalid operator! Please enter +, -, *, or /";
}

alert(result);
