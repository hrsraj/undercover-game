import { Player } from "../models/Player";

/**
 * Apply scoring at round end.
 * - If civilians win: all players who were civilians in that round (even eliminated earlier that round) get +2.
 * - If undercovers win: all undercovers get +6.
 *
 * Returns updated players array.
 */
export function applyRoundScoring(players: Player[], winner: "civilians" | "undercovers") {
  return players.map((p) => {
    if (winner === "civilians") {
      if (p.role === "civilian") return { ...p, totalScore: p.totalScore + 2 };
      return p;
    } else {
      if (p.role === "undercover") return { ...p, totalScore: p.totalScore + 6 };
      return p;
    }
  });
}
