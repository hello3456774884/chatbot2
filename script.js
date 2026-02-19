function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const error = document.getElementById("error");

  if (username === "ADMIN" && password === "12345") {
    alert("Login Successful!");
    window.location.href = "chatbot.html"; // your chatbot page
  } else {
    error.innerText = "Invalid Email or Password!";
  }
}