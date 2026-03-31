import React, { useEffect } from "react";
import { View, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { useUserStore } from "@store/userStore";

const Index = () => {
  const router = useRouter();
  const profile = useUserStore((state) => state.profile);
  const isFirstLaunch = useUserStore((state) => state.isFirstLaunch);

  useEffect(() => {
    // Small delay to ensure store is hydrated
    const timer = setTimeout(() => {
      if (isFirstLaunch || !profile) {
        // User needs to set up profile
        router.replace("/profile-setup");
      } else {
        // User has profile, go to main menu
        router.replace("/menu");
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [profile, isFirstLaunch, router]);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#0f0f1e",
      }}
    >
      <ActivityIndicator size="large" color="#ffd700" />
    </View>
  );
};

export default Index;
