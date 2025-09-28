import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function WordCard({ word }: { word?: string }) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>Your secret word is</Text>
      <View style={styles.box}>
        <Text style={styles.word}>{word || "—"}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { alignItems: "center", padding: 16 },
  label: { fontWeight: "600", marginBottom: 8 },
  box: {
    width: "90%",
    padding: 20,
    borderWidth: 1,
    borderRadius: 8,
    borderColor: "#ddd",
    backgroundColor: "#fff",
    alignItems: "center",
  },
  word: { fontSize: 20, fontWeight: "800" },
});
