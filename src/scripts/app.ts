export const getUserFromStorage = () => {
  const user = localStorage.getItem("loggedInUser");
  return user ? JSON.parse(user) : null;
};

export const setUserToStorage = (user: any) => {
  localStorage.setItem("loggedInUser", JSON.stringify(user));
};

export const logout = () => {
  localStorage.removeItem("loggedInUser");
  window.location.href = "login.html";
};
