import { users } from "../data/users";
import { scores } from "../data/scores";

export const getTotalXP = (): number => {
  return users.reduce((sum, user) => sum + user.xp, 0);
};

export const getLeaderboard = () => {
  return [...users].sort((a, b) => b.xp - a.xp);
};
