/**
 * About Screen
 */

import { Button, Container, Divider, SectionHeader } from "@components/UI";
import { useRouter } from "expo-router";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  View
} from "react-native";

export default function AboutScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Container edges="all">
        <SectionHeader title="About Whot" />

        <View style={styles.header}>
          <Text style={styles.appTitle}>🃏 WHOT CARD GAME</Text>
          <Text style={styles.version}>v1.0.0</Text>
        </View>

        <Divider />

        <SectionHeader title="Overview" />
        <View style={styles.card}>
          <Text style={styles.text}>
            Whot is a fast-paced Nigerian card game played with 2-6 players. The
            goal is to be the first to empty your hand and achieve the lowest
            score.
          </Text>
        </View>

        <SectionHeader title="Special Cards" />
        <View style={styles.card}>
          <Text style={styles.cardList}>
            {"1️⃣"} <Text style={styles.bold}>Hold On</Text> - Play again{"\n"}
            {"2️⃣"} <Text style={styles.bold}>Pick Two</Text> - Next player draws
            2 cards{"\n"}
            {"5️⃣"} <Text style={styles.bold}>Pick Three</Text> - Next player
            draws 3 cards{"\n"}
            {"8️⃣"} <Text style={styles.bold}>Suspension</Text> - Skip next
            player{"\n"}
            {"🔷"} <Text style={styles.bold}>Market</Text> - Free draw for
            waiting players{"\n"}
            {"⭐"} <Text style={styles.bold}>Whot</Text> - Wild card, choose
            shape
          </Text>
        </View>

        <SectionHeader title="How to Play" />
        <View style={styles.card}>
          <Text style={styles.text}>
            1. Players start with 3 cards{"\n"}
            2. Take turns playing cards that match the top card by number or
            shape{"\n"}
            3. If no card matches, draw until you get a playable card{"\n"}
            4. First player to empty their hand wins the round{"\n"}
            5. Remaining players' cards are counted, highest score is eliminated
            {"\n"}
            6. Continue until 2 players remain, then play final match{"\n"}
            7. Last player standing wins the game!
          </Text>
        </View>

        <Divider />

        <SectionHeader title="Credits" />
        <View style={styles.card}>
          <Text style={styles.text}>
            Developed with React Native & Expo{"\n"}
            Game Logic: Nigerian Whot Rules{"\n"}
            Built for fun and learning 💚
          </Text>
        </View>

        <SectionHeader title="Feedback" />
        <View style={styles.card}>
          <Text style={styles.text}>
            Have feedback or found a bug?{"\n"}
            Your input helps us improve the game!
          </Text>
        </View>

        {/* Close Button */}
        <View style={styles.buttonContainer}>
          <Button
            title="Close"
            onPress={() => router.back()}
            variant="secondary"
            size="large"
            fullWidth
          />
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
    marginVertical: 12,
  },
  appTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: "#ffd700",
  },
  version: {
    fontSize: 12,
    color: "#b0b0c0",
    marginTop: 4,
  },
  card: {
    backgroundColor: "#1e1e2e",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    marginVertical: 8,
  },
  text: {
    fontSize: 13,
    color: "#b0b0c0",
    lineHeight: 20,
  },
  cardList: {
    fontSize: 13,
    color: "#b0b0c0",
    lineHeight: 22,
  },
  bold: {
    fontWeight: "700",
    color: "#ffffff",
  },
  buttonContainer: {
    marginVertical: 20,
  },
});
