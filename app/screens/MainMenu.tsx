/**
 * Main Menu Screen
 */

import { PulseAnimation } from "@components/Animations";
import { Avatar } from "@components/Avatar";
import { Button, Container, Divider } from "@components/UI";
import { useGameStore } from "@store/gameStore";
import { useUIStore } from "@store/uiStore";
import { useUserStore } from "@store/userStore";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View
} from "react-native";

export function MainMenuScreen() {
  const router = useRouter();
  const profile = useUserStore((state) => state.profile);
  const stats = useUserStore((state) => state.stats);
  const setShowSettings = useUIStore((state) => state.setShowSettings);
  const setShowStatistics = useUIStore((state) => state.setShowStatistics);
  const updateSettings = useGameStore((state) => state.updateSettings);

  const [isLoading, setIsLoading] = useState(false);

  const handlePlaySingleplayer = async () => {
    setIsLoading(true);
    try {
      // Navigate to game mode selection or direct to game with AI
      router.push("/game-modes");
    } finally {
      setIsLoading(false);
    }
  };

  const handlePlayMultiplayer = () => {
    router.push("/multiplayer");
  };

  const handleProfile = () => {
    setShowSettings(true);
  };

  const handleStatistics = () => {
    setShowStatistics(true);
  };

  if (!profile) {
    return null;
  }

  const winRate =
    stats.totalGamesPlayed > 0
      ? Math.round(
          ((stats.singleplayerWins + stats.multiplayerWins) /
            stats.totalGamesPlayed) *
            100,
        )
      : 0;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Container edges="all">
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.appTitle}>🃏 WHOT</Text>
          <Text style={styles.tagline}>Nigerian Card Game</Text>
        </View>

        <Divider />

        {/* Player Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.profileHeader}>
            <Avatar avatar={profile.avatar} size="medium" />
            <View style={styles.profileText}>
              <Text style={styles.profileName}>{profile.displayName}</Text>
              <Text style={styles.profileSub}>
                Level {Math.floor(stats.totalGamesPlayed / 5) + 1}
              </Text>
            </View>
          </View>

          <Divider style={styles.profileDivider} />

          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{stats.totalGamesPlayed}</Text>
              <Text style={styles.statLabel}>Games</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>
                {stats.singleplayerWins + stats.multiplayerWins}
              </Text>
              <Text style={styles.statLabel}>Wins</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{winRate}%</Text>
              <Text style={styles.statLabel}>Win Rate</Text>
            </View>
          </View>
        </View>

        <Divider style={styles.largeDivider} />

        {/* Main Actions */}
        <View style={styles.actionsSection}>
          <Text style={styles.sectionTitle}>Play Game</Text>

          <PulseAnimation active>
            <Button
              title="🎮 Singleplayer (vs AI)"
              onPress={handlePlaySingleplayer}
              loading={isLoading}
              disabled={isLoading}
              size="large"
              fullWidth
              variant="primary"
            />
          </PulseAnimation>

          <Button
            title="👥 Multiplayer (Local)"
            onPress={handlePlayMultiplayer}
            size="large"
            fullWidth
            variant="secondary"
          />
        </View>

        <Divider style={styles.largeDivider} />

        {/* Secondary Actions */}
        <View style={styles.secondaryActions}>
          <Pressable
            style={({ pressed }) => [
              styles.actionItem,
              pressed && styles.actionItemPressed,
            ]}
            onPress={handleStatistics}
          >
            <Text style={styles.actionEmoji}>📊</Text>
            <Text style={styles.actionTitle}>Statistics</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.actionItem,
              pressed && styles.actionItemPressed,
            ]}
            onPress={handleProfile}
          >
            <Text style={styles.actionEmoji}>⚙️</Text>
            <Text style={styles.actionTitle}>Settings</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.actionItem,
              pressed && styles.actionItemPressed,
            ]}
            onPress={() => router.push("/about")}
          >
            <Text style={styles.actionEmoji}>ℹ️</Text>
            <Text style={styles.actionTitle}>About</Text>
          </Pressable>
        </View>

        <Divider style={styles.largeDivider} />

        {/* Game Rules Snippet */}
        <View style={styles.rulesCard}>
          <Text style={styles.rulesTitle}>Quick Rules</Text>
          <Text style={styles.rulesText}>
            • Play cards that match by number or shape{"\n"}• Special cards have
            unique effects{"\n"}• First player to empty hand wins the round
            {"\n"}• Last player standing wins the game!
          </Text>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Made with 💚 for card game lovers
          </Text>
        </View>
      </Container>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f0f1e",
  },
  header: {
    alignItems: "center",
    marginVertical: 24,
  },
  appTitle: {
    fontSize: 40,
    fontWeight: "700",
    color: "#ffd700",
    marginBottom: 4,
  },
  tagline: {
    fontSize: 14,
    color: "#b0b0c0",
    fontStyle: "italic",
  },
  profileCard: {
    backgroundColor: "#1e1e2e",
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: "rgba(255,215,0,0.2)",
    marginVertical: 16,
  },
  profileHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  profileText: {
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#ffffff",
    marginBottom: 2,
  },
  profileSub: {
    fontSize: 12,
    color: "#7a8a9a",
  },
  profileDivider: {
    marginVertical: 12,
  },
  statsGrid: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  statItem: {
    alignItems: "center",
  },
  statValue: {
    fontSize: 22,
    fontWeight: "700",
    color: "#ffd700",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: "#7a8a9a",
  },
  largeDivider: {
    marginVertical: 20,
  },
  actionsSection: {
    gap: 12,
    marginVertical: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#ffffff",
    marginBottom: 8,
  },
  secondaryActions: {
    flexDirection: "row",
    gap: 12,
  },
  actionItem: {
    flex: 1,
    backgroundColor: "#1e1e2e",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  actionItemPressed: {
    backgroundColor: "#2a3a4a",
    borderColor: "#ffd700",
  },
  actionEmoji: {
    fontSize: 28,
    marginBottom: 8,
  },
  actionTitle: {
    fontSize: 12,
    fontWeight: "600",
    color: "#ffffff",
    textAlign: "center",
  },
  rulesCard: {
    backgroundColor: "#1e1e2e",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    marginVertical: 12,
  },
  rulesTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#ffd700",
    marginBottom: 8,
  },
  rulesText: {
    fontSize: 12,
    color: "#b0b0c0",
    lineHeight: 18,
  },
  footer: {
    alignItems: "center",
    marginTop: 24,
    marginBottom: 12,
  },
  footerText: {
    fontSize: 12,
    color: "#6b7c8c",
  },
});
