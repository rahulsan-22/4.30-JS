//!Closures:
// A Closure is a function that remembers and can access variables from its outer scope(lexical scope) even after the outer function has finished executing.
// In simple words:
// A closure allows an inner function to access the variables of its parent function even after the parent function is completed.
  
//!Example 1:
// console.log("Start");
// var a = 10;
// function outer() {
//   let b = 20;
//   const c = 30;
//   function inner() {
//     var d = 40;
//     console.log(a + b + d);
//   }
//   inner()
// }
// outer()
// console.log("End");

//!Example 2:
console.log("Start")
function counter() {
  let count = 0;
  return function () {
    count++;
    console.log(count);
  };
}
const increment = counter();
increment();
increment();
console.log("End")