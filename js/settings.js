const settingsForm = document.getElementById("settings-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const successMessage = document.getElementById("success-message");

const fieldValidators = {
  name: isValidName,
  email: isValidEmail,
  password: isValidPassword,
};

function validateSettingsForm() {
  const results = [
    validateField(nameInput, isValidName),
    validateField(emailInput, isValidEmail),
    validateField(passwordInput, isValidPassword),
  ];
  return results.every(Boolean);
}

function handleFieldBlur(event) {
  const input = event.target;
  const validator = fieldValidators[input.id];
  if (validator) {
    validateField(input, validator);
  }
}

function handleSubmit(event) {
  event.preventDefault();
  successMessage.hidden = true;

  if (!validateSettingsForm()) {
    return;
  }

  successMessage.hidden = false;
  settingsForm.reset();

  [nameInput, emailInput, passwordInput].forEach((input) => {
    input.classList.remove("valid", "invalid");
  });
}

settingsForm.addEventListener("submit", handleSubmit);
[nameInput, emailInput, passwordInput].forEach((input) => {
  input.addEventListener("blur", handleFieldBlur);
});
