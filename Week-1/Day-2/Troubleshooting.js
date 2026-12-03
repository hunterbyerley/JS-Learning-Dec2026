// Developer: Hunter Byerley
// Scenario: A developer is trying to print the value of num3, but the console displays an error.

//Troubleshoot this code:

let num1 = 10; ///Global Scope
let num2 = 20; ///Global Scope
let num3 = 30; ///Added to fix code.
{
  //let num3 = 30; ///Local Scope..... Moved to Global variable
  console.log(num1);
  console.log(num2);
}

console.log(num3); ///num3 error is ReferenceError: num3 is not defined.

/* Questions:

Why does console.log(num3) produce an error?
    Because let num3 = 30 is a Local Cope. The console.log(num3) is outside the Block.

Why can num1 and num2 be accessed inside the curly-brackets?
    The num1 and num2 are Global Scopes and can be accessed from anywhere on the code.

How would you correct the code so that all three variables can be printed?
    Either by moving console.log(num3) into the block or by taking let num3 = 30 out of the block and turn it into a Global Scope.

*/

/* console.log(Explain all your logic process); 
When I ran the code num1 and num2 worked perfectly so I did not worry about those. There was a error for num3 stating that it was not defined. 
I then looked at num3 and noticed that:
    1. console.log(num3) was not getting linked to let num3 = 30, I noticed that by the num3 in (let num3 on line 10) being grayed out. 
    2. I then noticed that let num3 was inside a block and console.log(num3) was a Global Scope, Global cannot call any variables that are inside a block.
*/
