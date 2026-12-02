// ICT Lab 11 — Activity 2: Simple Calculator (with %, **, Clear button, red errors)

document.getElementById("calcBtn").addEventListener("click", calculate);
document.getElementById("clearBtn").addEventListener("click", clearCalculator);

function showCalcError(message) {
  const out = document.getElementById("result");
  out.style.color = "red";
  out.innerText = message;
}

function calculate() {
  const a = parseFloat(document.getElementById("num1").value);
  const b = parseFloat(document.getElementById("num2").value);
  const op = document.getElementById("op").value;
  const out = document.getElementById("result");
  let result;

  if (isNaN(a) || isNaN(b)) {
    showCalcError("Please enter two numbers.");
    return;
  }

  if (op === "+") {
    result = a + b;
  } else if (op === "-") {
    result = a - b;
  } else if (op === "*") {
    result = a * b;
  } else if (op === "/") {
    if (b === 0) {
      showCalcError("Cannot divide by zero.");
      return;
    }
    result = a / b;
  } else if (op === "%") {
    if (b === 0) {
      showCalcError("Cannot take remainder with zero.");
      return;
    }
    result = a % b;
  } else if (op === "**") {
    result = a ** b;
  }

  out.style.color = "#065f46";
  out.innerText = a + " " + op + " " + b + " = " + result;
}

function clearCalculator() {
  document.getElementById("num1").value = "";
  document.getElementById("num2").value = "";
  document.getElementById("op").value = "+";
  const out = document.getElementById("result");
  out.innerText = "";
  out.style.color = "";
}
