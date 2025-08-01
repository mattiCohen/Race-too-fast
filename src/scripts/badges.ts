import { badges } from "../data/badage";

export const getBadgeByXP = (xp: number): string => {
  const badge = badges.find(b => xp >= b.minXP && xp <= b.maxXP);
  return badge ? badge.name : "לא ידוע";
};