import React, { useContext, useState } from "react";
import { View, Text, TextInput, FlatList, Button, Alert } from "react-native";
import { GameContext } from "../context/GameContext";
import PlayerCard from "../components/PlayerCard";
import styles from "../utils/styles";

export default function PlayerSetupScreen({ navigation }: any) {
  const { players, addPlayer, removePlayer, setNumUndercover, startRound, settings } = useContext<any>(GameContext);
  const [name, setName] = useState("");

  const onStart = () => {
    if (players.length < 3) {
      Alert.alert("Add players", "Minimum 3 players required.");
      return;
    }
    if (settings.numUndercover < 1 || settings.numUndercover >= players.length) {
      Alert.alert("Undercovers", "Set undercovers to at least 1 and less than players.");
      return;
    }
    startRound();
    navigation.navigate("Game");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Players (clockwise)</Text>
      <TextInput
        placeholder="Player name"
        value={name}
        onChangeText={setName}
        style={{ borderWidth: 1, padding: 8, marginBottom: 8 }}
      />
      <Button
        title="Add player"
        onPress={() => {
          if (!name.trim()) return;
          addPlayer(name.trim());
          setName("");
        }}
      />
      <View style={{ height: 12 }} />
      <Text style={styles.subtitle}>Players ({players.length})</Text>
      <FlatList
        data={players}
        keyExtractor={(p: any) => p.id}
        renderItem={({ item }: any) => (
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <PlayerCard player={item} />
            <Button title="Remove" onPress={() => removePlayer(item.id)} />
          </View>
        )}
      />

      <View style={{ height: 12 }} />
      <Text>Undercovers: {settings.numUndercover}</Text>
      <View style={{ flexDirection: "row", marginTop: 8 }}>
        <Button title="-" onPress={() => setNumUndercover(Math.max(1, settings.numUndercover - 1))} />
        <View style={{ width: 12 }} />
        <Button title="+" onPress={() => setNumUndercover(Math.min(players.length - 1, settings.numUndercover + 1))} />
      </View>

      <View style={{ height: 12 }} />
      <Button title="Start Round" onPress={onStart} />
      <View style={{ height: 8 }} />
      <Button title="Back" onPress={() => navigation.goBack()} />
    </View>
  );
}
