/* Developer: Hunter Byerley
Concepts:
          if statements
          else-if statements

--- Conditions ---
Return either true or false

~ Comparison Operators ~

===   Strict Equal        Returns true if value AND data type are identical
!==   Strict Not Equal    Returns true if value OR data type are different
==    Loose Equal         Converts data type before comparing
!=    Loose Not Equal     Converts data type before checking if values differ
>     Greater Than        true if left is larger than right
<     Less Than           true if left is smaller than right
>=    Greater or Equal    true if left is larger or equal        
<=    Less or Equal       true if left is smaller or equal
! means NOT (ALWAYS has this meaning, never will change)



Data Type is referring to: integer, string, boolean, etc..
*/
{
  5 > 3; // true
  10 < 5; // true
  5 == "5"; // true - Loose Equal will convert string "5" to an integer before comparing
  5 === "5"; // false - With Strict Equal, since the data types are different, they are not equal
}
/*
--- "If" Statements ---
Basic Syntax:
if (condition) {
  code here runs if true
}
*/
{
  // Example
  let age = 20;
  if (age > 18) {
    console.log("Adult");
  }

  age = 12;
  if (age > 18) {
    console.log("Adult");
  }
}

/* 

--- Adding Else to If Statements ---

if (condition) {
  code that is run if condition = true
} else {
  code that is run if condition != true  
}
  */
//Example:
user = 12;
if (user > 18) {
  //If the user is 19 and over then they are a adult.
  // 18 and older would read like this... if(user is >= 18)
  console.log("Adult");
} else {
  console.log("Minor");
}
user = 18; // Minor
user1 = 12; // Minor
user2 = 23; // Adult
user3 = 19; // Adult

/*
  --- Else If ---

if (condition 1) {
  code that is run if first condition is true
} else if (condition 2) {
  code that is run if preceding condition is false but this condition is true
} else {
  code that is run if no previous condition is true
}
  */
//football
teamWins = 6;
if (teamWins > 6) {
  //False 6 is not > then 6
  console.log("Playoff Contenders");
} else if (teamWins > 9) {
  // False 6 is not > then 9
  console.log("Superbowl Contenders");
} else {
  //Only option is else statement
  console.log("oh, yall suck!!! FYI, Yall Trash!!!");
}

function teamStats(teamWins) {
  if (teamWins > 9) {
    console.log("Superbowl Contenders");
  } else if (teamWins > 6) {
    console.log("Playoff Contenders");
  } else {
    console.log("oh, yall suck!!! FYI, Yall Trash!!!");
  }
}
teamStats(8);
teamStats(10);
teamStats(1);
/*
NOTE: If statements do not require an else condition if there is no intent for something to happen 
      if the condition for the statement is not met

      truthy = anything that has value: 1, " ", true, {name: "Joe"}, [1,], []
      falsy = seven in total: null, false, 0, "", undefined, NaN, 0n
*/

{
  // If Else Example
  let isDarkMode = true;
  // if (condition = true)  {do this}
  if (isDarkMode) {
    console.log("Dark mode on");
  } else {
    console.log("Light mode on");
  }

  // Else If Example
  //let score = 94;

  function grades(score) {
    if (score >= 90) {
      console.log("A");
    } else if (score >= 80) {
      console.log("B");
    } else if (score >= 70) {
      console.log("C");
    } else {
      console.log("Keep practicing.");
    }
  }

  grades(96);
  grades(82);
  grades(73);
  grades(66);
  grades(50);
}

// Switch Statements
{
  let fruit = "apple";

  switch (fruit) {
    case "apple":
      console.log("Red");
      break;

    case "orange":
      console.log("Orange");
      break;

    case "banana":
      console.log("Yellow");
      break;

    default:
      console.log("Not a fruit");
      break;
  }
}
