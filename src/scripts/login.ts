import { users } from "../data/users";
import { isAdmin } from "./admin";

export const login = (email: string, password: string) => {
  if (isAdmin(email, password)) {
    return { type: "admin" };
  }
  const user = users.find(u => u.email === email && u.password === password);
  return user ? { type: "user", user } : null;
};
