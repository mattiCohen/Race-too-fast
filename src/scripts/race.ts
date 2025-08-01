import { initialRaces } from "../data/races";

export const getRaceById = (id: string) => {
  return initialRaces.find(r => r.id === id) || null;
};

export const getAllRaces = () => initialRaces;
