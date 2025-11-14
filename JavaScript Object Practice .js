// //Task 1: Create and Access Object Properties
//self-code

// const car = {
//   brand: "Toyota",
//   model: "Camry",
//   year: 2022,
//   color: "Blue"
// };
// for(let key in car)
// console.log(car[key])


// // Task 2: Add, Update, and Delete Properties
//self-code

// let obj={name: "kumar",age: 29};
// obj.country="India"
// obj.age=26
// delete obj.name
// console.log(obj)


// Task 3: Object with Methods
//self-code

// const calculator = {
//     add(a, b) {
//         return a + b;
//     },
//     subtract(a, b) {
//         return a - b;
//     },
//     multiply(a, b) {
//         return a * b;
//     }
// };

// console.log(calculator.add(4, 2));
// console.log(calculator.subtract(4, 2));
// console.log(calculator.multiply(4, 2));


// // Task 4: Nested Object Access
//self-code

// const student = {
//   name: "Anu",
//   grade: "A",
//   marks: {
//     math: 90,
//     english: 88,
//     science: 92
//   }
// };
// console.log(`Student Name : ${student.name}`)
// console.log(`Maths mark : ${student.marks.math}`)
// console.log(`Science mark : ${student.marks.science}`)


// // Task 5: Loop Through Object and Count Properties
//self-code

// const laptop = {
//   brand: "HP",
//   processor: "i5",
//   ram: "16GB",
//   storage: "512GB SSD"
// };

// console.log(`Property Count : ${ Object.keys(laptop).length
// }`)


//Task 6: Shallow Copy vs Deep Copy
//self-code

// const student = {
//   name: "John",
//   marks: { math: 90, science: 85 }
// };

// const copiedStudent = Object.assign({}, student);

// copiedStudent.marks.math = 100;

// console.log("Original Student:", student);
// console.log("Copied Student:", copiedStudent);


//Task 7: Merge Multiple Objects
//self-code

// const obj1 = { id: 101, name: "Alice" };
// const obj2 = { age: 25 };
// const obj3 = { country: "India", department: "IT" };
// let obj= Object.assign({...obj1, ...obj2, ...obj3})
// console.log(obj)


////Task 8: Freeze and Modify
//self-code

// const settings = {
//   theme: "dark",
//   fontSize: 14
// };
// Object.freeze(settings);
// settings.theme = "light";
// settings.mode = "compact";
// delete settings.fontSize;
// console.log(settings);


// //Task 9: Object Destructuring
//self-code

// const user = {
//   name: "Ravi",
//   age: 28,
//   address: {
//     city: "Chennai",
//     country: "India"
//   }
// };
// const{
//     name : userName,
//     age : userAge,
//     address : {
//         city, country
//     }
// }=user;
// console.log(`Name : ${userName}`)
// console.log(`Age : ${userAge}`)
// console.log(`City : ${city}`)
// console.log(`Country : ${country}`)


//Task 10: Count Nested Object Properties
//self-code

// function countProperties(obj) {
//   let count = 0;
//   for (let key in obj) {
//     count++;
//     if (typeof obj[key] === "object" && obj[key] !== null) {
//       count += countProperties(obj[key]);
//     }
//   }
//   return count;
// }
// const person = {
//   name: "Kumar",
//   details: {
//     age: 30,
//     contact: { phone: "12345", email: "test@mail.com" }
//   }
// };
// console.log("Total Properties:", countProperties(person));