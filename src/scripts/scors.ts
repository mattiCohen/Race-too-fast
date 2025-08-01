import { scores, ScoreEntry } from "../data/scores";

export const addScore = (entry: ScoreEntry) => {
  scores.push(entry);
};

export const getUserScores = (userId: string): ScoreEntry[] => {
  return scores.filter(score => score.userId === userId);
};

export const getRaceScores = (raceId: string): ScoreEntry[] => {
  return scores.filter(score => score.raceId === raceId);
};
