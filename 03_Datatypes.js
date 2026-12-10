//!Primitive Types

//!1)Number
// let price = 25;
// let discount = 2.5;
// let bankBalance = 9876543210;
// console.log(price, discount, bankBalance); //25 2.5 9876543210
// console.log(typeof price); //number
// console.log(typeof discount); //number
// console.log(typeof bankBalance); //number

//!2)String "" '' ``
// let hero = "Raghu";
// let firstLetter = 'R';
// let girlFriendName = `Kayadu Lohar`;
// console.log(hero, firstLetter, girlFriendName); //Raghu R Kayadu Lohar
// console.log(typeof hero); //string
// console.log(typeof firstLetter); //string
// console.log(typeof girlFriendName); //string

//!3)Boolean
// let understandingSubject = true;
// let feelingSleepy = false;
// console.log(understandingSubject, feelingSleepy); //true false
// console.log(typeof understandingSubject); //boolean
// console.log(typeof feelingSleepy); //boolean

//!4)Undefined -- absence of a value for a variable / unintialized variable
// let brand;
// console.log(brand); //undefined
// console.log(typeof brand); //undefined

//!5)Null -- intentional absence of a value for a variable
// let bottle = null;
// console.log(bottle); //null
// console.log(typeof bottle); //object (historical bug from JavaScript’s first implementation in 1995.)

//!6)BigInt
// let largeValue = 12345678901234567890n
// console.log(largeValue) //12345678901234567890n
// console.log(typeof largeValue) //bigint

//!7)Symbol
// let pythonTrainer = Symbol("Monty");
// let modelOfQspiders = Symbol("Monty");
// console.log(pythonTrainer == modelOfQspiders) //false
// console.log(pythonTrainer) //Symbol(Monty)
// console.log(typeof pythonTrainer) //symbol


//!NON-PRIMITIVE DATATYPES

//!1)Array
let snacks = ["Samosa", "PaniPuri", "Fries"];
let user = ["Raghu", 25, true];
console.log(snacks) //['Samosa', 'PaniPuri', 'Fries']
console.log(typeof snacks) //object (special type of objects)
console.log(user) //['Raghu', 25, true]
console.log(typeof user) //object (special type of objects)

//!2)Object
let biryani = {
  title: "Chicken",
  type: "Fry Piece",
  price: 250
}
console.log(biryani) //{title: 'Chicken', type: 'Fry Piece', price: 250}
console.log(typeof biryani) //object

//!3)Function
function greet() {
  console.log("Namaste 🥳")
}
greet()
greet()
greet()
console.log(typeof greet) //function