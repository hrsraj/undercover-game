export type Role = "civilian" | "undercover";

export interface Player {
  id: string;
  name: string;
  totalScore: number;
  eliminated: boolean; // eliminated in current round
  role?: Role;
  word?: string;
}
