import React, { useEffect } from "react";
import { View, Text } from "react-native";
import styles from "../utils/styles";

export default function SplashScreen({ navigation }: any) {
  useEffect(() => {
    const t = setTimeout(() => navigation.replace("Home"), 1000);
    return () => clearTimeout(t);
  }, []);
  return (
    <View style={[styles.container, styles.center]}>
      <Text style={styles.title}>Undercover</Text>
      <Text style={{ marginTop: 8 }}>Find the undercover — pass the phone</Text>
    </View>
  );
}
