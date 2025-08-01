interface User {
  name: string;
  id: string;
  age: number;
  email?: string;
  password: string;
  xp: number;
  badge: string;
  history: any[];
  image?: string;
}

const usersKey = "users";
const adminKey = "admin";

export const getUsers = (): User[] => {
  const users = localStorage.getItem(usersKey);
  return users ? JSON.parse(users) : [];
};

export const saveUser = (user: User) => {
  const users = getUsers();
  users.push(user);
  localStorage.setItem(usersKey, JSON.stringify(users));
};

export const authenticate = (email: string, password: string): User | null => {
  const users = getUsers();
  return users.find((u) => u.email === email && u.password === password) || null;
};

export const isAdmin = (email: string, password: string): boolean => {
  const admin = localStorage.getItem(adminKey);
  if (!admin) return false;
  const parsed = JSON.parse(admin);
  return parsed.email === email && parsed.password === password;
};
