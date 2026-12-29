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
// let trainer = "Monty";
// console.log(trainer.toLowerCase()) //monty

//!2)toUpperCase()
// let subject = "Python";
// console.log(subject.toUpperCase()) //PYTHON

//!3)trim()
// let famousPersons = "   Raghu   Shyam  "
// console.log(famousPersons.trim()) //Raghu   Shyam

//!4)at(index)
//@ Returns the character present at the given index.
//@ Supports Negative Indexing.
// let snacks = "Samosa";
// console.log(snacks.at(2)) //m
// console.log(snacks.at(-1)) //a
// console.log(snacks.at(6)) //undefined

//!5)slice(startIndex,endIndex)
//@ extracts portion of a string and returns a new string.
//@ extraction always takes place from left to right side.
//@ startIndex is included whereas endIndex is excluded.
//@ Negative index values are supported.
//@ If startIndex is greater than endIndex it returns empty string("").
// let icecream = "Butter scotch"
// console.log(icecream.slice(0, 8)) //Butter s
// console.log(icecream.slice(5, 10)) //r sco
// console.log(icecream.slice(10)) //tch
// console.log(icecream.slice(-5)) //cotch
// console.log(icecream.slice(1, 1)) //""
// console.log(icecream.slice(-7, 10)) // sco
// console.log(icecream.slice(10, -7)) //""
// console.log(icecream.slice(5, 2)) //""

//!6)substring(startIndex,endIndex)
//@ extracts portion of a string and returns a new string.
//@ extraction always takes place from left to right side.
//@ startIndex is included whereas endIndex is excluded.
//@ Negative index values are converted to zero.
//@ If startIndex is greater than endIndex it swaps the index.
// icecream = "Butter scotch"
// console.log(icecream.substring(0, 8)) //Butter s
// console.log(icecream.substring(5, 10)) //r sco
// console.log(icecream.substring(10)) //tch
// console.log(icecream.substring(-5)) //Butter scotch
// console.log(icecream.substring(1, 1)) //""
// console.log(icecream.substring(-7, 10)) //Butter sco
// console.log(icecream.substring(10, -7)) //Butter sco
// console.log(icecream.substring(5, 2)) //tte

//!7)replace(oldString,newString)
//@ it replaces only the first occurence of the oldString with a newString
//@ replaceAll() - replaces all the occurences of the oldString with a newString.
// let something = "I HATE MYSELF I HATE MYSELF";
// console.log(something.replace("HATE","LOVE")) //I LOVE MYSELF I HATE MYSELF
// console.log(something.replaceAll("HATE","LOVE")) //I LOVE MYSELF I LOVE MYSELF

//!8)includes(searchString,startIndex)
// checks wheather the searchString is present in the given original string or not.
// returns true if the string is present else returns false.
// negative index is converted to zero.
// let str8 = "Jim Jam";
// console.log(str8.includes("J")) //true
// console.log(str8.includes("r")) //false
// console.log(str8.includes("Ja")) //true
// console.log(str8.includes("Jai")) //false
// console.log(str8.includes("Jim", 0)) //true
// console.log(str8.includes("Jim", 2)) //false
// console.log(str8.includes("Jim", -100)) //true

//!9)indexOf(searchString,startIndex)
// returns the index of the first occurence of the searchValue
// returns index if the string is present else returns -1.
// negative index is converted to zero.
// str8 = "Jim Jam";
// console.log(str8.indexOf("J")) //0
// console.log(str8.indexOf("r")) //-1
// console.log(str8.indexOf("Ja")) //4
// console.log(str8.indexOf("Jai")) //-1
// console.log(str8.indexOf("Jim", 0)) //0
// console.log(str8.indexOf("Jim", 2)) //-1
// console.log(str8.indexOf("Jim", -100)) //0

//!10)split(separator)
// divides the string based on the separator and returns the ouput in the form of array.
// let str10 = "Raghu Shyam"
// console.log(str10.split(" ")) //["Raghu","Shyam"]
// console.log(str10.split("h")) //["Rag","u S","yam"]
// console.log(str10.split("a")) //["R","ghu Shy","m"]

//!11)startsWith(searchValue,startIndex)
// checks weather the original strings starts with the searchValue or not
// if it starts with the searchValue it returns true else returns false.
// negative index is converted to zero.
// let str11 = "Sravanthi - Never give up";
// console.log(str11.startsWith("S")) //true
// console.log(str11.startsWith("Sri")) //false
// console.log(str11.startsWith("Sra",0)) //true
// console.log(str11.startsWith("Sra",5)) //false
// console.log(str11.startsWith("nthi",5)) //true
// console.log(str11.startsWith("S", -100)) //true

//!12)endsWith(searchValue,length)
// checks weather the original string ends with the searchValue or not
// if it ends with the searchValue it returns true else returns false.
// negative index is converted to zero.
// str11 = "Sravanthi - Never give up";
// console.log(str11.endsWith("up")) //true
// console.log(str11.endsWith("down")) //false
// console.log(str11.endsWith("give",22)) //true
// console.log(str11.endsWith("give",15)) //false
// console.log(str11.endsWith("give",-100)) //false
// console.log(str11.endsWith("",-100)) //true