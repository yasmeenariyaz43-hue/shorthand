// --- Part a) Create variables and print using template literals ---
const username = 'Alice';
const course = 'JavaScript Basics';
console.log(`Hello, welcome to the ${course}! My name is ${username}.`);


// --- Part b) Convert object to shorthand syntax ---
const name = "Sam";
const age = 21;

const student = {
  name,
  age,
  greet() {
    console.log("Hello");
  }
};



// --- Part c) Create an arrow function shorthand for returning a full name ---
const getFullName = (first, last) => `${first} ${last}`;

