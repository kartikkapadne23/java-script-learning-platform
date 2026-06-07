export const lessons = [

{
id:1,

title:"Variables",

shortDesc:"Store and manage data in JavaScript",

deepTheory:`
Variables are one of the most important concepts in JavaScript.
A variable is like a container that stores data values.
JavaScript uses variables to store numbers, text, arrays, objects,
boolean values and much more.

There are 3 ways to create variables in JavaScript:
1. var
2. let
3. const

let:
Used when the value can change later.

const:
Used when the value should stay fixed.

var:
Old method of declaring variables.
Avoid using var in modern JavaScript because it has scope issues.

Variables help developers:
- Store user data
- Perform calculations
- Build dynamic websites
- Handle forms
- Create games
- Build applications

Rules for variable names:
- Cannot start with number
- Cannot use spaces
- Use meaningful names
- Case sensitive

Example:
let age = 20;
let city = "Delhi";

Variables are used everywhere in JavaScript applications.
Without variables programming becomes impossible.
`,

theory:`
Variables store data values.
Use let for changeable values,
const for fixed values,
var is old style.
`,

syntax:
`let age = 20;

const name = "Kartik";

let isLogin = true;`,

flow:[
"Create Variable",
"Store Data",
"Use Value",
"Update Value",
"Display Output"
],

diagram:`
+----------------+
|  Variable      |
+----------------+
         ↓
+----------------+
|  Store Data    |
+----------------+
         ↓
+----------------+
| Use in Program |
+----------------+
`,

example:
`let score = 100;

score = score + 20;

console.log(score);`,

uses:[
"Store user input",
"Store marks",
"Store login details",
"Store game scores",
"Store prices"
],

easy:[
"Create a variable called city",
"Store your age in variable",
"Print variable value",
"Create 3 variables",
"Store mobile number"
],

medium:[
"Swap two variables",
"Create student data",
"Build age checker",
"Store cart items"
],

hard:[
"Build calculator variables system",
"Create banking balance system",
"Student marks manager"
],

project:
"Build student marks calculator"
},

{
id:2,

title:"Functions",

shortDesc:"Reusable blocks of JavaScript code",

deepTheory:`
Functions are reusable blocks of code.
They help developers avoid repeating the same logic again and again.

Functions are extremely important in JavaScript because modern websites
use functions everywhere.

A function can:
- Take input
- Process data
- Return output

Advantages:
- Reusability
- Cleaner code
- Better organization
- Easier debugging
- Faster development

Types of functions:
1. Normal Functions
2. Arrow Functions
3. Anonymous Functions
4. Callback Functions

Example:
function add(a,b){
 return a+b;
}

Functions can also call other functions.
Large applications are built completely using functions.

Real world examples:
- Login function
- Payment function
- Search function
- Validation function
- API function

Functions make code modular and professional.
`,

theory:`
Functions are reusable blocks of code.
They help avoid repetition.
`,

syntax:
`function greet(){

console.log("Hello");

}`,

flow:[
"Create Function",
"Pass Input",
"Run Logic",
"Return Output"
],

diagram:`
Input
  ↓
Function
  ↓
Output
`,

example:
`function add(a,b){

return a+b;

}

console.log(add(2,3));`,

uses:[
"Login systems",
"Search features",
"API calls",
"Form validation",
"Calculations"
],

easy:[
"Create greeting function",
"Create add function",
"Print username"
],

medium:[
"Function with parameters",
"Return values",
"Even odd checker"
],

hard:[
"Calculator using functions",
"OTP generator",
"ATM system"
],

project:
"Build BMI Calculator"
},

{
id:3,

title:"Arrays",

shortDesc:"Store multiple values in one variable",

deepTheory:`
Arrays are special variables that can store multiple values in a single place.

Instead of creating many variables:
let a = 1;
let b = 2;
let c = 3;

We can use:
const nums = [1,2,3];

Arrays are very important because almost every application uses lists.

Examples:
- Product lists
- User lists
- Messages
- Notifications
- Cart items

Array indexing starts from 0.

Example:
fruits[0]

Important methods:
- push()
- pop()
- shift()
- unshift()
- map()
- filter()

Arrays are heavily used in frontend and backend development.
React also uses arrays for rendering UI dynamically.
`,

theory:`Arrays store multiple values.`,

syntax:
`const nums=[1,2,3];`,

flow:[
"Create Array",
"Store Values",
"Access Index",
"Loop Data"
],

diagram:`
Array
 ↓
[0][1][2]
`,

example:
`const fruits=["Apple","Mango"];

console.log(fruits[0]);`,

uses:[
"Store products",
"Store users",
"Cart items",
"Messages",
"Leaderboard"
],

easy:[
"Create array",
"Print first element",
"Add new value"
],

medium:[
"Loop array",
"Find largest number",
"Reverse array"
],

hard:[
"Find duplicates",
"Build shopping cart",
"Dynamic filtering"
],

project:
"Student Record System"
},

{
id:4,

title:"Objects",

shortDesc:"Store data using key and value pairs",

deepTheory:`
Objects are one of the most powerful features in JavaScript.

Objects store data in key value format.

Example:
const user = {
 name:"Kartik",
 age:20
}

Objects are used everywhere:
- User profiles
- APIs
- Databases
- Authentication
- Ecommerce

Benefits:
- Organized data
- Real world structure
- Easy access

Access data:
user.name

Objects can contain:
- Arrays
- Functions
- Other objects

Modern JavaScript applications rely heavily on objects.
React and APIs also use objects extensively.
`,

theory:"Objects store key value pairs.",

syntax:
`const user={
name:"Kartik"
}`,

flow:[
"Create Object",
"Add Keys",
"Store Values",
"Access Data"
],

diagram:`
Object
 ↓
Key : Value
`,

example:
`const user={
name:"Kartik",
age:20
}

console.log(user.name)`,

uses:[
"User data",
"Products",
"Authentication",
"APIs",
"Profiles"
],

easy:[
"Create object",
"Print object value"
],

medium:[
"Nested object",
"Object methods"
],

hard:[
"Todo object system",
"Build ecommerce product object"
],

project:"Profile card system"
},

{
id:5,

title:"Loops",

shortDesc:"Repeat code multiple times",

deepTheory:`
Loops are used to repeat code again and again automatically.

Instead of writing:
console.log(1)
console.log(2)

We use loops.

Types:
1. for loop
2. while loop
3. do while loop
4. for of loop

Loops save time and reduce code length.

Uses:
- Print data
- Iterate arrays
- Generate tables
- Handle dynamic UI

Loops are essential for problem solving and DSA.

Example:
for(let i=0;i<5;i++){
 console.log(i)
}

Loops are used in games, apps, dashboards and websites.
`,

theory:"Loops repeat code.",

syntax:
`for(let i=0;i<5;i++){

console.log(i)

}`,

flow:[
"Start",
"Check Condition",
"Run Code",
"Increment",
"Repeat"
],

diagram:`
Start
 ↓
Condition
 ↓
Repeat
`,

example:
`for(let i=1;i<=5;i++){

console.log(i)

}`,

uses:[
"Print tables",
"Loop arrays",
"Generate patterns",
"Game logic",
"Dynamic rendering"
],

easy:[
"Print 1-10",
"Print even numbers"
],

medium:[
"Table generator",
"Reverse counting"
],

hard:[
"Pattern printing",
"Prime numbers"
],

project:"Multiplication app"
},

{
id:6,

title:"DOM",

shortDesc:"Control and update webpage using JavaScript",

deepTheory:`
DOM stands for Document Object Model.

DOM allows JavaScript to control HTML and CSS.

Using DOM we can:
- Change text
- Change colors
- Handle buttons
- Create animations
- Build apps

DOM makes websites interactive.

Example:
document.getElementById()

DOM is used in:
- Todo apps
- Forms
- Games
- Dashboards
- Portfolios

Important DOM methods:
- querySelector()
- getElementById()
- addEventListener()

Without DOM websites cannot become interactive.
`,

theory:"DOM manipulates webpage.",

syntax:
`document.querySelector()`,

flow:[
"HTML",
"DOM",
"JavaScript",
"Update UI"
],

diagram:`
HTML
 ↓
DOM
 ↓
JavaScript
`,

example:
`document
.getElementById("title")
.innerText="Hello";`,

uses:[
"Change UI",
"Handle clicks",
"Form validation",
"Dynamic apps",
"Animations"
],

easy:[
"Change text",
"Change color"
],

medium:[
"Button click",
"Dark mode"
],

hard:[
"Todo app",
"Weather app"
],

project:"Interactive Counter"
}

];