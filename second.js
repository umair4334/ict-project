// ICT Lab 11 — second.js (Section 11.1.8 DOM Practice)

// 1. Alerts
alert("JS Alerts");

// 2. DOM objects
console.log(window);
console.log(document);
console.log(document.body);
console.log(document.body.childNodes[1]);

// 3. Try this command on the console of ANY website:
// document.body.style.background = "green";

// 4. Element accessibility
let heading1 = document.getElementById("heading1");       // by id
console.log(heading1);
console.dir(heading1);

let heading2 = document.getElementsByClassName("hl2");    // by class
console.dir(heading2);

let headings = document.getElementsByTagName("h1");       // by tag
console.log(headings);

// 5. querySelector works for id, class and tag
let fTag = document.querySelector("h2");                  // first element
console.dir(fTag);
let aTag = document.querySelectorAll("h2");               // all elements
console.dir(aTag);

// Properties of an element
let otherTag = document.querySelector("div");
console.dir(otherTag);
console.log(otherTag.tagName);                            // a. tag name
console.log(otherTag.innerText);                          // b. visible text
console.log(otherTag.innerHTML);                          // c. text with its HTML tags

let childList = document.querySelector("ul");
console.log(childList.innerText);
console.log(childList.innerHTML);

// Change or add text
let h1 = document.getElementById("changeText");
console.dir(h1.innerText);
h1.innerText = h1.innerText + " have a nice day!";
h1.innerText = "Good Afternoon";

// Interactive click on the button
const clickBtn = document.getElementById("clickBtn");
clickBtn.addEventListener("click", function () {
  h1.innerText = "Button Clicked — Good Afternoon!";
});

// Change many elements with a loop (using backticks for template literal)
let headingss = document.querySelectorAll(".heading");
let index = 1;
for (const h of headingss) {
  console.log(h.innerText);
  h.innerText = `This is Heading ${index}`;
  index++;
}
