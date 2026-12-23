//! var vs let vs const

//! var
// Scope: Global,Local
// Hoisted : Yes
// Value Initialised : undefined
// TDZ : No
// Can Redeclare : Yes
// Can ReInitialize : Yes
// Must Initialize before declaration : No
// window : Yes
// Introduced : ES5

//! let
// Scope: Script,Block
// Hoisted : Yes
// Value Initialised : value unavailable
// TDZ : Yes
// Can Redeclare : No
// Can ReInitialize : Yes
// Must Initialize before declaration : No
// window : No
// Introduced : ES6

//! const
// Scope: Script,Block
// Hoisted : Yes
// Value Initialised : value unavailable
// TDZ : Yes
// Can Redeclare : No
// Can ReInitialize : No
// Must Initialize while declaration : Yes
// window : No
// Introduced : ES6

//!Re-declaration

//*var
// var snacks = "Samosa";
// var snacks = "PaniPuri";
// console.log(snacks); //PaniPuri

//*let
// let qty = 10;
// let qty = 30;
// console.log(qty); //Uncaught SyntaxError: Identifier 'qty' has already been declared

//*const
// const price = 40;
// const price = 10;
// console.log(price); //Uncaught SyntaxError: Identifier 'price' has already been declared

//! Re-Intialization

//*var
// var trainer = "Monty";
// trainer = "Pavan";
// console.log(trainer); //Pavan

//*let
// let subject = "Python";
// subject = "Core Java";
// console.log(subject); //Core Java

//*const
// const duration = 90;
// duration = 45;
// console.log(duration); //Uncaught TypeError: Assignment to constant variable.

//! Must Initialize while declaration

//*var
var metro;
console.log(metro); //undefined

//*let
let bakery;
console.log(bakery); //undefined

//*const
const sweet;
console.log(sweet); //Uncaught SyntaxError: Missing initializer in const declaration 

