// Login page interactions: simple client-side demo (no real auth)
(function () {
  const form = document.getElementById("loginForm");
  const message = document.getElementById("message");
  const googleBtn = document.getElementById("googleSignIn");
  const forgot = document.getElementById("forgot");
  const themeToggle = document.getElementById("themeToggle");

  // Theme handling: default to light, allow toggle, persist in localStorage
  const root = document.documentElement;
  const saved = localStorage.getItem("ehub-theme");
  function setTheme(name) {
    if (name === "dark") {
      root.setAttribute("data-theme", "dark");
      themeToggle.innerHTML = "☀️ Change theme";
    } else {
      root.removeAttribute("data-theme");
      themeToggle.innerHTML = "🌙 Change theme";
    }
    localStorage.setItem("ehub-theme", name);
  }
  if (saved === "dark") setTheme("dark");
  else setTheme("light");

  themeToggle.addEventListener("click", () => {
    const active =
      root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    setTheme(active === "dark" ? "light" : "dark");
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const u = form.username.value.trim();
    const p = form.password.value.trim();
    if (!u || !p) {
      message.textContent = "Please enter username and password.";
      return;
    }
    message.textContent = "Signing in...";
    // Hidden credential check (client-side demo). Username: shreyas, Password: rockstar
    // Do not display credentials in the UI.
    setTimeout(() => {
      if (u === 'shreyas' && p === 'rockstar'){
        // success -> store user and navigate to home
        try{ localStorage.setItem('ehub-user', u); }catch(e){}
        window.location.href = 'home.html';
      } else {
        message.textContent = 'Invalid username or password.';
        message.style.color = 'crimson';
      }
    }, 700);
  });

  googleBtn.addEventListener("click", () => {
    message.textContent = "Redirecting to Google sign-in (demo)...";
    setTimeout(() => {
      message.textContent = "Signed in with Google (demo). Welcome!";
      message.style.color = "var(--accent-2)";
    }, 900);
  });

  forgot.addEventListener("click", (e) => {
    e.preventDefault();
    const email = prompt("Enter your email to recover password (demo):");
    if (email)
      alert(
        "If this were real, password recovery instructions would be sent to " +
          email
      );
  });
})();
