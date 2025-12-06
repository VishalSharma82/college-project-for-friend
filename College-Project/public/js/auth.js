// public/js/auth.js
async function apiPost(url, body) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return res.json();
}

function showMsg(msg, isError = false) {
  alert(msg); // simple — you can replace with custom toast
}

// Register handler
async function handleRegister(e) {
  e.preventDefault();
  const username = document.getElementById("r-username").value.trim();
  const password = document.getElementById("r-password").value.trim();
  const phone = document.getElementById("r-phone").value.trim();

  if (username.length < 3)
    return showMsg("Username must be at least 3 chars", true);
  if (password.length < 6)
    return showMsg("Password must be at least 6 chars", true);

  const res = await apiPost("/api/auth/register", {
    username,
    password,
    phone,
  });
  if (res && res.message && res.message.toLowerCase().includes("registered")) {
    showMsg("Registered! Please login.");
    window.location.href = "/login.html";
  } else {
    showMsg(res.message || "Registration failed", true);
  }
}

// Login handler
async function handleLogin(e) {
  e.preventDefault();
  const username = document.getElementById("l-username").value.trim();
  const password = document.getElementById("l-password").value.trim();
  const remember = document.getElementById("remember").checked;
  if (!username || !password) return showMsg("Enter credentials", true);

  const res = await apiPost("/api/auth/login", { username, password });
  if (res && res.token) {
    if (remember) localStorage.setItem("token", res.token);
    else sessionStorage.setItem("token", res.token);
    localStorage.setItem("user", JSON.stringify(res.user || { username }));
    showMsg("Login successful");
    window.location.href = "/index.html";
  } else {
    showMsg(res.message || "Login failed", true);
  }
}

function getToken() {
  return localStorage.getItem("token") || sessionStorage.getItem("token");
}

async function protectPage(redirectTo = "/login.html") {
  const token = getToken();
  if (!token) {
    window.location.href = redirectTo;
    return null;
  }
  const res = await fetch("/api/auth/me", {
    headers: { Authorization: "Bearer " + token },
  });
  if (res.status !== 200) {
    window.location.href = redirectTo;
    return null;
  }
  const data = await res.json();
  return data.user;
}

function logout() {
  localStorage.removeItem("token");
  sessionStorage.removeItem("token");
  localStorage.removeItem("user");
  window.location.href = "/login.html";
}
