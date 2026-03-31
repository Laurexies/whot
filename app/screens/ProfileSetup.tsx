/**
 * Profile Setup Screen - First Launch Experience
 */

import { Avatar, AvatarSelector, PREDEFINED_AVATARS } from "@components/Avatar";
import { Button, Container, Divider, SectionHeader } from "@components/UI";
import { useGameStore } from "@store/gameStore";
import { useUserStore } from "@store/userStore";
import { isValidDisplayName } from "@utils/helpers";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

export function ProfileSetupScreen() {
  const router = useRouter();
  const createProfile = useUserStore((state) => state.createProfile);
  const initializeGame = useGameStore((state) => state.initializeGame);

  const [displayName, setDisplayName] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState(PREDEFINED_AVATARS[0]);
  const [isLoading, setIsLoading] = useState(false);

  const handleCreateProfile = async () => {
    // Validation
    if (!displayName.trim()) {
      Alert.alert("Error", "Please enter a display name");
      return;
    }

    if (!isValidDisplayName(displayName)) {
      Alert.alert("Error", "Display name must be between 1-8 characters");
      return;
    }

    setIsLoading(true);

    try {
      // Create profile
      createProfile(displayName, selectedAvatar);

      // Navigate to main menu
      setTimeout(() => {
        router.replace("/menu");
      }, 500);
    } catch (error) {
      Alert.alert("Error", "Failed to create profile");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const charCount = displayName.length;
  const maxChars = 8;

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Container edges="all">
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Welcome to Whot!</Text>
            <Text style={styles.subtitle}>
              Set up your profile to get started
            </Text>
          </View>

          <Divider style={styles.divider} />

          {/* Avatar Selection Section */}
          <SectionHeader title="Choose Your Avatar" />

          <View style={styles.avatarPreview}>
            <Avatar avatar={selectedAvatar} size="large" />
          </View>

          <AvatarSelector
            selectedAvatar={selectedAvatar}
            onSelect={setSelectedAvatar}
          />

          <Divider style={styles.divider} />

          {/* Display Name Section */}
          <SectionHeader title="Display Name" />

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Enter your name (max 8 characters)"
              placeholderTextColor="#6b7c8c"
              value={displayName}
              onChangeText={setDisplayName}
              maxLength={maxChars}
              editable={!isLoading}
              autoCapitalize="none"
              autoComplete="off"
            />
            <Text
              style={[
                styles.charCount,
                charCount === maxChars && styles.charCountMax,
              ]}
            >
              {charCount}/{maxChars}
            </Text>
          </View>

          <Text style={styles.hint}>💡 You can use emojis in your name!</Text>

          <Divider style={styles.divider} />

          {/* Profile Preview */}
          <SectionHeader title="Preview" />

          <View style={styles.previewCard}>
            <View style={styles.previewContent}>
              <Avatar avatar={selectedAvatar} size="medium" />
              <View style={styles.previewInfo}>
                <Text style={styles.previewName}>
                  {displayName || "Your Name"}
                </Text>
                <Text style={styles.previewStatus}>Ready to play!</Text>
              </View>
            </View>
          </View>

          {/* CTA */}
          <View style={styles.actionContainer}>
            <Button
              title={isLoading ? "Setting up..." : "Create Profile"}
              onPress={handleCreateProfile}
              loading={isLoading}
              disabled={!displayName.trim() || isLoading}
              size="large"
              fullWidth
            />
          </View>

          {/* Footer Info */}
          <Text style={styles.footerText}>
            You can always change your avatar and name in settings
          </Text>
        </Container>
      </ScrollView>
    </KeyboardAvoidingView>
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
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingVertical: 20,
  },
  header: {
    alignItems: "center",
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#ffffff",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#b0b0c0",
  },
  divider: {
    marginVertical: 20,
  },
  avatarPreview: {
    alignItems: "center",
    marginBottom: 24,
  },
  inputContainer: {
    marginBottom: 12,
  },
  input: {
    backgroundColor: "#1e1e2e",
    borderWidth: 2,
    borderColor: "#2a4a5a",
    borderRadius: 12,
    padding: 14,
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 8,
  },
  charCount: {
    alignSelf: "flex-end",
    fontSize: 12,
    color: "#7a8a9a",
  },
  charCountMax: {
    color: "#ffd700",
    fontWeight: "600",
  },
  hint: {
    fontSize: 12,
    color: "#b0b0c0",
    marginBottom: 16,
  },
  previewCard: {
    backgroundColor: "#1e1e2e",
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.1)",
    marginBottom: 24,
  },
  previewContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  previewInfo: {
    flex: 1,
  },
  previewName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#ffffff",
    marginBottom: 4,
  },
  previewStatus: {
    fontSize: 12,
    color: "#7a8a9a",
  },
  actionContainer: {
    marginBottom: 24,
  },
  footerText: {
    fontSize: 11,
    color: "#6b7c8c",
    textAlign: "center",
    fontStyle: "italic",
  },
});
