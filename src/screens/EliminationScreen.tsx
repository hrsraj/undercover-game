import React, { useContext, useState } from "react";
import { View, Text, Button, FlatList, Alert } from "react-native";
import styles from "../utils/styles";
import { GameContext } from "../context/GameContext";
import PlayerCard from "../components/PlayerCard";

export default function EliminationScreen({ navigation }: any) {
  const { players, markEliminated } = useContext<any>(GameContext);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const remaining = players.filter((p:any) => !p.eliminated);

  const confirm = () => {
    if (!selectedId) {
      Alert.alert("Select player", "Please select a player to eliminate.");
      return;
    }
    const res = markEliminated(selectedId);
    if (res.endRound) {
      Alert.alert("Round Over", `${res.winner} win!`, [
        { text: "View Scores", onPress: () => navigation.replace("Score") },
      ]);
    } else {
      Alert.alert("Eliminated", `${res.eliminatedPlayer?.name} was a ${res.eliminatedPlayer?.role}`);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Voting / Elimination</Text>
      <Text style={{ marginBottom: 8 }}>Select one player to eliminate (only one per round)</Text>

      <FlatList
        data={remaining}
        keyExtractor={(p:any) => p.id}
        renderItem={({ item }: any) => (
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <PlayerCard player={item} />
            <Button
              title={selectedId === item.id ? "Selected" : "Select"}
              onPress={() => setSelectedId(item.id)}
            />
          </View>
        )}
      />

      <Button title="Confirm Elimination" onPress={confirm} />
      <View style={{ height: 8 }} />
      <Button title="Back to Game" onPress={() => navigation.navigate("Game")} />
    </View>
  );
}
