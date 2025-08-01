import { users, UserData } from "../data/users";
import { getBadgeByXP } from "./badges";
import { generateId } from "./utils"; // ודא שהנתיב נכון

export const getAllUsers = (): UserData[] => users;

export const getUserById = (id: string): UserData | undefined => {
  return users.find(u => u.id === id);
};

export const updateUserXP = (userId: string, xp: number) => {
  const user = users.find(u => u.id === userId);
  if (!user) return;
  user.xp += xp;
  user.badge = getBadgeByXP(user.xp);
};

export const createUser = (data: Omit<UserData, "id" | "xp" | "badge" | "history">): UserData => {
  const newUser: UserData = {
    id: generateId(), // 👈 יוצר ID ייחודי
    ...data,
    xp: 0,
    badge: getBadgeByXP(0),
    history: []
  };
  users.push(newUser);
  return newUser;
};
