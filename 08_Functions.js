//!Functions
// are reusable block of code used to perform a specific task.
// reduces code repition and increases code reusability.
// are executed only if they are called or invoked.

//!Types
//*1)Function Declaration
// i)Normal Function
// ii)Parameterized Function
// iii)Return Function
//*2)Function Expression
// i)Anonymous Function
// ii)Arrow Function
// iii)Immediately Invoked Function Expression (IIFE)

//!1)Function Declaration
// are the type of functions which has function keyword as well as function name.
// are most commonly used functions.

//! i)Normal Function
// are the functions used to do simple tasks.
// dont accept any inputs or return any value.

//*Example 1:
// function askSomething() {
//   console.log("Late commers think properly about your perfomance")
// }
// askSomething()

//*Example 2:
// function add() {
//   let a = 10;
//   let b = 20;
//   console.log(a+b)
// }
// add()

//! ii)Parameterized Function
// This type of functions accepts input through parameters.
// Arguments - are the values sent to the function
// Parameters - are variables that stores arguments

//*Example:
// function mul(a,b) {
//   console.log(a*b)
// }
// mul(2,3)
// mul(10,2)
// mul(10,2,5)
// mul(10)

//! iii)Return Function
// This type of function sends a value back to the function calling statment.
// statements after return keyword will never be executed.

//*Example 1:
// function proposal() {
//   return "I love you"
// }
// let surprise = proposal()
// console.log(surprise)

//*Example 2:
// function sub(x,y) {
//   console.log("Raghu and sham");
//   return x - y;
// }
// console.log(sub(2,3))
// console.log(sub(5,3))
// console.log(sub(5))

//! 2)Function Expression
// If the functions are stored in a varaible they are referred to as function expression
// Function are treated as values

//! i)Anonymous Function
// are the type of functions which donot have function name.
// Functions are called based on their varible names.
// are commonly used as callback functions.

//*Example 1:
// let askSomething = function() {
//   console.log("Hope your life is going well...")
// }
// askSomething()

//*Example 2:
// let mul = function(a,b) {
//   console.log(a*b)
// }
// mul(2,3)
// mul(5, 7)

//*Example 3:
// let findingPow = function(x,y) {
//   return x**y
// }
// console.log(findingPow(2,3))
// console.log(findingPow(4,5))

//! ii)Arrow Functions
// ES6 (2015).
// provide a shorter syntax of creating a function.
// these type of functions donot have function keyword as well as function name.
// commonly used in modern js and react applications.
// also known as lambda expressions.

//*Example 1:
let greet = () => {
  console.log("Good Evening Guys 🥳")
}
greet()

//*Example 2:
let div = (x,y) => {
  console.log(x/y)
}
div(10,5)
div(18, 6)

//#Types (Based on return keyword)

//!1)Explicit Return Arrow Function
// If a arrow function returns a value by using return keyword it is referred as explicit return arrow function.

//*Example :
let findingSquare = (num)=> {
  return num*num
}
console.log(findingSquare(2))

//!2)Implicit Return Arrow Function
// If a arrow function returns a value without using return keyword it is referred as implicit return arrow function.
// dont use return keyword as well as {}
// single line expressions

//*Example :
let findingCube = (num) => num*num*num
console.log(findingCube(2))

//!Behavior:

//*i)Single Parameter (No need to wrap the parameters inside parenthesis)
let quoteOfTheDay = quote => quote;
let result = quoteOfTheDay("Dont waste the time thinking of the wasted time")
console.log(result);

//*ii)No Parameter (Skip parenthesis and replace it with underscore)
let askQuestion = _ => "Hope you understood today's class"
console.log(askQuestion())