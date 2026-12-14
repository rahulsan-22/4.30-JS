//!Decision Statements
// used to make decisions
// control the flow of execution based on a condition
// helps to execute different blocks of code based on the condition weather it is true or false.

//! 1)IF
// executes a block of code only if the condition is true.
//*Example 1:
let area = "malakpet";
if (area === "dilsukhnagar") {
  console.log("Neeku dum unte na " + area + " ki ra")
}
//! 2)IF-ELSE
// executes one block if the condition is true and executes another block if the condition is false
//*Example 1 :
if (area === "dilsukhnagar") {
  console.log("Neeku dum unte na " + area + " ki ra")
} else {
  console.log("Lets compromise")
}
// *Example 2:
let num = 10;
if (num % 2 === 0) {
  console.log(num + " is a Even number")
} else {
  console.log(num + " is a Odd number")
}
//! 3)ELSE IF
// used when you need to check for multiple conditions
let amount = 50;
if (amount > 400) {
  console.log("Have Pista House Biryani")
} else if (amount > 300 && amount <= 400) {
  console.log("Have Bawarchi Biryani")
} else if (amount > 200 && amount <= 300) {
  console.log("Have Mehfil Biryani")
} else if (amount > 100 && amount <= 200) {
  console.log("Have Sai Krupa Biryani")
} else {
  console.log("Mooskoni hostel lo tinesi paduko")
}

//! 4)NESTED IF
// writing one if statment inside another
let jsClassThere = false;
let sirCame = true;
if (jsClassThere) {
  if (sirCame) {
    console.log("Attend Class")
  }
}

//! 5)SWITCH CASE

//*Example 1:
let trainer = "Rahul";
switch (trainer) {
  case "Pavan": console.log("Core Java Trainer");
    break;
  case "Monty": console.log("Python Trainer");
    break;
  case "Deva": console.log("Programming Trainer")
    break;
  default: console.log("Not a popular one");
}

//*Example 2:
let amount = 250;
switch (true) {
  case (amount > 400): {
    console.log("Have Pista House Biryani")
    break;
  } case (amount > 300 && amount <= 400): {
    console.log("Have Bawarchi Biryani");
    break;
  } case (amount > 200 && amount <= 300): {
    console.log("Have Mehfil Biryani")
    break;
  } case (amount > 100 && amount <= 200): {
    console.log("Have Sai Krupa Biryani")
    break;
  } default: {
    console.log("Mooskoni hostel lo tinesi paduko")
  }
}
