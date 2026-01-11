// Form Validation
const loginForm = document.querySelector('.login-form');
loginForm.addEventListener('submit', function (event) {
  const emailInput = document.querySelector('#email');
  const passwordInput = document.querySelector('#password');

  // Validate Email
  const emailValue = emailInput.value.trim();
  if (!isValidEmail(emailValue)) {
    alert('Please enter a valid email address.');
    event.preventDefault(); // Prevent form submission
    return;
  }

  // Validate Password
  const passwordValue = passwordInput.value.trim();
  if (passwordValue.length < 6) {
    alert('Password must be at least 6 characters long.');
    event.preventDefault(); // Prevent form submission
    return;
  }
});

// Email Validation Function
function isValidEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
}

// Password Visibility Toggle
const passwordInput = document.querySelector('#password');
const togglePassword = document.createElement('button');
togglePassword.type = 'button';
togglePassword.textContent = 'Show';
togglePassword.classList.add('toggle-password');

// Insert toggle button after password input
passwordInput.parentElement.appendChild(togglePassword);

// Event listener to toggle password visibility
togglePassword.addEventListener('click', function () {
  if (passwordInput.type === 'password') {
    passwordInput.type = 'text';
    togglePassword.textContent = 'Hide';
  } else {
    passwordInput.type = 'password';
    togglePassword.textContent = 'Show';
  }
});
