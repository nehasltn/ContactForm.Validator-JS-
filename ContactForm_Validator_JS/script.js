const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const successMessage = document.getElementById('successMessage');
nameInput.addEventListener('input', () => validateName());
emailInput.addEventListener('input', () => validateEmail());
messageInput.addEventListener('input', () => validateMessage());
form.addEventListener('submit', e => {
  e.preventDefault();
  let valid = true;
  if (!validateName()) valid = false;
  if (!validateEmail()) valid = false;
  if (!validateMessage()) valid = false;
  if (valid) {
    successMessage.textContent = " Message ready to send (demo only)";
    form.reset();
    removeLabelsFocus();
    setTimeout(() => successMessage.textContent = "", 3000);
  }
});
function validateName() {
  const name = nameInput.value.trim();
  const error = document.getElementById('nameError');

  if (name.length < 3) {
    error.textContent = " Name must be at least 3 characters.";
    return false;
  } else {
    error.textContent = "";
    return true;
  }
}
function validateEmail() {
  const email = emailInput.value.trim();
  const error = document.getElementById('emailError');
  const regex = /^[a-zA-Z0-9._%+-]+@[a-z]+\.[a-z]{2,}$/;

  if (!regex.test(email)) {
    error.textContent = " Please enter a valid email.";
    return false;
  } else {
    error.textContent = "";
    return true;
  }
}
function validateMessage() {
  const msg = messageInput.value.trim();
  const error = document.getElementById('messageError');

  if (msg.length < 10) {
    error.textContent = " Message must be at least 10 characters.";
    return false;
  } else {
    error.textContent = "";
    return true;
  }
}
function removeLabelsFocus() {
  document.querySelectorAll('.input-box input, .input-box textarea').forEach(el => {
    el.value = '';
  });
}