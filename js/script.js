const form = document.getElementById("contactForm");
const successMsg = document.getElementById("successMsg");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");

  let isValid = true;

  document.querySelectorAll(".error").forEach(el => el.innerText = "");

  if (name.value.trim() === "") {
    showError(name, "Name is required");
    isValid = false;
  }

  if (email.value.trim() === "") {
    showError(email, "Email is required");
    isValid = false;
  }

  if (message.value.trim() === "") {
    showError(message, "Message is required");
    isValid = false;
  }

  if (!isValid) return;

  const submission = {
    name: name.value,
    email: email.value,
    message: message.value,
    date: new Date().toLocaleString()
  };

  let data = JSON.parse(localStorage.getItem("contactSubmissions")) || [];
  data.push(submission);
  localStorage.setItem("contactSubmissions", JSON.stringify(data));

  successMsg.innerText = "Form submitted successfully!";

  form.reset();
});

function showError(input, msg) {
  input.nextElementSibling.innerText = msg;
}
