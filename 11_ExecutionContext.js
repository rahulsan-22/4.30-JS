//! Execution Context:
// is a area/region where our js code is executed.
// contains variable declarations,function declarations,scope chains ...
// When does execution context gets created :
// i)Global or top level code executes.
// ii)Functions are invoked.

//! Types
// 1)Global Execution Context(GEC) - Global or top level code executes
// 2)Function Execution Context(FEC) - Functions are invoked

//! Phases
// Each Execution Context runs in two phases -
// 1)Memory Creation Phase
// 2)Code Execution Phase

//! 1)Memory Creation Phase
// Memory allocation will be done for variables and functions and intialized with their default values.
// Default values:
// var - undefined
// let - value unavailable
// const - value unavailable
// Function Declaration - Entire Function
// Function Expression using var - undefined
// Function Expression using let - value unavailable
// Function Expression using const - value unavailable

//! 2)Code Execution Phase
// Code executes line by line.
// Variables get their actual values.
// Function gets invoked.
// Function Execution Context gets created whenever function is invoked

//!Example 1:
// console.log("Start");
// var a = 10;
// function demo() {
//   let b = 20;
//   const c = 30;
//   console.log(a + b + c);
// }
// demo()
// console.log("End");

//!Example 2:
console.log("Start");
function one() {
  var name1 = "Monty";
  console.log(name1);
}
let two = function () {
  let name2 = "Pavan";
  console.log(name2);
}
const three = () => {
  const name3 = "Ajit";
  console.log(name3);
}
three()
two()
one()
console.log("End");