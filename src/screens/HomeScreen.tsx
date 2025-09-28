import React from "react";
import { View, Text, Button } from "react-native";
import styles from "../utils/styles";

export default function HomeScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Undercover</Text>
      <Text style={{ marginBottom: 12 }}>Social pass-the-phone party game</Text>
      <Button title="New Game (Add players)" onPress={() => navigation.navigate("PlayerSetup")} />
      <View style={{ height: 8 }} />
      <Button title="Continue (Scores)" onPress={() => navigation.navigate("Score")} />
    </View>
  );
}
