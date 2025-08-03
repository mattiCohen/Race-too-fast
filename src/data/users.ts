export interface UserData {
  name: string;
  id: string;
  age: number;
  email?: string;
  password: string;
  xp: number;
  badge: string;
  history: {
    raceId: string;
    score: number;
    date: string;
  }[];
  image?: string;
}

