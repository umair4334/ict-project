// validate.js - client-side validation for contact.html (Part 2 & Activity 3)

function showError(id, text) {
  document.getElementById(id).innerText = text;
}

function clearErrors() {
  const ids = ["idError", "nameError", "emailError", "phoneError"];
  for (const id of ids) {
    showError(id, "");
  }
}

function validateForm() {
  clearErrors();
  let valid = true;

  const idValue = document.getElementById("id").value.trim();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();

  // ID: digits only and at least 1
  if (!/^[0-9]+$/.test(idValue) || Number(idValue) < 1) {
    showError("idError", "ID must be a whole number, 1 or more.");
    valid = false;
  }

  // Name: at least 3 characters
  if (name.length < 3) {
    showError("nameError", "Name must have at least 3 characters.");
    valid = false;
  }

  // Email: must look like text@text.text
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    showError("emailError", "Enter a valid email, e.g. ali@example.com.");
    valid = false;
  }

  // Phone (Activity 3 new rule): starts with 03 and has 11 digits total
  const phonePattern = /^03[0-9]{9}$/;
  if (!phonePattern.test(phone)) {
    showError("phoneError", "Phone must start with 03 and be 11 digits (e.g. 03001234567).");
    valid = false;
  }

  return valid; // false stops the form from being sent
}

// Activity 3 Step 4: Clear each field's error as soon as the user types in it
const fieldErrorMap = {
  id: "idError",
  name: "nameError",
  email: "emailError",
  phone: "phoneError"
};

for (const fieldId in fieldErrorMap) {
  const inputEl = document.getElementById(fieldId);
  if (inputEl) {
    inputEl.addEventListener("input", function () {
      showError(fieldErrorMap[fieldId], "");
    });
  }
}
