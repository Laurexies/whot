/**
 * Winner Screen - Game Completion and Results
 */

import { ConfettiAnimation } from "@components/Animations";
import { Avatar } from "@components/Avatar";
import {
    Button,
    Container,
    Divider,
    SectionHeader,
    Stat,
} from "@components/UI";
import { RuleEngine } from "@engine/rules";
import { useGameStore } from "@store/gameStore";
import { useUserStore } from "@store/userStore";
import { getOrdinal } from "@utils/helpers";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";

export function WinnerScreen() {
  const router = useRouter();
  const gameState = useGameStore((state) => state.gameState);
  const recordGameResult = useUserStore((state) => state.recordGameResult);
  const [isRecording, setIsRecording] = useState(true);

  useEffect(() => {
    if (isRecording && gameState) {
      const winner = RuleEngine.getGameWinner(gameState);
      if (winner) {
        recordGameResult("singleplayer", winner.id === gameState.players[0].id);
      }
      setIsRecording(false);
    }
  }, [gameState, isRecording, recordGameResult]);

  if (!gameState) {
    return (
      <Container>
        <Text>Loading results...</Text>
      </Container>
    );
  }

  const winner = RuleEngine.getGameWinner(gameState);
  const isPlayerWinner = winner && winner.id === gameState.players[0].id;

  // Calculate final scores
  const finalScores = gameState.players.map((p) => ({
    player: p,
    score: p.hand.reduce((sum, card) => sum + card.value, 0),
    position:
      p.eliminated || p.hand.length === 0
        ? gameState.players.filter((pp) => {
            const s = pp.hand.reduce((sum, card) => sum + card.value, 0);
            return s > p.hand.reduce((sum, card) => sum + card.value, 0);
          }).length + 1
        : 0,
  }));

  finalScores.sort((a, b) => a.position - b.position);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {isPlayerWinner && <ConfettiAnimation />}

        <Container edges="all">
          {/* Winner Announcement */}
          <View style={styles.announcement}>
            {isPlayerWinner ? (
              <>
                <Text style={styles.congratsText}>🎉 CONGRATULATIONS! 🎉</Text>
                <Text style={styles.subtitle}>You Won!</Text>
              </>
            ) : (
              <>
                <Text style={styles.subtitle}>Game Over</Text>
              </>
            )}
          </View>

          {/* Winner Card */}
          {winner && (
            <>
              <Divider />
              <View style={styles.winnerCard}>
                <View style={styles.medalEmoji}>
                  <Text style={styles.medal}>🏆</Text>
                </View>
                <Avatar avatar={winner.avatar} size="large" />
                <Text style={styles.winnerName}>{winner.name}</Text>
                <Text style={styles.winnerSubtitle}>Champion</Text>
              </View>
              <Divider />
            </>
          )}

          {/* Final Results */}
          <SectionHeader
            title={`Final Results - Round ${gameState.roundNumber}`}
          />

          <View style={styles.resultsContainer}>
            {finalScores.map((result, index) => (
              <View key={result.player.id} style={styles.resultItem}>
                <View style={styles.resultRank}>
                  <Text style={styles.rankNumber}>{getOrdinal(index + 1)}</Text>
                </View>

                <Avatar avatar={result.player.avatar} size="medium" />

                <View style={styles.resultInfo}>
                  <Text style={styles.resultName} numberOfLines={1}>
                    {result.player.name}
                  </Text>
                  <Text style={styles.resultSubtitle}>
                    {result.player.isAI ? "AI" : "You"}
                  </Text>
                </View>

                <View style={styles.resultScore}>
                  <Text style={styles.resultScoreValue}>{result.score}</Text>
                  <Text style={styles.resultScoreLabel}>Points</Text>
                </View>
              </View>
            ))}
          </View>

          <Divider style={styles.largeDivider} />

          {/* Game Stats */}
          <SectionHeader title="Game Statistics" />

          <View style={styles.statsGrid}>
            <View style={styles.statBox}>
              <Stat label="Duration" value={`Round ${gameState.roundNumber}`} />
            </View>
            <View style={styles.statBox}>
              <Stat label="Total Played" value={gameState.discardPile.length} />
            </View>
            <View style={styles.statBox}>
              <Stat label="Remaining" value={gameState.deck.length} />
            </View>
          </View>

          <Divider style={styles.largeDivider} />

          {/* Actions */}
          <View style={styles.actionContainer}>
            <Button
              title="Play Again"
              onPress={() => {
                // Reset and start new game with same players
                router.replace("/gameplay");
              }}
              size="large"
              fullWidth
            />
            <Button
              title="Back to Menu"
              onPress={() => {
                router.replace("/menu");
              }}
              variant="secondary"
              size="large"
              fullWidth
            />
          </View>

          {/* Footer */}
          <Text style={styles.footer}>
            {isPlayerWinner
              ? "Well played! Can you win again?"
              : "Better luck next time!"}
          </Text>
        </Container>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f0f1e",
  },
  scrollView: {
    flex: 1,
  },
  announcement: {
    alignItems: "center",
    marginVertical: 20,
  },
  congratsText: {
    fontSize: 32,
    fontWeight: "700",
    color: "#ffd700",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: "#b0b0c0",
  },
  winnerCard: {
    alignItems: "center",
    backgroundColor: "#1e1e2e",
    borderRadius: 12,
    padding: 24,
    borderWidth: 2,
    borderColor: "#ffd700",
    marginVertical: 16,
  },
  medalEmoji: {
    marginBottom: 12,
  },
  medal: {
    fontSize: 48,
  },
  winnerName: {
    fontSize: 22,
    fontWeight: "700",
    color: "#ffffff",
    marginTop: 12,
    marginBottom: 4,
  },
  winnerSubtitle: {
    fontSize: 14,
    color: "#ffd700",
    fontWeight: "600",
  },
  resultsContainer: {
    gap: 12,
    marginVertical: 12,
  },
  resultItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1e1e2e",
    borderRadius: 12,
    padding: 12,
    gap: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  resultRank: {
    backgroundColor: "#ffd700",
    borderRadius: 8,
    width: 36,
    height: 36,
    justifyContent: "center",
    alignItems: "center",
  },
  rankNumber: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1a1a2e",
  },
  resultInfo: {
    flex: 1,
  },
  resultName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#ffffff",
    marginBottom: 2,
  },
  resultSubtitle: {
    fontSize: 12,
    color: "#7a8a9a",
  },
  resultScore: {
    alignItems: "flex-end",
  },
  resultScoreValue: {
    fontSize: 18,
    fontWeight: "700",
    color: "#ff6b6b",
  },
  resultScoreLabel: {
    fontSize: 10,
    color: "#7a8a9a",
  },
  largeDivider: {
    marginVertical: 16,
  },
  statsGrid: {
    flexDirection: "row",
    gap: 12,
    marginVertical: 12,
  },
  statBox: {
    flex: 1,
    backgroundColor: "#1e1e2e",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    alignItems: "center",
  },
  actionContainer: {
    gap: 12,
    marginVertical: 16,
  },
  footer: {
    fontSize: 14,
    color: "#b0b0c0",
    textAlign: "center",
    marginBottom: 12,
    fontStyle: "italic",
  },
});
