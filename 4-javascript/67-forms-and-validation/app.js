const form = document.querySelector("#contact-form");
const fields = form.querySelectorAll("input, textarea");
const status = document.querySelector("#status");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function checkName(text) {
  if (text === "") return "Please enter your name.";
  if (text.length < 2) return "A name needs at least 2 characters.";
  return "";
}

function checkEmail(text) {
  if (text === "") return "Please enter your email address.";
  if (!emailPattern.test(text)) return "That does not look like an email address. Example: sam@example.com";
  return "";
}

function checkMessage(text) {
  if (text === "") return "Please write a message.";
  if (text.length < 10) return `A message needs at least 10 characters. You have ${text.length}.`;
  return "";
}

const checks = { name: checkName, email: checkEmail, message: checkMessage };

function validateField(field) {
  const check = checks[field.name];
  const message = check(field.value.trim());
  const error = document.querySelector(`#${field.name}-error`);
  error.textContent = message;
  field.classList.toggle("invalid", message !== "");
  return message === "";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  let firstInvalid = null;
  for (const field of fields) {
    const valid = validateField(field);
    if (!valid && firstInvalid === null) firstInvalid = field;
  }
  if (firstInvalid !== null) {
    status.textContent = "";
    firstInvalid.focus();
    return;
  }
  const name = document.querySelector("#name").value.trim();
  status.textContent = `Thanks, ${name}. Your message is ready to send.`;
  form.reset();
});

form.addEventListener("input", (event) => {
  if (event.target.classList.contains("invalid")) {
    validateField(event.target);
  }
});
