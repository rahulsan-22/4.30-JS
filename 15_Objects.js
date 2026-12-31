//!Objects
// are non-primitive types that allows to store the data in the form of key-value pairs.
// the combination of key-value pair is known as property.
// can store different datatypes.
// are mutable (Once created can be modified).
// are dynamic in size.
// are used to represent real-world entity.

//!Creation of Object

//*@1)Object Literal
let bioData1 = {
  name: "Raghu",
  age: 22,
  isEmployee: false,
  hasAttitude: undefined,
  hasExGirlfriends: null,
  skills: ["Singer", "Gym Rat", "Racer"],
  fun: () => {
    console.log("Kayadu Lohar Husband")
  },
  address: {
    place: "New Market",
    pincode: 500025
  }
}
console.log(bioData1)
console.log(typeof bioData1)

//@2)Object Constructor
let bioData2 = new Object()
bioData2.name = "Monty",
bioData2.age = 30,
bioData2.isEmployee = true,
bioData2.hasAttitude = undefined,
bioData2.hasExGirlfriends = null,
bioData2.skills = ["Singer", "Gym Rat", "Dancer"],
bioData2.fun = () => {
    console.log("Many Girls Dream Husband")
  }
bioData2.address = {
  place: "New Market",
  pincode: 500025
}
console.log(bioData2)
console.log(typeof bioData2)

//!Accessing the properties of an object

//@1)Dot Notation
console.log(bioData1.name) 
console.log(bioData1.skills)
bioData1.fun()
console.log(bioData1.address.place)

//@2)Box/Bracket Notation
console.log(bioData1["name"]) 
console.log(bioData1["skills"])
bioData1["fun"]()
console.log(bioData1['address']['place'])
