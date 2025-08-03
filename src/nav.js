function loadNav() {

const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));
  const isAdmin =
    (currentUser && currentUser.password === "admin1234") ||
    localStorage.getItem("isAdmin") === "true";

  const navHTML = `
    <nav id="main-nav">
      <a href="/index.html">🏁 דף הבית</a>
      <a href="/src/pages/program.html">📋 תוכנית מרוצים</a>
      <a href="/src/pages/about.html">ℹ️ אודות</a>
      <a href="/src/pages/contact.html">📞 צור קשר</a>
      <a href="/src/pages/login.html" id="login-link">🔐 התחברות</a>
      <a href="/src/pages/signUp.html" id="signup-link">📝 הרשמה</a>
      <button id="logout-btn" style="display:none; margin-right:10px;">🚪 התנתק</button>
      ${isAdmin ? '<a href="/src/admin/system-setting.html"id="admin-link" style="display:none;"> ⚙️הגדרות מערכת</a>' : ''}
    </nav>
  `;

  const container = document.getElementById("nav-container");
  if (!container) return;
  container.innerHTML = navHTML;

  const logoutBtn = document.getElementById("logout-btn");
  const loginLink = document.getElementById("login-link");
  const signupLink = document.getElementById("signup-link");
  const adminLink = document.getElementById("admin-link");

  if (currentUser) {
    logoutBtn.style.display = "inline-block";
    loginLink.style.display = "none";
    signupLink.style.display = "none";

    
    if (currentUser.password === "admin1234") {
      adminLink.style.display = "inline-block";
    }
  }

  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("loggedInUser");
    window.location.href = "/index.html";
  });
}
