import * as Font from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import * as SystemUI from "expo-system-ui";
import React, { useEffect } from "react";

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  useEffect(() => {
    async function prepare() {
      try {
        // Load any custom fonts if needed
        await Font.loadAsync({
          // Add custom fonts here if needed
        });

        // Set system UI
        await SystemUI.setBackgroundColorAsync("#0f0f1e");

        // Delay a bit for visual effect
        await new Promise((resolve) => setTimeout(resolve, 1000));
      } catch (e) {
        console.warn(e);
      } finally {
        // Tell the splash screen to hide after we finish
        await SplashScreen.hideAsync();
      }
    }

    prepare();
  }, []);

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animationEnabled: true,
        cardStyle: { backgroundColor: "#0f0f1e" },
      }}
    >
      {/* Onboarding */}
      <Stack.Screen name="index" options={{ animationEnabled: false }} />

      {/* Main app screens */}
      <Stack.Screen
        name="menu"
        options={{
          gestureEnabled: false,
          animationEnabled: true,
        }}
      />

      <Stack.Screen
        name="game-modes"
        options={{
          presentation: "modal",
          animationEnabled: true,
        }}
      />

      <Stack.Screen
        name="gameplay"
        options={{
          gestureEnabled: false,
          animationEnabled: true,
        }}
      />

      <Stack.Screen
        name="winner"
        options={{
          animationEnabled: true,
        }}
      />

      <Stack.Screen
        name="multiplayer"
        options={{
          presentation: "modal",
          animationEnabled: true,
        }}
      />

      <Stack.Screen
        name="about"
        options={{
          presentation: "modal",
        }}
      />
    </Stack>
  );
}
