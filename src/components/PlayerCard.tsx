import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Player } from "../models/Player";

export default function PlayerCard({ player }: { player: Player }) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{player.name}</Text>
      <Text>Score: {player.totalScore}</Text>
      <Text>{player.eliminated ? "Eliminated" : "Alive"}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 10,
    borderRadius: 8,
    backgroundColor: "#fff",
    marginVertical: 6,
    elevation: 1,
  },
  name: { fontWeight: "700", fontSize: 16 },
});
