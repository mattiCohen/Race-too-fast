export interface ScoreEntry {
  raceId: string;
  userId: string;
  points: number;
  timestamp: string;
}

export const scores: ScoreEntry[] = [
  {
    raceId: "race1",
    userId: "123456789",
    points: 50,
    timestamp: "2025-07-01T15:00:00"
  },
  {
    raceId: "race1",
    userId: "987654321",
    points: 70,
    timestamp: "2025-07-01T15:00:00"
  },
  {
    raceId: "race2",
    userId: "123456789",
    points: 100,
    timestamp: "2025-07-10T18:00:00"
  },
  {
    raceId: "race2",
    userId: "987654321",
    points: 250,
    timestamp: "2025-07-10T18:00:00"
  }
];
