// For loops example
// for (let i = 1; i <= 5; i++) {
//     console.log("Loop round:", i);
// }

// For of Loop Example
// const items = ["apple", "banana", "mango"];
// for (let fruit of items) {
//     console.log("Fruit :", fruit);
// }

// Loop through numbers 1 to 20
// Print "Fizz" if the number is divisible by 3
// Print "Buzz" if the number is divisible by 5
// Print "FizzBuzz" if the number is divisible by both 3 and 5

for (let i = 1; i <= 20; i++){
    if((i % 3 == 0) && (i % 5 == 0)){
        console.log("FizzBuzz");
    }else if((i % 3 == 0)){
        console.log("Fizz");
    }else if((i % 5 == 0)){
        console.log("Buzz");
    }else{
        console.log(i);
    }
}