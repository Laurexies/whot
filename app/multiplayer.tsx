/**
 * Multiplayer Screen
 */

import { Button, Container, SectionHeader } from "@components/UI";
import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function MultiplayerScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Container edges="all">
        <SectionHeader title="Multiplayer" subtitle="Coming Soon" />

        <View style={styles.infoCard}>
          <Text style={styles.infoText}>
            🚀 Local multiplayer over WiFi/Hotspot will be available soon!
            {"\n\n"}
            Features:{"\n"}
            {"\n"}• Play with 2-6 players{"\n"}• Auto-discover nearby devices
            {"\n"}• Real-time game synchronization{"\n"}• No internet required
          </Text>
        </View>

        <Button
          title="Back"
          onPress={() => router.back()}
          variant="secondary"
          size="large"
          fullWidth
        />
      </Container>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f0f1e",
  },
  infoCard: {
    backgroundColor: "#1e1e2e",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    marginVertical: 20,
  },
  infoText: {
    fontSize: 14,
    color: "#b0b0c0",
    lineHeight: 20,
  },
});
