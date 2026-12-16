//!1)Global Scope
// var name1 = "Raghu";
// let name2 = "Sham";
// const name3 = "Bhuvitha";
//*Accessible Directly
// console.log(name1) //Raghu
// console.log(name2) //Sham
// console.log(name3) //Bhuvitha

// function demo() {
//*Accessible Inside Function
//   console.log(name1) //Raghu
//   console.log(name2) //Sham
//   console.log(name3) //Bhuvitha
// }
// demo()

//*Accessible Inside Block
// {
//   console.log(name1)
//   console.log(name2)
//   console.log(name3)
// }

//!Global vs Script
//*Only Varibles declared with var keyword are accessible through window object but script scope variables like let and const are not accessible through window object
console.log(window.name1) //Raghu
console.log(window.name2) //undefined
console.log(window.name3) //undefined