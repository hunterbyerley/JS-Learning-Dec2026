// Developer: Hunter Byerley
// Function of JavaScript - Day 3

/*
The normal way to define a function in JavaScript is by using the function keyword followed by the function name and parentheses ().

The code block inside the curly braces {} contains the statements that define the function's behavior. Parentheses () are used to enclose the arguments when calling a function. 

If a function does not require any arguments, you still need to include the parentheses when calling it. 

To call a function, you simply use the function name followed by parentheses (). If the function requires arguments, you pass them inside the parentheses.
*/

//Example of Function (simple)
//argument "String"
function greet(name) {
  console.log("Hello, " + name + "!");
}
greet("Chris");

function currency(money) {
  console.log("$" + money + " USD ");
}
currency(3.99);

/*
Functions can take parameters and return values.
Parameters are inputs to the function, and the return value is the output of the function.
*/
//Example of Parameters are Return values.

function add(a, b) {
  return a + b; //When you use a RETURN statement, you need to use console.log(*call function inside*).
}

//Mixed Data Types (Don't Mix)
function fullName(first, last) {
  return first + " " + last;
}

console.log(add(7, 8));

console.log(fullName("Buddy", "Love"));

/*
Arguments are the actual values passed to the function when it is called
*/

function section(name) {
  console.log("Good Morning, " + name + "!");
}
section("Bravo");

/* Difference between Parameters and Arguments are the Location in which it is used.

Parameters are used in the creation part of the function itself i.e function person(name) {}. // Name = Parameter

Arguments are used when the function is being called and requires the user to input a VALUE for the parameter (see next line)
i.e. console.log(person("John")); & person("John"); //Which "John" would be the Argument and used to plug into the parameter inside the function.
*/

function pemdas(a, b, c, d) {
  //function scope that we can call on a global scope level.
  //Exponents
  function exp(a, b) {
    return a ** b;
  }
  function add(c) {
    return exp(a, b) + c;
  }
  function sub(d) {
    return add(c) - d;
  }

  console.log(sub(d));
  return sub(d);
}

//pemdas(23, 2, 16, 2);

function check() {
  console.log(pemdas(23, 2, 16, 2));
}
check();

//Function Expression
// A Function Expression creates a function and stores it in a variable.
//Function that uses expressions   Use of operators to perform equations
//Example.
const multiply = function (a, b) {
  return a * b;
};

console.log(multiply(2, 2));
//Arrow Functions
// A Arrow Function is a shorter way to write a function expression. => = Function Expression.

const divide = (b, d) => {
  return b / d;
};

console.log(divide(6, 3));

/*
As a quick comparison, const multiply = function (a, b) {....}

and

const multiply = (a, b) => {...} both store a function in a variable.
*/
