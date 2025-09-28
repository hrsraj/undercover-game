import React, { useContext } from "react";
import { View, Text, Button, FlatList, Alert } from "react-native";
import { GameContext } from "../context/GameContext";
import PlayerCard from "../components/PlayerCard";
import styles from "../utils/styles";

export default function ScoreScreen({ navigation }: any) {
  const { players, resetRoundState, resetAll, startRound } = useContext<any>(GameContext);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Scoreboard</Text>

      <FlatList
        data={players}
        keyExtractor={(p:any) => p.id}
        renderItem={({ item }: any) => <PlayerCard player={item} />}
      />

      <View style={{ height: 12 }} />
      <Button title="Start Next Round (keep players)" onPress={() => { startRound(); navigation.replace("Game"); }} />
      <View style={{ height: 8 }} />
      <Button title="Reset Round State" onPress={() => { resetRoundState(); Alert.alert("Round state reset"); }} />
      <View style={{ height: 8 }} />
      <Button title="Reset All (clear players & scores)" onPress={() => { resetAll(); navigation.replace("Home"); }} />
      <View style={{ height: 8 }} />
      <Button title="Back to Home" onPress={() => navigation.navigate("Home")} />
    </View>
  );
}
