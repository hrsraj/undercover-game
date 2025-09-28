import React, { createContext, ReactNode, useEffect, useState } from "react";
import { Player } from "../models/Player";
import { generatePairWords, DEFAULT_PAIRS } from "../services/wordGenerator";
import { applyRoundScoring } from "../services/scoreManager";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Settings = {
  numUndercover: number;
  timerEnabled: boolean;
  timerSeconds: number;
};

type GameContextType = {
  players: Player[];
  settings: Settings;
  roundNumber: number;
  addPlayer: (name: string) => void;
  removePlayer: (id: string) => void;
  setNumUndercover: (n: number) => void;
  startRound: () => void;
  assignNextReveal: (index: number) => Player | null;
  markEliminated: (id: string) => { eliminatedPlayer?: Player; endRound?: boolean; winner?: "civilians" | "undercovers" | null };
  resetRoundState: () => void;
  resetAll: () => void;
};

export const GameContext = createContext<GameContextType>({} as GameContextType);

const STORAGE_KEY = "UNDERCOVER_APP_V1";

export const GameProvider = ({ children }: { children: ReactNode }) => {
  const [players, setPlayers] = useState<Player[]>([]);
  const [settings, setSettings] = useState<Settings>({ numUndercover: 1, timerEnabled: false, timerSeconds: 30 });
  const [roundNumber, setRoundNumber] = useState<number>(0);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          setPlayers(parsed.players || []);
          setSettings(parsed.settings || settings);
          setRoundNumber(parsed.roundNumber || 0);
        }
      } catch (e) {
        console.warn("Load failed", e);
      }
    })();
  }, []);

  useEffect(() => {
    (async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ players, settings, roundNumber }));
      } catch (e) {
        console.warn("Save failed", e);
      }
    })();
  }, [players, settings, roundNumber]);

  const addPlayer = (name: string) => {
    const p: Player = {
      id: `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
      name: name.trim(),
      totalScore: 0,
      eliminated: false,
    };
    setPlayers((prev) => [...prev, p]);
  };

  const removePlayer = (id: string) => {
    setPlayers((prev) => prev.filter((p) => p.id !== id));
  };

  const setNumUndercover = (n: number) => {
    if (n < 1) return;
    if (n >= players.length) return;
    setSettings((s) => ({ ...s, numUndercover: n }));
  };

  // Start a new round: reset eliminated flags, assign roles & words
  const startRound = () => {
    if (players.length < 3) return;
    if (settings.numUndercover < 1 || settings.numUndercover >= players.length) return;

    // reset eliminated flags
    const basePlayers = players.map((p) => ({ ...p, eliminated: false }));

    // pick undercover indices randomly
    const indices = shuffle(Array.from(Array(basePlayers.length).keys()));
    const undercoverSet = new Set(indices.slice(0, settings.numUndercover));

    // Choose pair for this round (close words)
    const pair = generatePairWords();

    const assigned = basePlayers.map((p, idx) => {
      const role = undercoverSet.has(idx) ? "undercover" : "civilian";
      const word = role === "undercover" ? pair.undercover : pair.civilian;
      return { ...p, role, word };
    });

    setPlayers(assigned);
    setRoundNumber((r) => r + 1);
  };

  // For "pick card" flow: return player at index among non-eliminated players
  const assignNextReveal = (index: number) => {
    const remaining = players.filter((p) => !p.eliminated);
    if (index < 0 || index >= remaining.length) return null;
    return remaining[index];
  };

  // eliminate a player (by id) and evaluate round end & scoring
  const markEliminated = (id: string) => {
    const eliminatedPlayer = players.find((p) => p.id === id);
    if (!eliminatedPlayer) return { };
    const updatedPlayers = players.map((p) => (p.id === id ? { ...p, eliminated: true } : p));
    setPlayers(updatedPlayers);

    // compute remaining counts after elimination
    const remaining = updatedPlayers.filter((p) => !p.eliminated);
    const numUnder = remaining.filter((p) => p.role === "undercover").length;
    const numCiv = remaining.filter((p) => p.role === "civilian").length;

    // check end conditions
    if (numUnder === 0) {
      // civilians win
      const newPlayers = applyRoundScoring(updatedPlayers, "civilians");
      setPlayers(newPlayers);
      return { eliminatedPlayer, endRound: true, winner: "civilians" as const };
    }
    if (numUnder >= numCiv) {
      const newPlayers = applyRoundScoring(updatedPlayers, "undercovers");
      setPlayers(newPlayers);
      return { eliminatedPlayer, endRound: true, winner: "undercovers" as const };
    }

    // continue
    setPlayers(updatedPlayers);
    return { eliminatedPlayer, endRound: false, winner: null };
  };

  const resetRoundState = () => {
    setPlayers((prev) => prev.map((p) => ({ ...p, eliminated: false, role: undefined, word: undefined })));
  };

  const resetAll = () => {
    setPlayers([]);
    setSettings({ numUndercover: 1, timerEnabled: false, timerSeconds: 30 });
    setRoundNumber(0);
  };

  return (
    <GameContext.Provider
      value={{
        players,
        settings,
        roundNumber,
        addPlayer,
        removePlayer,
        setNumUndercover,
        startRound,
        assignNextReveal,
        markEliminated,
        resetRoundState,
        resetAll,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
