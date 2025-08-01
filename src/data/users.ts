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

export const users: UserData[] = [
  {
    name: "דני מהיר",
    id: "123456789",
    age: 25,
    email: "dani@example.com",
    password: "1234",
    xp: 150,
    badge: "משתתף פעיל",
    history: [
      { raceId: "race1", score: 50, date: "2025-07-01" },
      { raceId: "race2", score: 100, date: "2025-07-10" }
    ],
    image: "assets/images/dani.jpg"
  },
  {
    name: "נועה רצה",
    id: "987654321",
    age: 22,
    email: "noa@example.com",
    password: "5678",
    xp: 320,
    badge: "מתחרה מוביל",
    history: [
      { raceId: "race1", score: 70, date: "2025-07-01" },
      { raceId: "race2", score: 250, date: "2025-07-10" }
    ],
    image: "assets/images/noa.jpg"
  }
];
