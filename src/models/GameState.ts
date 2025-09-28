import { Player } from "./Player";

export interface GameState {
  players: Player[];
  settings: {
    numUndercover: number;
    timerEnabled: boolean;
    timerSeconds: number;
  };
  roundNumber: number;
}
