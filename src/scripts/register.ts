import { createUser } from "./users";
import { setUserToStorage } from "./storage";

document.getElementById("registerForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.target as HTMLFormElement;
  const formData = new FormData(form);

  const name = formData.get("name") as string;
  const age = Number(formData.get("age"));
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const user = createUser({ name, age, email, password });
  setUserToStorage(user);

  window.location.href = "dashboard.html";
});
