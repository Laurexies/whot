/**
 * Avatar and Profile Components
 */

import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export interface AvatarProps {
  avatar: string;
  size?: "small" | "medium" | "large";
  onPress?: () => void;
  badge?: string;
}

const avatarPredefined = ["😀", "🎮", "🚀", "😎", "🤖", "👾", "🎯", "⚡"];

export function Avatar({
  avatar,
  size = "medium",
  onPress,
  badge,
}: AvatarProps) {
  const getSizeStyle = () => {
    switch (size) {
      case "small":
        return { width: 32, height: 32, fontSize: 16 };
      case "large":
        return { width: 80, height: 80, fontSize: 40 };
      case "medium":
      default:
        return { width: 56, height: 56, fontSize: 28 };
    }
  };

  const sizeStyle = getSizeStyle();

  return (
    <Pressable onPress={onPress} style={[styles.avatarContainer]}>
      <View
        style={[
          styles.avatar,
          sizeStyle,
          { borderRadius: sizeStyle.width / 2 },
        ]}
      >
        <Text style={[styles.avatarText, { fontSize: sizeStyle.fontSize }]}>
          {avatar}
        </Text>
      </View>
      {badge && (
        <View
          style={[
            styles.badge,
            size === "small" && { width: 16, height: 16 },
            size === "large" && { width: 32, height: 32 },
          ]}
        >
          <Text
            style={[
              styles.badgeText,
              size === "small" && { fontSize: 8 },
              size === "large" && { fontSize: 18 },
            ]}
          >
            {badge}
          </Text>
        </View>
      )}
    </Pressable>
  );
}

export function PlayerProfile({
  name,
  avatar,
  cardCount,
  score,
  isEliminated,
  isCurrentTurn,
  position,
}: {
  name: string;
  avatar: string;
  cardCount: number;
  score?: number;
  isEliminated?: boolean;
  isCurrentTurn?: boolean;
  position?: number;
}) {
  return (
    <View
      style={[
        styles.profileContainer,
        isCurrentTurn && styles.profileCurrentTurn,
        isEliminated && styles.profileEliminated,
      ]}
    >
      <Avatar avatar={avatar} size="medium" />
      <View style={styles.profileInfo}>
        <Text style={styles.profileName} numberOfLines={1}>
          {name}
        </Text>
        <View style={styles.profileStats}>
          <Text style={styles.profileStat}>{cardCount} 🃏</Text>
          {score !== undefined && (
            <Text style={styles.profileStat}>{score} pts</Text>
          )}
          {position && <Text style={styles.profileStat}>#{position}</Text>}
        </View>
      </View>
      {isCurrentTurn && (
        <View style={styles.turnIndicator}>
          <Text style={styles.turnText}>Current</Text>
        </View>
      )}
    </View>
  );
}

export const PREDEFINED_AVATARS = avatarPredefined;

export function AvatarSelector({
  selectedAvatar,
  onSelect,
}: {
  selectedAvatar: string;
  onSelect: (emoji: string) => void;
}) {
  return (
    <View style={styles.selectorContainer}>
      {avatarPredefined.map((emoji, index) => (
        <Pressable
          key={index}
          onPress={() => onSelect(emoji)}
          style={[
            styles.selectorItem,
            selectedAvatar === emoji && styles.selectorItemSelected,
          ]}
        >
          <Text style={styles.selectorEmoji}>{emoji}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  avatarContainer: {
    position: "relative",
  },
  avatar: {
    backgroundColor: "#2a4a5a",
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#1976d2",
  },
  avatarText: {
    fontWeight: "600",
  },
  badge: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#ffd700",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#1a1a2e",
    width: 24,
    height: 24,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
  },
  profileContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1e1e2e",
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.1)",
    gap: 12,
  },
  profileCurrentTurn: {
    borderColor: "#ffd700",
    backgroundColor: "rgba(255,215,0,0.05)",
  },
  profileEliminated: {
    opacity: 0.5,
    borderColor: "rgba(255,255,255,0.05)",
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#ffffff",
    marginBottom: 4,
  },
  profileStats: {
    flexDirection: "row",
    gap: 12,
  },
  profileStat: {
    fontSize: 12,
    color: "#b0b0c0",
  },
  turnIndicator: {
    backgroundColor: "#ffd700",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  turnText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#1a1a2e",
  },
  selectorContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    justifyContent: "center",
  },
  selectorItem: {
    width: "22%",
    aspectRatio: 1,
    backgroundColor: "#1e1e2e",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.1)",
  },
  selectorItemSelected: {
    borderColor: "#ffd700",
    backgroundColor: "rgba(255,215,0,0.1)",
  },
  selectorEmoji: {
    fontSize: 32,
  },
});
