//Scopes within JavaScript

//Types of Scope

//1. Global Scope ***
//Global Scope refers to variables that are accessible from anywhere in the code.
//Example:

var globalVar = "I am global";
//beginning of a Block Function
function checkGlobalScope() {
  console.log(globalVar); //accessible here
}
//End of Block Function
console.log(globalVar); // accessible here also (outside of the block function)

//2. Block Scope ***
//Block scope refers to variables that are accessible only within the block (enclosed by{}) where they are defined.
//This is typically used with **let** and **const**.
//Example

{
  let blockVar = "I am block scoped";
  console.log(blockVar); // Accessible here
}
console.log(blockVar); // Not accessible here, will throw an error in the output.

//3. Function/Local Scope
//Function scope refers to variables that are accessible only within the function or block where they are defined.
//Example:

function checkLocalScope() {
  var localVar = "I am local";
  consol.log(localVar); // Accessible here
}
console.log(localVar); // Note accessible here, will throw an error.
