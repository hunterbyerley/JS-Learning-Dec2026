/* 
Developer: Hunter Byerley   
(Multi-line comment)
 */

// (Single-line comment) Day-2 Variables

/* In Javascript, variables are used to store data values. You can declare variables using var,let, or const.
 ** let ** let is used to declare variables that have a block scope. let can be reassigned within its block scope. An example of this would be */

let myVariable = 10;
myVariable = 20; //This is allowed.

// Explain why? This is a changeable variable that I can insert different values as I code.

/* 
** const = constant **
const is used to declare variables that have a block scope and cannot be reassigned.
const is preferred when you want to create a variable that should not be reassigned.
const can be reassigned only if it is an object or array, but the reference itself cannot be changed.
*/

// A example of this is:

// using const in a Array
const myArray = [1, 2, 3]; //A array has brackets.
// index: 0 1 2 ...
myArray.push(4); //This is Allowed //   .push allows you to insert a new value into the end of the array.
//myArray = [5, 6, 7]; //This will throw a error... Why?
// It will display this error in the terminal output: TypeError: Assignment to constant variable.

//using const in a basic variable

const HRPlatoon = 23;

//const HRPlatoon = 12; //This will always result in a error, due to the conditions of const not allowing to be reassigned (declared again).

// A const declares a variable the same way as let, but it does not allow you to reassign it to another value

/*
var is used to declare variables that have a function scope or global scope if declared outside a function.
var is deprecated in modern JavaScript in favor of let and const.
The reason is the var can lead to unexpected behavior due to is function/global scope.
*/

// A example of this would be:
var myVar = 30;
myVar = 22; //This is allowed. But why? // We are able to reassign using var.
currentYear = 2026;

// Variable declaration examples:
var name = "John"; // Global scope being used.
var name2 = ["John", "Chris", "Mike", "Sam", "Brandon", "Buddy"]; // 6 Individuals, index of 5 (counting 0,1,2,3,4,5)
let age = 35; // Block scope being used.
const country = "USA"; // Block Scope, with constant (const) Value.

function Access() {
  Access = myVar - currentYear;
  console.log(Access);
}

function nameVerify() {
  verification = name2(user.input); // user.input is only (0-5) use index as ID#.
  console.log(nameVerify);
}
