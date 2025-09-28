import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { GameProvider } from "./src/context/GameContext";

import SplashScreen from "./src/screens/SplashScreen";
import HomeScreen from "./src/screens/HomeScreen";
import PlayerSetupScreen from "./src/screens/PlayerSetupScreen";
import GameScreen from "./src/screens/GameScreen";
import EliminationScreen from "./src/screens/EliminationScreen";
import ScoreScreen from "./src/screens/ScoreScreen";

const Stack = createStackNavigator();

export default function App() {
  return (
    <GameProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Splash" component={SplashScreen} />
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="PlayerSetup" component={PlayerSetupScreen} />
          <Stack.Screen name="Game" component={GameScreen} />
          <Stack.Screen name="Elimination" component={EliminationScreen} />
          <Stack.Screen name="Score" component={ScoreScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </GameProvider>
  );
}
