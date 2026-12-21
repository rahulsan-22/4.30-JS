//!Hoisting
// is a default mechanism in which the declarations of variables and functions are moved to the top of thier scope.

//!Variables
// function demo() {
//   console.log("Start");
//   var a = 10;
//   let b = 20;
//   const c = 30;
//   console.log("End");
// }
// demo()

//! var keyword
//* Hoisting is done
//* Value : undefined
//* Accessing before declaration : Possible
// function demo1() {
//   console.log("Start");
//   console.log(snacks);
//   var snacks = "Punugulu";
//   console.log("End");
// }
// demo1()

//! let keyword
//* Hoisting is done
//* Value : value unavailable
//* Accessing before declaration : Not Possible (TDZ)
// function demo2() {
//   console.log("Start");
//   console.log(qty);
//   let qty = 12;
//   console.log("End");
// }
// demo2()

//! const keyword
//* Hoisting is done
//* Value : value unavailable
//* Accessing before declaration : Not Possible (TDZ)
// function demo3() {
//   console.log("Start");
//   console.log(price);
//   const price = 30;
//   console.log("End");
// }
// demo3()

//!TDZ (Temporal Dead Zone):
// It is the time duration between the creation of a variable and its initialization.
// Only the variables declared with let and const keywords fall into TDZ.

//!Functions

//!Function Declaration
//* Hoisting is done
//* Value : Entire function
//* Accessing before declaration : Possible
console.log("Start");
remo1()
function remo1() {
  console.log("Remo Raghu")
}
console.log("End")

//!Function Expression

//!var keyword
//* Hoisting is done
//* Value : undefined
//* Accessing before declaration : Not Possible
console.log("Start")
remo2() //undefined()
var remo2 = () => {
  console.log("Racer Raghu")
}
console.log("End")

//!let keyword
//* Hoisting is done
//* Value : value unavailable
//* Accessing before declaration : Not Possible
console.log("Start")
remo3()
let remo3 = () => {
  console.log("Rider Raghu")
}
console.log("End")

//!const keyword
//* Hoisting is done
//* Value : value unavailable
//* Accessing before declaration : Not Possible
console.log("Start")
remo4() 
const remo4 = () => {
  console.log("Runner Raghu")
}
console.log("End")