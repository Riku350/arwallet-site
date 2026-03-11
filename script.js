function togglePassword() {
  const password = document.getElementById("password");
  password.type = password.type === "password" ? "text" : "password";
}

function showSuccess() {
  const phone = document.getElementById("phone").value.trim();
  const password = document.getElementById("password").value.trim();
  const msg = document.getElementById("demoMessage");

  if (phone === "" || password === "") {
    msg.style.display = "block";
    msg.textContent = "Please enter phone number and password.";
    return;
  }

  document.getElementById("loginCard").style.display = "none";
  document.getElementById("successCard").style.display = "block";
}

function goBack() {
  document.getElementById("successCard").style.display = "none";
  document.getElementById("loginCard").style.display = "block";
}