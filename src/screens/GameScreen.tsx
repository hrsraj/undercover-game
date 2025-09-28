import React, { useContext, useState } from "react";
import { View, Text, Button, Modal, Alert } from "react-native";
import styles from "../utils/styles";
import { GameContext } from "../context/GameContext";
import WordCard from "../components/WordCard";

export default function GameScreen({ navigation }: any) {
  const { players, roundNumber, assignNextReveal } = useContext<any>(GameContext);
  const [assignIndex, setAssignIndex] = useState(0);
  const [revealModalVisible, setRevealModalVisible] = useState(false);
  const [currentPlayer, setCurrentPlayer] = useState<any>(null);

  const onPickCard = () => {
    const player = assignNextReveal(assignIndex);
    if (!player) {
      // all assigned -> go to describe (we'll go directly to voting flow start)
      Alert.alert("All assigned", "Proceed to description and voting.");
      navigation.navigate("Elimination");
      return;
    }
    setCurrentPlayer(player);
    setRevealModalVisible(true);
  };

  const doneReveal = () => {
    setRevealModalVisible(false);
    setAssignIndex((i) => i + 1);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Round {roundNumber} — Card pick</Text>
      <Text>Remaining to assign: {Math.max(0, players.filter((p:any) => !p.eliminated).length - assignIndex)}</Text>

      <View style={{ height: 12 }} />
      <Button title="Pick Card (for current player)" onPress={onPickCard} />
      <View style={{ height: 8 }} />
      <Button title="Skip to Voting" onPress={() => navigation.navigate("Elimination")} />

      <Modal visible={revealModalVisible} transparent animationType="fade">
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "rgba(0,0,0,0.4)" }}>
          <View style={{ width: "85%", backgroundColor: "#fff", padding: 16, borderRadius: 8 }}>
            <Text style={{ fontWeight: "700", marginBottom: 8 }}>{currentPlayer?.name}, your secret word is:</Text>
            <WordCard word={currentPlayer?.word} />
            <View style={{ height: 12 }} />
            <Button title="Done — Pass to next person" onPress={doneReveal} />
          </View>
        </View>
      </Modal>
    </View>
  );
}
