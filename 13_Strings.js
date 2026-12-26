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
// let str = "Hi";
// console.log(str); //Hi
// str[1] = "a";
// console.log(str); //Hi

//!Methods

//!1)toLowerCase()
let trainer = "Monty";
console.log(trainer.toLowerCase()) //monty

//!2)toUpperCase()
let subject = "Python";
console.log(subject.toUpperCase()) //PYTHON

//!3)trim()
let famousPersons = "   Raghu   Shyam  "
console.log(famousPersons.trim()) //Raghu   Shyam

//!4)at(index)
//@ Returns the character present at the given index.
//@ Supports Negative Indexing.
let snacks = "Samosa";
console.log(snacks.at(2)) //m
console.log(snacks.at(-1)) //a
console.log(snacks.at(6)) //undefined

//!5)slice(startIndex,endIndex)
//@ extracts portion of a string and returns a new string.
//@ extraction always takes place from left to right side.
//@ startIndex is included whereas endIndex is excluded.
//@ Negative index values are supported.
//@ If startIndex is greater than endIndex it returns empty string("").
let icecream = "Butter scotch"
console.log(icecream.slice(0, 8)) //Butter s
console.log(icecream.slice(5, 10)) //r sco
console.log(icecream.slice(10)) //tch
console.log(icecream.slice(-5)) //cotch
console.log(icecream.slice(1, 1)) //""
console.log(icecream.slice(-7, 10)) // sco
console.log(icecream.slice(10, -7)) //""
console.log(icecream.slice(5, 2)) //""

//!6)substring(startIndex,endIndex)
//@ extracts portion of a string and returns a new string.
//@ extraction always takes place from left to right side.
//@ startIndex is included whereas endIndex is excluded.
//@ Negative index values are converted to zero.
//@ If startIndex is greater than endIndex it swaps the index.
icecream = "Butter scotch"
console.log(icecream.substring(0, 8)) //Butter s
console.log(icecream.substring(5, 10)) //r sco
console.log(icecream.substring(10)) //tch
console.log(icecream.substring(-5)) //Butter scotch
console.log(icecream.substring(1, 1)) //""
console.log(icecream.substring(-7, 10)) //Butter sco
console.log(icecream.substring(10, -7)) //Butter sco
console.log(icecream.substring(5, 2)) //tte

//!7)replace(oldString,newString)
//@ it replaces only the first occurence of the oldString with a newString
//@ replaceAll() - replaces all the occurences of the oldString with a newString.
let something = "I HATE MYSELF I HATE MYSELF";
console.log(something.replace("HATE","LOVE")) //I LOVE MYSELF I HATE MYSELF
console.log(something.replaceAll("HATE","LOVE")) //I LOVE MYSELF I LOVE MYSELF