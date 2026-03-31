/**
 * Gameplay Screen - Main Game Play Experience
 */

import { ConfettiAnimation, GlowAnimation } from "@components/Animations";
import { PlayerProfile } from "@components/Avatar";
import { Button, Container } from "@components/UI";
import { CardStack, WhotCard } from "@components/WhotCard";
import { DeckEngine } from "@engine/deck";
import { RuleEngine } from "@engine/rules";
import { useGameHaptics } from "@hooks/useGame";
import { useGameStore } from "@store/gameStore";
import { useUserStore } from "@store/userStore";
import { GameAudioManager } from "@utils/audio";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    Alert,
    Dimensions,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View
} from "react-native";

const { width, height } = Dimensions.get("window");

export function GameplayScreen() {
  const router = useRouter();
  const gameState = useGameStore((state) => state.gameState);
  const playCard = useGameStore((state) => state.playCard);
  const drawCards = useGameStore((state) => state.drawCards);
  const processAITurn = useGameStore((state) => state.processAITurn);
  const recordGameResult = useUserStore((state) => state.recordGameResult);

  const [audioManager] = useState<GameAudioManager>(new GameAudioManager());
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [showingWinner, setShowingWinner] = useState(false);
  const haptics = useGameHaptics();

  useEffect(() => {
    const init = async () => {
      await audioManager.initialize();
    };
    init();

    return () => {
      audioManager.cleanup();
    };
  }, [audioManager]);

  // Auto-play AI turns
  useEffect(() => {
    if (!gameState || gameState.gameStatus !== "playing") return;

    const currentPlayer = gameState.players[gameState.currentPlayerIndex];
    if (!currentPlayer.isAI) return;

    const aiTimer = setTimeout(() => {
      processAITurn();
    }, 800);

    return () => clearTimeout(aiTimer);
  }, [gameState, processAITurn]);

  // Check for winners
  useEffect(() => {
    if (!gameState) return;

    const winner = RuleEngine.checkWinner(gameState);
    if (winner !== null) {
      setShowingWinner(true);
      audioManager.playGameWin();
    }
  }, [gameState?.topCard, audioManager]);

  if (!gameState) {
    return (
      <Container>
        <Text>Loading game...</Text>
      </Container>
    );
  }

  const currentPlayer = gameState.players[gameState.currentPlayerIndex];
  const isPlayerTurn =
    !currentPlayer.isAI && gameState.gameStatus === "playing";
  const playableCards =
    currentPlayer.hand.length > 0 && gameState.topCard
      ? DeckEngine.getPlayableCards(currentPlayer.hand, gameState.topCard)
      : currentPlayer.hand;

  const handleCardPress = (cardId: string) => {
    if (!isPlayerTurn) return;
    setSelectedCard(selectedCard === cardId ? null : cardId);
  };

  const handlePlayCard = () => {
    if (!selectedCard || !isPlayerTurn) return;

    const card = currentPlayer.hand.find((c) => c.id === selectedCard);
    if (!card) return;

    try {
      playCard(gameState.currentPlayerIndex, card);
      setSelectedCard(null);
      haptics.onCardPlay();
      audioManager.playCardEffect(card.number);
    } catch (error) {
      Alert.alert("Invalid Move", "You cannot play this card");
      console.error(error);
    }
  };

  const handleDrawCard = () => {
    if (!isPlayerTurn) return;
    drawCards(gameState.currentPlayerIndex, 1);
    haptics.onCardDraw();
  };

  const canPlayCard = selectedCard
    ? playableCards.some((c) => c.id === selectedCard)
    : false;

  // Render opponent hands (top and sides)
  const renderOpponents = () => {
    const opponents = gameState.players.slice(0, 3);

    return (
      <View style={styles.opponentContainer}>
        {opponents.map((opponent, idx) => (
          <View key={opponent.id} style={styles.opponentSlot}>
            <PlayerProfile
              name={opponent.name}
              avatar={opponent.avatar}
              cardCount={opponent.hand.length}
              isCurrentTurn={
                gameState.currentPlayerIndex ===
                gameState.players.indexOf(opponent)
              }
              isEliminated={opponent.eliminated}
            />
            <CardStack cardCount={opponent.hand.length} />
          </View>
        ))}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.roundText}>Round {gameState.roundNumber}</Text>
          <Text style={styles.statusText}>
            {gameState.gameStatus === "playing"
              ? `${gameState.players.length - gameState.players.filter((p) => p.eliminated).length} players remaining`
              : "Game Over"}
          </Text>
        </View>

        <View style={styles.deckInfo}>
          <CardStack cardCount={gameState.deck.length} />
          <Text style={styles.deckCount}>{gameState.deck.length}</Text>
        </View>
      </View>

      {/* Opponents */}
      {renderOpponents()}

      {/* Discard Pile and Top Card */}
      <View style={styles.tableArea}>
        <View style={styles.discardSection}>
          <Text style={styles.discardLabel}>Discard Pile</Text>
          {gameState.topCard ? (
            <GlowAnimation active={gameState.gameStatus === "playing"}>
              <WhotCard card={gameState.topCard} faceUp />
            </GlowAnimation>
          ) : (
            <View style={styles.emptyPile} />
          )}
        </View>
      </View>

      {/* Player Hand */}
      <View style={styles.playerArea}>
        <Text style={styles.handsLabel}>Your Hand</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.handContainer}
        >
          {currentPlayer.hand.map((card) => (
            <Pressable key={card.id} onPress={() => handleCardPress(card.id)}>
              <WhotCard
                card={card}
                faceUp
                selected={selectedCard === card.id}
                animating={gameState.gameStatus !== "playing"}
              />
            </Pressable>
          ))}
        </ScrollView>
      </View>

      {/* Action Buttons */}
      {isPlayerTurn && (
        <View style={styles.actionBar}>
          <Button
            title="Play Card"
            onPress={handlePlayCard}
            disabled={!canPlayCard || !selectedCard}
            size="medium"
            fullWidth
          />
          <Button
            title="Draw Card"
            onPress={handleDrawCard}
            disabled={playableCards.length > 0 && canPlayCard}
            variant="secondary"
            size="medium"
            fullWidth
          />
        </View>
      )}

      {!isPlayerTurn && (
        <View style={styles.waitingBar}>
          <Text style={styles.waitingText}>
            Waiting for {currentPlayer.name}...
          </Text>
        </View>
      )}

      {/* Winner Animation */}
      {showingWinner && <ConfettiAnimation />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f0f1e",
    paddingHorizontal: 12,
    paddingTop: 12,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.1)",
    marginBottom: 12,
  },
  roundText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#ffd700",
  },
  statusText: {
    fontSize: 12,
    color: "#b0b0c0",
    marginTop: 2,
  },
  deckInfo: {
    alignItems: "center",
  },
  deckCount: {
    fontSize: 12,
    fontWeight: "600",
    color: "#ffffff",
    marginTop: 4,
  },
  opponentContainer: {
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 4,
    marginBottom: 12,
  },
  opponentSlot: {
    flex: 1,
    alignItems: "center",
  },
  tableArea: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 20,
  },
  discardSection: {
    alignItems: "center",
  },
  discardLabel: {
    fontSize: 12,
    color: "#b0b0c0",
    marginBottom: 8,
  },
  emptyPile: {
    width: 60,
    height: 90,
    backgroundColor: "#1e1e2e",
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.1)",
    borderStyle: "dashed",
  },
  playerArea: {
    height: 120,
    paddingVertical: 8,
  },
  handsLabel: {
    fontSize: 12,
    color: "#b0b0c0",
    marginBottom: 8,
    marginHorizontal: 4,
  },
  handContainer: {
    gap: 8,
    paddingHorizontal: 4,
  },
  actionBar: {
    flexDirection: "row",
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 4,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.1)",
  },
  waitingBar: {
    paddingVertical: 16,
    paddingHorizontal: 4,
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.1)",
  },
  waitingText: {
    fontSize: 14,
    color: "#b0b0c0",
    fontStyle: "italic",
  },
});
