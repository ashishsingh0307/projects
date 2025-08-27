// Function Declartion
function greet(name){
    console.log("Hello " + name);
}

greet("Ashish");

// Function Expression
const greet_new = function(name){
    return "Hi " + name
}

console.log(greet_new("Ashish"));

// Arrow Function
const greet_new_1 = (name) => "Hey " + name;
console.log(greet_new_1("Ashish"));
