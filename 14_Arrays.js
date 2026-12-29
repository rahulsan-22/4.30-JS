//!Arrays:
// are special objects used to store multiple values into a single variable.
// can store different datatypes.
// are mutable (once created can be modified).
// are dynamic in size (Array length is not fixed).

//!Creation of an array

//*1)Array Literal
// let students = ["Raghu", "Shyam", "Muneer", "Shashank"];
// console.log(students) //['Raghu', 'Shyam', 'Muneer', 'Shashank']
// console.log(typeof students) //object

//*2)Array Constructor
// let random = new Array("Hello", 35, false, null);
// console.log(random) //['Hello', 35, false, null]
// console.log(typeof random) //object

//!Accessing the elements of an array
// using indexing
// index values always starts from zero.
// if the index value is equal to or greater than length it returns undefined.
// [] doesnt support negative indexing.
// let snacks = ["Samosa", "Fries", "Pizza", "Pakoda", "Manchuria"];
// console.log(snacks[0]) //Samosa
// console.log(snacks[3]) //Pakoda
// console.log(snacks[5]) //undefined
// console.log(snacks[-1]) //undefined

//!Length
// is a property which determines the total number of elements present in an array.
// console.log(snacks.length) //5
// console.log(snacks[snacks.length - 1]) //Manchuria
// console.log(snacks[snacks.length - 2]) //Pakoda

//!Mutable
// Once created can be modified
// let colors = ['Red', "Green", "Black", "Yellow"]
// console.log(colors) //['Red', 'Green', 'Black', 'Yellow']
// colors[2] = "Blue";
// console.log(colors) //['Red', 'Green', 'Blue', 'Yellow']

//!Basic Methods
// let lunchItems = ["Biryani", "Pulav"]
// console.log(lunchItems)

//*1)push() -- adds the elements at the end of an array
// lunchItems.push("BagaraRice", "SambarRice")
// console.log(lunchItems) //['Biryani', 'Pulav', 'BagaraRice', 'SambarRice']

//*2)pop() -- removes the last element of an array
// lunchItems.pop()
// console.log(lunchItems) //['Biryani', 'Pulav', 'BagaraRice']

//*3)unshift() -- adds the elememts at the starting of an array
// lunchItems.unshift("KodiKura", "ButterNaaN")
// console.log(lunchItems) //['KodiKura', 'ButterNaaN', 'Biryani', 'Pulav', 'BagaraRice']

//*4)shift()  -- removes the first element of an array
// lunchItems.shift()
// console.log(lunchItems) //['ButterNaaN', 'Biryani', 'Pulav', 'BagaraRice']

//!Methods

//*1)Array.isArray()
// checks weather the given value is an array or not.
// if it is an array returns true else returns false.
// console.log(Array.isArray("Hello")) //false
// console.log(Array.isArray(["Hello"])) //true
// console.log(Array.isArray({})) //false
// console.log(Array.isArray([])) //true

//*2)toString()
// converts the given array into string
// let subjects = ["Html", "Css", "Js"]
// console.log(subjects.toString()) //Html,Css,Js
// console.log(typeof subjects.toString()) //string

//*3)concat()
// combines one or more array into new array
// let java = ["Pavan", "Praveen", "Ajit"];
// let python = ["Monty", "Deva", "Neeha"];
// console.log(java.concat(python)) //['Pavan', 'Praveen', 'Ajit', 'Monty', 'Deva', 'Neeha']
// console.log(python.concat("Rahul", "Gayatri", java)) //['Monty', 'Deva', 'Neeha', 'Rahul', 'Gayatri', 'Pavan', 'Praveen', 'Ajit']

//*4)join(separtor)
// combines array elements with the separator in between.
// output will be in the form of string
// let couple = ["Raghu", "KayaduLohar", "Shyam"];
// console.log(couple.join("💘")) //Raghu💘KayaduLohar💘Shyam
// console.log(couple.join("-")) //Raghu-KayaduLohar-Shyam
// console.log(couple.join(" ")) //Raghu KayaduLohar Shyam

//*5)reverse()
// reverses the given array
// let movies = ["Kobbarimatta", "Salaar", "Mirchi"];
// console.log(movies.reverse()) //['Mirchi', 'Salaar', 'Kobbarimatta']

//*6)includes(searchElement,startIndex)
// checks weather the element is present or not in the given original array.
// if present return true else returns false.
// Supports negative indexing.
// let heros = ["Raghu", "Pavan", "Monty", "Deva", "Karthik"];
// console.log(heros.includes("Raghu")) //true
// console.log(heros.includes("Rahul")) //false
// console.log(heros.includes("Monty",1)) //true
// console.log(heros.includes("Monty", 3)) //false
// console.log(heros.includes("Deva",-2)) //true
// console.log(heros.includes("Deva", -1)) //false

//*7)indexOf()
// returns the index of the first occurence of the matching element from the original array
// if element is present it returns index else returns -1.
// Supports negative indexing.
// let sports = ["Cricket", "Hockey", "Cricket", "Football", "Tennis"]
// console.log(sports.indexOf("Cricket")) //0
// console.log(sports.indexOf("Badminton")) //-1
// console.log(sports.indexOf("Cricket",1)) //2
// console.log(sports.indexOf("Cricket",4)) //-1
// console.log(sports.indexOf("Cricket",-4)) //2
// console.log(sports.indexOf("Cricket",-10)) //0

//*8)slice(startIndex,endIndex)
// extracts a protion of an array and returns a new array.
// startIndex is included whereas endIndex is excluded.
// supports negative indexing.
// if startIndex is greater than endIndex it returns []
// let beach = ["Rock", "Paradise", "Om", "Baga", "Marina"]
// console.log(beach.slice(2, 4)) //['Om', 'Baga']
// console.log(beach.slice(1, 2)) //['Paradise']
// console.log(beach.slice(3)) //['Baga', 'Marina']
// console.log(beach.slice(-4, -1)) //['Paradise', 'Om', 'Baga']
// console.log(beach.slice(-5, 4)) //['Rock', 'Paradise', 'Om', 'Baga']
// console.log(beach.slice(0, 0)) //[]
// console.log(beach.slice(3, 0)) //[]

//*9)splice(startIndex,deleteCount,elementsToBeAdded)
// used to modify the elements of an array
// in simple words it can add,delete and update the elements of an array.
// supports negative indexing
// modifies original array

let superHero = ["Spiderman", "Shaktiman"]
console.log(superHero) //['Spiderman', 'Shaktiman']

//@Adding
superHero.splice(1, 0, "IronMan", "Thor")
console.log(superHero) //['Spiderman', 'IronMan', 'Thor', 'Shaktiman']

//@Delete
superHero.splice(0, 2)
console.log(superHero) //['Thor', 'Shaktiman']

//@Update
superHero.splice(1, 1, "Batman")
console.log(superHero) // ['Thor', 'Batman']

//@Negative Indexing
superHero.splice(-2, 1, "Superman", "Hulk", "AquaMan")
console.log(superHero) //['Superman', 'Hulk', 'AquaMan', 'Batman']

//@Extra
superHero.splice(1, 10, "Hanuman")
console.log(superHero) //['Superman', 'Hanuman']



