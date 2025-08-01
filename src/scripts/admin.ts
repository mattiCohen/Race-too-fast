import { UserData } from "../data/users";

export interface Admin {
  name: string;
  id: string;
  age: number;
  email: string;
  password: string;
  image?: string;
}

export const admin: Admin = {
  name: "מנהל ראשי",
  id: "000000000",
  age: 35,
  email: "admin@example.com",
  password: "admin123",
  image: "assets/images/admin.jpg"
};

export const isAdmin = (email: string, password: string): boolean => {
  return email === admin.email && password === admin.password;
};