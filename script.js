// ===== Register User =====
document.getElementById("registerForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const username = document.getElementById("regUsername").value;
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;

  try {
    const response = await fetch("http://localhost:8080/api/users/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password })
    });

    if (response.ok) {
      document.getElementById("registerMessage").innerText = "✅ Registration successful!";
    } else {
      const errorText = await response.text();
      document.getElementById("registerMessage").innerText = "❌ Error: " + errorText;
    }
  } catch (err) {
    document.getElementById("registerMessage").innerText = "❌ Network Error. Is backend running?";
  }
});

// ===== Login User =====
document.getElementById("loginForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  try {
    const response = await fetch("http://localhost:8080/api/users/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    if (response.ok) {
      document.getElementById("loginMessage").innerText = "✅ Login successful!";
    } else {
      const errorText = await response.text();
      document.getElementById("loginMessage").innerText = "❌ Login failed: " + errorText;
    }
  } catch (err) {
    document.getElementById("loginMessage").innerText = "❌ Network Error. Is backend running?";
  }
});
