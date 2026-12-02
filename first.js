// =========================================================================
// ICT Lab 11 — first.js
// Covers Section 11.1.2 (JS Basics) and Activity 1 (DOM Tasks 1-8 + Bonus)
// =========================================================================

// --- Part 1: Console Output, Variables, Data Types, Objects, Operators ---
console.log("First JavaScript Code");

let a = 20;
const PI = 3.14;
console.log("a =", a, "| PI =", PI);

let fullName = "Ali";      // string
let age = 22;              // number
let cgpa = 3.50;           // number
let feeStatus = true;      // boolean
console.log(fullName, age, cgpa, feeStatus);

// Object
const student = {
  fullName: "Ali",
  age: 22,
  cgpa: 3.50,
  feeStatus: true
};
console.log("student.age (dot):", student.age);
console.log("student['age'] (bracket):", student["age"]);

// Operators
let x = 5;
let y = 3;
console.log("x =", x, "& y =", y);
console.log("x - y =", x - y);
console.log("x / y =", x / y);
console.log("x * y =", x * y);
console.log("x % y =", x % y);
console.log("x ** y =", x ** y);

x = x + 1;
console.log("new x value =", x);
console.log("y++ =", y++);
console.log("x != y =", x != y);

// Conditional statement
let uAge = 25;
if (uAge >= 18) {
  console.log("You can get licence");
} else {
  console.log("Too young");
}

// Functions from Section 11.1.6
function greet() {
  console.log("Hello Students!");
}
greet();

function add(numA, numB) {
  return numA + numB;
}
console.log("add(5, 3) =", add(5, 3));

// =========================================================================
// Activity 1: DOM Practice Tasks (Table 11.5)
// =========================================================================

// Task 1: Select heading with getElementById() and paragraph with querySelector()
const mainHeading = document.getElementById("mainHeading");
const description = document.querySelector(".description");
console.log("Task 1 - mainHeading:", mainHeading);
console.log("Task 1 - description:", description);

// Task 2: Change content and heading colour
description.innerText = "Paragraph updated using JS!";
mainHeading.style.color = "green";

// Task 3: Change style (fontSize 30px and backgroundColor lightyellow)
mainHeading.style.fontSize = "30px";
mainHeading.style.backgroundColor = "lightyellow";
mainHeading.style.padding = "8px 12px";
mainHeading.style.borderRadius = "6px";

// Task 4: Function with no parameters
function displayWelcome() {
  console.log("Welcome to DOM class!");
}
displayWelcome();

// Task 5: Function with parameters
function multiply(num1, num2) {
  console.log("multiply(" + num1 + ", " + num2 + ") =", num1 * num2);
}
multiply(6, 7);

// Task 6: Button click event
const changeBtn = document.getElementById("changeBtn");
changeBtn.addEventListener("click", function () {
  document.getElementById("textBox").innerText = "You clicked the button!";
});

// Task 7: Show / Hide paragraph
const hideBtn = document.getElementById("hideBtn");
const showBtn = document.getElementById("showBtn");
const demoPara = document.getElementById("demoPara");

hideBtn.addEventListener("click", function () {
  demoPara.style.display = "none";
});

showBtn.addEventListener("click", function () {
  demoPara.style.display = "block";
});

// Task 8: Own idea (DOM selection + function + event + style change)
const bgBtn = document.getElementById("bgBtn");
const bgStatus = document.getElementById("bgStatus");
let isLightGreen = false;

function toggleBackground() {
  if (!isLightGreen) {
    document.body.style.backgroundColor = "#dcfce7";
    bgStatus.innerText = "Current background: Light Green";
    isLightGreen = true;
  } else {
    document.body.style.backgroundColor = "#f4f6f8";
    bgStatus.innerText = "Current background: Default";
    isLightGreen = false;
  }
}

bgBtn.addEventListener("click", toggleBackground);

// Bonus: Change image on button click (img1.jpg <-> img2.jpg)
const imgBtn = document.getElementById("imgBtn");
const myImg = document.getElementById("myImg");

imgBtn.addEventListener("click", function () {
  if (myImg.getAttribute("src") === "img1.jpg") {
    myImg.src = "img2.jpg";
  } else {
    myImg.src = "img1.jpg";
  }
});

// Section 11.1.7 reference button
const btn = document.getElementById("btn");
btn.addEventListener("click", function () {
  document.getElementById("result").innerText = "Button Clicked!";
});
