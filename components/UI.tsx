/**
 * Button Components and Common UI Elements
 */

import React from "react";
import {
    ActivityIndicator,
    GestureResponderEvent,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";

export interface ButtonProps {
  onPress: (e: GestureResponderEvent) => void;
  title: string;
  variant?: "primary" | "secondary" | "danger" | "success";
  size?: "small" | "medium" | "large";
  loading?: boolean;
  disabled?: boolean;
  style?: any;
  icon?: React.ReactNode;
  fullWidth?: boolean;
}

export function Button({
  onPress,
  title,
  variant = "primary",
  size = "medium",
  loading = false,
  disabled = false,
  style,
  icon,
  fullWidth = false,
}: ButtonProps) {
  const getColorScheme = () => {
    switch (variant) {
      case "secondary":
        return { bg: "#2a4a5a", text: "#ffffff" };
      case "danger":
        return { bg: "#c62828", text: "#ffffff" };
      case "success":
        return { bg: "#2e7d32", text: "#ffffff" };
      case "primary":
      default:
        return { bg: "#1976d2", text: "#ffffff" };
    }
  };

  const getSizeStyle = () => {
    switch (size) {
      case "small":
        return { paddingHorizontal: 12, paddingVertical: 8, fontSize: 12 };
      case "large":
        return { paddingHorizontal: 28, paddingVertical: 16, fontSize: 16 };
      case "medium":
      default:
        return { paddingHorizontal: 20, paddingVertical: 12, fontSize: 14 };
    }
  };

  const colors = getColorScheme();
  const sizeStyle = getSizeStyle();

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: disabled ? "#9e9e9e" : colors.bg,
          opacity: pressed ? 0.8 : 1,
          width: fullWidth ? "100%" : "auto",
          paddingHorizontal: sizeStyle.paddingHorizontal,
          paddingVertical: sizeStyle.paddingVertical,
        },
        style,
      ]}
    >
      <View style={styles.buttonContent}>
        {icon && <View style={styles.icon}>{icon}</View>}
        {loading ? (
          <ActivityIndicator color={colors.text} size="small" />
        ) : (
          <Text
            style={[
              styles.buttonText,
              { color: colors.text, fontSize: sizeStyle.fontSize },
            ]}
          >
            {title}
          </Text>
        )}
      </View>
    </Pressable>
  );
}

export function BadgeUI({
  text,
  variant = "primary",
  style,
}: {
  text: string | number;
  variant?: "primary" | "success" | "danger" | "warning";
  style?: any;
}) {
  const getColor = () => {
    switch (variant) {
      case "success":
        return "#4caf50";
      case "danger":
        return "#f44336";
      case "warning":
        return "#ff9800";
      case "primary":
      default:
        return "#2196f3";
    }
  };

  return (
    <View style={[styles.badge, { backgroundColor: getColor() }, style]}>
      <Text style={styles.badgeText}>{text}</Text>
    </View>
  );
}

export function Card({
  children,
  style,
  onPress,
}: {
  children: React.ReactNode;
  style?: any;
  onPress?: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { opacity: pressed ? 0.8 : 1 },
        style,
      ]}
    >
      {children}
    </Pressable>
  );
}

export function Container({
  children,
  style,
  edges = "all",
}: {
  children: React.ReactNode;
  style?: any;
  edges?: "all" | "none" | "bottom" | "top";
}) {
  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: edges === "all" || edges === "top" ? 16 : 0,
          paddingBottom: edges === "all" || edges === "bottom" ? 16 : 0,
          paddingHorizontal: edges === "all" ? 16 : 0,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

export function SectionHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {subtitle && <Text style={styles.sectionSubtitle}>{subtitle}</Text>}
    </View>
  );
}

export function Divider({ style }: { style?: any }) {
  return <View style={[styles.divider, style]} />;
}

export function LoadingSpinner({
  size = "large",
  color = "#1976d2",
}: {
  size?: "small" | "large";
  color?: string;
}) {
  return (
    <View style={styles.loadingContainer}>
      <ActivityIndicator size={size} color={color} />
    </View>
  );
}

export function EmptyState({
  title,
  message,
  icon,
}: {
  title: string;
  message?: string;
  icon?: React.ReactNode;
}) {
  return (
    <View style={styles.emptyState}>
      {icon && <View style={styles.emptyIcon}>{icon}</View>}
      <Text style={styles.emptyTitle}>{title}</Text>
      {message && <Text style={styles.emptyMessage}>{message}</Text>}
    </View>
  );
}

export function Stat({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) {
  return (
    <View style={styles.statContainer}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
    elevation: 5,
  },
  buttonContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  buttonText: {
    fontWeight: "600",
  },
  icon: {
    marginRight: 4,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  badgeText: {
    color: "#ffffff",
    fontWeight: "600",
    fontSize: 12,
  },
  card: {
    backgroundColor: "#1e1e2e",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  container: {
    flex: 1,
    backgroundColor: "#0f0f1e",
  },
  sectionHeader: {
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#ffffff",
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: "#b0b0c0",
  },
  divider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.1)",
    marginVertical: 12,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
  },
  emptyIcon: {
    marginBottom: 16,
    fontSize: 48,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#ffffff",
    marginBottom: 8,
    textAlign: "center",
  },
  emptyMessage: {
    fontSize: 14,
    color: "#b0b0c0",
    textAlign: "center",
  },
  statContainer: {
    alignItems: "center",
  },
  statValue: {
    fontSize: 28,
    fontWeight: "700",
    color: "#ffd700",
  },
  statLabel: {
    fontSize: 12,
    color: "#b0b0c0",
    marginTop: 4,
  },
});
