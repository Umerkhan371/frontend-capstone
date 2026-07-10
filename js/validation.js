/**
 * Reusable form validation helpers.
 */

function isValidName(name) {
  const trimmed = name.trim();
  if (trimmed.length < 2) {
    return "Name must be at least 2 characters.";
  }
  if (!/^[a-zA-Z\s'-]+$/.test(trimmed)) {
    return "Name can only contain letters, spaces, hyphens, and apostrophes.";
  }
  return "";
}

function isValidEmail(email) {
  const trimmed = email.trim();
  if (!trimmed) {
    return "Email is required.";
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(trimmed)) {
    return "Please enter a valid email address.";
  }
  return "";
}

function isValidPassword(password) {
  if (!password) {
    return "Password is required.";
  }
  if (password.length < 8) {
    return "Password must be at least 8 characters.";
  }
  if (!/[A-Z]/.test(password)) {
    return "Password must include at least one uppercase letter.";
  }
  if (!/[a-z]/.test(password)) {
    return "Password must include at least one lowercase letter.";
  }
  if (!/[0-9]/.test(password)) {
    return "Password must include at least one number.";
  }
  return "";
}

function showError(input, message) {
  const errorEl = document.getElementById(`${input.id}-error`);
  input.classList.toggle("invalid", Boolean(message));
  input.classList.toggle("valid", !message && input.value.trim().length > 0);
  if (errorEl) {
    errorEl.textContent = message;
  }
}

function validateField(input, validator) {
  const message = validator(input.value);
  showError(input, message);
  return message === "";
}
