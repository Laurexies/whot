/**
 * Game Modes Selection Screen
 */

import { Button, Container, SectionHeader } from "@components/UI";
import { Player } from "@engine/types";
import { useGameStore } from "@store/gameStore";
import { useUserStore } from "@store/userStore";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function GameModesScreen() {
  const router = useRouter();
  const profile = useUserStore((state) => state.profile);
  const initializeGame = useGameStore((state) => state.initializeGame);
  const updateSettings = useGameStore((state) => state.updateSettings);

  const [selectedDifficulty, setSelectedDifficulty] = useState<
    "beginner" | "hard"
  >("hard");
  const [selectedPlayerCount, setSelectedPlayerCount] = useState(4);

  const handleStartGame = () => {
    if (!profile) return;

    // Create players (1 human + 3 AI)
    const players: Player[] = [
      {
        id: profile.id,
        name: profile.displayName,
        avatar: profile.avatar,
        isAI: false,
        hand: [],
        eliminated: false,
        totalScore: 0,
        roundWins: 0,
      },
    ];

    // Add AI players
    const aiNames = ["Computer 1", "Computer 2", "Computer 3"];
    for (let i = 0; i < selectedPlayerCount - 1; i++) {
      players.push({
        id: `ai_${i}`,
        name: aiNames[i],
        avatar: ["🤖", "👾", "🎮"][i],
        isAI: true,
        difficulty: selectedDifficulty,
        hand: [],
        eliminated: false,
        totalScore: 0,
        roundWins: 0,
      });
    }

    // Initialize game
    initializeGame(players, {
      enablePickThree: true,
      aiDifficulty: selectedDifficulty,
      soundEnabled: true,
      hapticEnabled: true,
      animationSpeed: "normal",
      playerCount: selectedPlayerCount,
    });

    router.push("/gameplay");
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Container edges="all">
        <SectionHeader title="Game Mode" subtitle="Choose your difficulty" />

        {/* Difficulty Selection */}
        <View style={styles.section}>
          <Text style={styles.label}>AI Difficulty</Text>
          <View style={styles.optionsGrid}>
            {["beginner", "hard"].map((diff) => (
              <Pressable
                key={diff}
                onPress={() => setSelectedDifficulty(diff as any)}
                style={[
                  styles.optionCard,
                  selectedDifficulty === diff && styles.optionCardSelected,
                ]}
              >
                <Text style={styles.optionEmoji}>
                  {diff === "beginner" ? "😊" : "🧠"}
                </Text>
                <Text style={styles.optionTitle}>
                  {diff === "beginner" ? "Beginner" : "Hard"}
                </Text>
                <Text style={styles.optionDesc}>
                  {diff === "beginner" ? "Easy AI" : "Strategic AI"}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Player Count Selection */}
        <View style={styles.section}>
          <Text style={styles.label}>Number of Players</Text>
          <View style={styles.playerCountButtons}>
            {[2, 3, 4].map((count) => (
              <Pressable
                key={count}
                onPress={() => setSelectedPlayerCount(count)}
                style={[
                  styles.countButton,
                  selectedPlayerCount === count && styles.countButtonSelected,
                ]}
              >
                <Text
                  style={[
                    styles.countText,
                    selectedPlayerCount === count && styles.countTextSelected,
                  ]}
                >
                  {count}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Game Info */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Game Setup</Text>
          <Text style={styles.infoText}>
            Players: {selectedPlayerCount} (You + {selectedPlayerCount - 1} AI)
            {"\n"}
            Difficulty: {selectedDifficulty === "beginner" ? "Easy" : "Hard"}
            {"\n"}
            First to empty hand wins each round
          </Text>
        </View>

        {/* Start Button */}
        <Button
          title="Start Game"
          onPress={handleStartGame}
          size="large"
          fullWidth
        />

        {/* Cancel Button */}
        <Button
          title="Cancel"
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
  section: {
    marginVertical: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#ffffff",
    marginBottom: 12,
  },
  optionsGrid: {
    flexDirection: "row",
    gap: 12,
  },
  optionCard: {
    flex: 1,
    backgroundColor: "#1e1e2e",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.1)",
  },
  optionCardSelected: {
    borderColor: "#ffd700",
    backgroundColor: "rgba(255,215,0,0.05)",
  },
  optionEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  optionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#ffffff",
    marginBottom: 4,
  },
  optionDesc: {
    fontSize: 12,
    color: "#b0b0c0",
    textAlign: "center",
  },
  playerCountButtons: {
    flexDirection: "row",
    gap: 12,
  },
  countButton: {
    flex: 1,
    backgroundColor: "#1e1e2e",
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.1)",
  },
  countButtonSelected: {
    borderColor: "#ffd700",
    backgroundColor: "rgba(255,215,0,0.1)",
  },
  countText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#b0b0c0",
  },
  countTextSelected: {
    color: "#ffd700",
  },
  infoCard: {
    backgroundColor: "#1e1e2e",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    marginVertical: 20,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#ffd700",
    marginBottom: 8,
  },
  infoText: {
    fontSize: 12,
    color: "#b0b0c0",
    lineHeight: 18,
  },
});
