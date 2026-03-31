/**
 * Card Component - Displays a single Whot card
 */

import { Card as CardType } from "@engine/types";
import { getShapeEmoji } from "@utils/helpers";
import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

interface CardProps {
  card: CardType;
  faceUp?: boolean;
  selected?: boolean;
  onPress?: () => void;
  animating?: boolean;
  style?: any;
}

const CARD_WIDTH = 60;
const CARD_HEIGHT = 90;

export function WhotCard({
  card,
  faceUp = true,
  selected = false,
  onPress,
  animating = false,
  style,
}: CardProps) {
  const [pressedIn, setPressedIn] = useState(false);

  const shapeEmoji = getShapeEmoji(card.shape);
  const isWhot = card.isWhot;

  const getCardColor = () => {
    if (!faceUp) return "#4a5a6a"; // Back of card
    switch (card.shape) {
      case "heart":
      case "diamond":
        return "#ef5350"; // Red
      case "spade":
      case "club":
        return "#1a1a2e"; // Dark
      case "star":
        return "#ffd700"; // Gold for Whot
      default:
        return "#2a3a4a";
    }
  };

  const getNumberColor = () => {
    if (!faceUp) return "transparent";
    switch (card.shape) {
      case "heart":
      case "diamond":
        return "#ffffff";
      case "spade":
      case "club":
        return "#ffffff";
      case "star":
        return "#1a1a2e";
      default:
        return "#ffffff";
    }
  };

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => setPressedIn(true)}
      onPressOut={() => setPressedIn(false)}
      style={[
        styles.card,
        {
          width: CARD_WIDTH,
          height: CARD_HEIGHT,
          backgroundColor: getCardColor(),
          transform: [
            { scale: selected ? 1.15 : pressedIn ? 0.95 : 1 },
            { rotateZ: selected ? "-5deg" : "0deg" },
          ],
          opacity: animating ? 0.8 : 1,
          borderWidth: selected ? 3 : 1,
          borderColor: selected ? "#ffd700" : "rgba(255,255,255,0.2)",
        },
        style,
      ]}
    >
      {faceUp ? (
        <>
          {/* Top corner */}
          <View style={styles.cornerTop}>
            <Text style={[styles.number, { color: getNumberColor() }]}>
              {card.number > 9 ? card.number : card.number}
            </Text>
            <Text style={styles.shape}>{shapeEmoji}</Text>
          </View>

          {/* Center */}
          <Text style={[styles.centerShape, { color: getNumberColor() }]}>
            {shapeEmoji}
          </Text>

          {/* Bottom corner (upside down) */}
          <View
            style={[styles.cornerBottom, { transform: [{ rotate: "180deg" }] }]}
          >
            <Text style={[styles.number, { color: getNumberColor() }]}>
              {card.number}
            </Text>
            <Text style={styles.shape}>{shapeEmoji}</Text>
          </View>

          {/* Special card indicator */}
          {[1, 2, 5, 8, 14, 20].includes(card.number) && (
            <View style={styles.specialBadge}>
              <Text style={styles.specialText}>✨</Text>
            </View>
          )}
        </>
      ) : (
        // Card back design
        <>
          <View style={styles.backPattern}>
            <Text style={styles.backText}>W</Text>
          </View>
        </>
      )}
    </Pressable>
  );
}

export function CardStack({
  cardCount,
  style,
}: {
  cardCount: number;
  style?: any;
}) {
  return (
    <View style={[styles.cardStack, style]}>
      {[...Array(Math.min(cardCount, 3))].map((_, i) => (
        <View
          key={i}
          style={[
            styles.stackCard,
            {
              top: i * 4,
              left: i * 4,
              zIndex: i,
            },
          ]}
        />
      ))}
      {cardCount > 0 && <Text style={styles.cardCount}>{cardCount}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 8,
    padding: 4,
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
    elevation: 5,
  },
  cornerTop: {
    position: "absolute",
    top: 2,
    left: 2,
    alignItems: "center",
  },
  cornerBottom: {
    position: "absolute",
    bottom: 2,
    right: 2,
    alignItems: "center",
  },
  number: {
    fontSize: 12,
    fontWeight: "700",
    lineHeight: 14,
  },
  shape: {
    fontSize: 12,
  },
  centerShape: {
    fontSize: 32,
  },
  specialBadge: {
    position: "absolute",
    top: -6,
    right: -6,
    backgroundColor: "#ffd700",
    borderRadius: 12,
    width: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  specialText: {
    fontSize: 12,
  },
  backPattern: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },
  backText: {
    fontSize: 32,
    fontWeight: "700",
    color: "#ffd700",
    opacity: 0.3,
  },
  cardStack: {
    width: 60,
    height: 90,
    justifyContent: "center",
    alignItems: "center",
  },
  stackCard: {
    position: "absolute",
    width: 60,
    height: 90,
    backgroundColor: "#2a4a5a",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  cardCount: {
    position: "absolute",
    bottom: 2,
    right: 2,
    backgroundColor: "#ffd700",
    color: "#1a1a2e",
    fontSize: 10,
    fontWeight: "700",
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 4,
  },
});
