//!Strings
// are sequence of characters used to represent textual data in js.
// are enclosed in Single Quotes(''),Double Quotes("") or BackTicks(``).
// are immutable (once created cannot be changed).

//!Creation of String

//@1)Using Single Quotes ('')
// let trainer = 'Monty';
// console.log(trainer);
// console.log(typeof trainer);

//@2)Using Double Quotes("")
// let subject = "Python";
// console.log(subject);
// console.log(typeof subject);

//@3)Using BackTicks(``)
// ES6 (2015)
// also known as Template Strings
// supports interpolation and multi-line string
// let duration = `90`;
// console.log(duration);
// console.log(typeof duration);

//*Advantages of BackTicks

//$1)Supports Interpolation using ${}
// Interpolation is a way of rendering expressions inside string
// console.log(`My name is ${trainer} and i teach ${subject} in ${duration - 5} days`)

//$2)Supports Multi-line String
// console.log(`
// H
// i
// `)

//!Accessing the characters of a string
// we use concept of indexing.
// index values always starts from 0.
// Negative indexing is not directly supported.
// If the index value is equal to length or greater then it returns undefined.
// let greet = "Hai"
// console.log(greet[0]) //H
// console.log(greet[2]) //i
// console.log(greet[-1]) //undefined
// console.log(greet[3]) //undefined

//!Length
// is a property to determine total number of characters present in a string
// console.log(greet.length) //3
// console.log(greet[greet.length - 1]) //i
// console.log(greet[greet.length - 2]) //a

//! Immutable ?
// Strings are immutable because once created they cannot be modified.
let str = "Hi";
console.log(str); //Hi
str[1] = "a";
console.log(str); //Hi
