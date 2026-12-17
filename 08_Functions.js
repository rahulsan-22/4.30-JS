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
// let greet = () => {
//   console.log("Good Evening Guys 🥳")
// }
// greet()

//*Example 2:
// let div = (x,y) => {
//   console.log(x/y)
// }
// div(10,5)
// div(18, 6)

//#Types (Based on return keyword)

//!1)Explicit Return Arrow Function
// If a arrow function returns a value by using return keyword it is referred as explicit return arrow function.

//*Example :
// let findingSquare = (num) => {
//   return num * num
// }
// console.log(findingSquare(2))

//!2)Implicit Return Arrow Function
// If a arrow function returns a value without using return keyword it is referred as implicit return arrow function.
// dont use return keyword as well as {}
// single line expressions

//*Example :
// let findingCube = (num) => num*num*num
// console.log(findingCube(2))

//!Behavior:

//*i)Single Parameter (No need to wrap the parameters inside parenthesis)
// let quoteOfTheDay = quote => quote;
// let result = quoteOfTheDay("Dont waste the time thinking of the wasted time")
// console.log(result);

//*ii)No Parameter (Skip parenthesis and replace it with underscore)
// let askQuestion = _ => "Hope you understood today's class"
// console.log(askQuestion())

//! iii)Immediately Invoked Function Expression (IIFE)
// are those which are executed Immediately after their declaration/creation.
// this type of functions needs to be wrapped inside parenthesis and should be called or invoked with the same pair of parenthesis.
// single time use.
// avoid global scope pollution.

//*Example 1:
// (() => {
//   console.log("Im IIFE 🤩")
// })();

//*Example 2:
// (function (a, b) {
//   console.log(a + b)
// })(5, 3);

//*Example 3:
// let result = ((trainer, subject) => {
//   return "Hi There! Im " + trainer + " and i teach " + subject;
// })("Monty", "Python");
// console.log(result);

//*Example 4:
// (function demo() {
//   var snacks = "samosa";
//   console.log(snacks);
// })();

//!Higher Order Functions (HOF)
// A function can be referred as HOF if one of the condition satisfy:
// i)Function should accept another function as an argument.
// ii)Function should return another function.

//*1)Function should accept another function as an argument.

//@Example 1:
// function collectInfo(user, age, isMarried, fn) {
//   return fn(user, age, isMarried) //displayInfo("Raghu", 25, true)
// }
// function displayInfo(user, age, isMarried) {
//   console.log(user)
//   console.log(age)
//   console.log(isMarried)
// }
// collectInfo("Raghu", 25, true, displayInfo)

//@Example 2:
// const add = (a, b) => a + b
// const sub = (a, b) => a - b
// const mul = (a, b) => a * b
// const div = (a, b) => a / b
// const calculator = (a,b,fn) => {
//   return fn(a,b) //add(10,20) //30
// }
// console.log(calculator(10,20,add))
// console.log(calculator(10,20,sub))
// console.log(calculator(10,20,mul))
// console.log(calculator(10,20,div))

//Note: The function which is passed as an argument to hof is called as callback function

//* ii)Function should return another function.

//$Example 1:
function outer() {
  console.log("Outer Function Executed");
  return function inner() {
    console.log("Inner Function Executed");
  }
}
//#1st Way of executing
let result = outer()
result()
//#2nd Way of executing (Currying)
outer()()

//$Example 2:
let qspiders = () => {
  let trainer = "Monty";
  return () => {
    let subject = "Python"
    return () => {
      let durationInDays = 90
      return () => {
        console.log("I am "+trainer+" i teach "+subject+" in"+durationInDays+" days")
      }
    }
  }
}
//#1st Way of executing
let step1 = qspiders()
let step2 = step1()
let step3 = step2()
step3()

//#2nd Way of executing (Currying)
qspiders()()()()

//$Example 3:
function student(user) {
  return function (age) {
    return () => {
      console.log("Myself "+user+" I am "+age+" years old")
    }
  }
}
//#1st Way of executing
let s1 = student("Raghu")
let s2 = s1(25)
s2()

//#2nd Way of executing (Currying)
student("Raghu")(25)()
