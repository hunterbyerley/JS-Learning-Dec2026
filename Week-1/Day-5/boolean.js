/* What is a Boolean?

Boolean Logic

A Boolean is simply a data type that can have one of two possible values: true or false. It is often used in programming to represent conditions, flags, or binary states. In many programming languages, Boolean values are used in control flow statements such as if-else conditions, loops, and logical operations.

AND = A logical operator that returns true if both operands are true; otherwise, it returns false.
Everything must be true for the AND operator to return true.

OR = A logical operator that returns true if at least one of the operands is true; otherwise, it returns false.
Anything can be true for the OR operator to return true. All must be false for the OR operator to return false.

NOT = A logical operator that inverts the value of a Boolean expression. If the expression is true, NOT will return false, and if the expression is false, NOT will return true.
Reverse the value of a Boolean expression using the NOT operator.

*/

// true or false
{
  5 > 3; // true
  10 < 2; // false
}

// AND Operator (&&)
{
  let age = 20;
  let hasID = true;

  if (age >= 18 && hasID === true) {
    console.log("Allowed in");
  }

  // true && true → true
  // false && true → false
  // true && false → false
}

// OR Operator (||)
{
  let isAdmin = false;
  let isOwner = true;

  if (isAdmin || isOwner) {
    console.log("Access granted");
  }

  // true || false → true
  // false || true → true
  // false || false → false
}

// NOT Operator (!)
{
  let darkMode = false;

  if (!darkMode) {
    console.log("Light mode active");
  }

  // !true → false
  // !false → true
}


