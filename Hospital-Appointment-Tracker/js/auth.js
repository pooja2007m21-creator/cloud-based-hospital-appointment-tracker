document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");

  if (loginForm) {
    loginForm.addEventListener("submit", e => {
      e.preventDefault();
      const email = document.getElementById("email").value.trim().toLowerCase();
      const password = document.getElementById("password").value;
      if (!email || !password) return showMessage("message", "Please enter your email and password.", "error");
      const user = getUsers().find(u => u.email.toLowerCase() === email && u.password === password);
      if (!user) return showMessage("message", "Invalid login details. Try one of the demo accounts shown below.", "error");
      localStorage.setItem("currentUser", JSON.stringify(user));
      const destination = user.role === "admin" ? "admin-dashboard.html" : user.role === "doctor" ? "doctor-dashboard.html" : "patient-dashboard.html";
      window.location.href = destination;
    });
  }

  if (registerForm) {
    registerForm.addEventListener("submit", e => {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim().toLowerCase();
      const phone = document.getElementById("phone").value.trim();
      const password = document.getElementById("password").value;
      const confirm = document.getElementById("confirmPassword").value;
      if (!name || !email || !phone || !password || !confirm) return showMessage("message", "Please fill in all required fields.", "error");
      if (!/^\d{10}$/.test(phone)) return showMessage("message", "Phone number must contain exactly 10 digits.", "error");
      if (password.length < 6) return showMessage("message", "Password must be at least 6 characters.", "error");
      if (password !== confirm) return showMessage("message", "Passwords do not match.", "error");
      const users = getUsers();
      if (users.some(u => u.email.toLowerCase() === email)) return showMessage("message", "An account with this email already exists.", "error");
      const user = {id:"U" + Date.now(), name, email, phone, password, role:"patient", dob:document.getElementById("dob").value};
      users.push(user);
      saveUsers(users);
      localStorage.setItem("currentUser", JSON.stringify(user));
      showMessage("message", "Registration successful! Redirecting to your dashboard...", "success");
      setTimeout(() => window.location.href = "patient-dashboard.html", 700);
    });
  }
});
