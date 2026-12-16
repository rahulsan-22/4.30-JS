//!Loops
// are used to repeatedly execute a block of code until the condition is false.

//!1)for loop
// for (let i = 1; i <= 3; i++){
//   document.writeln("<h1>Marry me Vijay 🥳</h1>")
// }

//!2)while loop
// let j = 1;
// while (j <= 5) {
//   console.log("Keep on trying...")
//   j++;
// }

//!3)do-while loop
let k = 1;
do {
  console.log("Late comers should entertain the class")
  k++
}while(k<=0)

//!4)for-in loop
// it is used to itterate over the keys of an object.
const biscuit = {
  name: "Jim-Jam",
  price: 10,
  qty: 6,
  shape:"circle"
}
for (const keys in biscuit) {
  console.log(keys)
  console.log(biscuit[keys])
}

//!5)for-of loop
// it is used to itterate over the values of string and array.
let str = "Hii";
let arr = ["Mimickry", "Singing", "Dancing"];

for (let character of str) {
  console.log(character)
}

for (let element of arr) {
  console.log(element)
}