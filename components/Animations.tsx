/**
 * Animation Components
 */

import React, { useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Easing,
} from "react-native";

/**
 * Confetti Animation Component
 */
export function ConfettiAnimation() {
  const confettiPieces = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 100,
    duration: 2000 + Math.random() * 1000,
    emoji: ["🎉", "🎊", "🏆", "⭐", "✨"][
      Math.floor(Math.random() * 5)
    ],
  }));

  return (
    <View style={styles.confettiContainer} pointerEvents="none">
      {confettiPieces.map((piece) => (
        <ConfettiPiece key={piece.id} {...piece} />
      ))}
    </View>
  );
}

function ConfettiPiece({
  id,
  left,
  delay,
  duration,
  emoji,
}: {
  id: number;
  left: number;
  delay: number;
  duration: number;
  emoji: string;
}) {
  const animation = new Animated.Value(0);

  useEffect(() => {
    Animated.sequence([
      Animated.delay(delay),
      Animated.timing(animation, {
        toValue: 1,
        duration,
        easing: Easing.ease,
        useNativeDriver: true,
      }),
    ]).start();
  }, [animation, delay, duration]);

  const translateY = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 600],
  });

  const opacity = animation.interpolate({
    inputRange: [0, 0.9, 1],
    outputRange: [1, 1, 0],
  });

  const rotate = animation.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", `${Math.random() * 720}deg`],
  });

  return (
    <Animated.View
      style={[
        styles.confettiPiece,
        {
          left: `${left}%`,
          transform: [{ translateY }, { rotate }],
          opacity,
        },
      ]}
    >
      <Text style={styles.confettiEmoji}>{emoji}</Text>
    </Animated.View>
  );
}

/**
 * Pulse Animation Component
 */
export function PulseAnimation({
  children,
  active = true,
}: {
  children: React.ReactNode;
  active?: boolean;
}) {
  const pulseValue = new Animated.Value(1);

  useEffect(() => {
    if (!active) {
      pulseValue.setValue(1);
      return;
    }

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseValue, {
          toValue: 1.05,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(pulseValue, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [active, pulseValue]);

  return (
    <Animated.View
      style={{
        transform: [{ scale: pulseValue }],
      }}
    >
      {children}
    </Animated.View>
  );
}

/**
 * Glow Animation Component (for special cards)
 */
export function GlowAnimation({
  children,
  active = true,
}: {
  children: React.ReactNode;
  active?: boolean;
}) {
  const glowValue = new Animated.Value(0);

  useEffect(() => {
    if (!active) {
      glowValue.setValue(0);
      return;
    }

    Animated.loop(
      Animated.sequence([
        Animated.timing(glowValue, {
          toValue: 1,
          duration: 600,
          useNativeDriver: false,
        }),
        Animated.timing(glowValue, {
          toValue: 0,
          duration: 600,
          useNativeDriver: false,
        }),
      ])
    ).start();
  }, [active, glowValue]);

  const shadowOpacity = glowValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 0.8],
  });

  return (
    <Animated.View
      style={{
        shadowColor: "#ffd700",
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: shadowOpacity as any,
        shadowRadius: 10,
        elevation: 10,
      }}
    >
      {children}
    </Animated.View>
  );
}

/**
 * Flip Card Animation
 */
export function FlipAnimation({
  isFaceUp,
  children,
  backContent,
}: {
  isFaceUp: boolean;
  children: React.ReactNode;
  backContent?: React.ReactNode;
}) {
  const flipValue = new Animated.Value(isFaceUp ? 0 : 1);

  useEffect(() => {
    Animated.timing(flipValue, {
      toValue: isFaceUp ? 0 : 1,
      duration: 400,
      useNativeDriver: true,
      easing: Easing.inOut(Easing.ease),
    }).start();
  }, [isFaceUp, flipValue]);

  const frontRotation = flipValue.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "180deg"],
  });

  const backRotation = flipValue.interpolate({
    inputRange: [0, 1],
    outputRange: ["180deg", "0deg"],
  });

  return (
    <View style={styles.flipContainer}>
      <Animated.View
        style={[
          styles.flipFace,
          {
            transform: [{ rotateY: frontRotation }],
            backfaceVisibility: "hidden" as any,
          },
        ]}
      >
        {children}
      </Animated.View>
      {backContent && (
        <Animated.View
          style={[
            styles.flipFace,
            StyleSheet.absoluteFill,
            {
              transform: [{ rotateY: backRotation }],
              backfaceVisibility: "hidden" as any,
            },
          ]}
        >
          {backContent}
        </Animated.View>
      )}
    </View>
  );
}

/**
 * Shake Animation (for errors)
 */
export function ShakeAnimation({
  children,
  trigger = false,
}: {
  children: React.ReactNode;
  trigger?: boolean;
}) {
  const shakeValue = new Animated.Value(0);

  useEffect(() => {
    if (!trigger) {
      shakeValue.setValue(0);
      return;
    }

    Animated.sequence([
      Animated.timing(shakeValue, {
        toValue: 10,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(shakeValue, {
        toValue: -10,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(shakeValue, {
        toValue: 10,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.timing(shakeValue, {
        toValue: 0,
        duration: 50,
        useNativeDriver: true,
      }),
    ]).start();
  }, [trigger, shakeValue]);

  return (
    <Animated.View style={{ transform: [{ translateX: shakeValue }] }}>
      {children}
    </Animated.View>
  );
}

/**
 * Bounce Animation (for UI elements)
 */
export function BounceAnimation({
  children,
  active = true,
}: {
  children: React.ReactNode;
  active?: boolean;
}) {
  const bounceValue = new Animated.Value(0);

  useEffect(() => {
    if (!active) {
      bounceValue.setValue(0);
      return;
    }

    Animated.loop(
      Animated.sequence([
        Animated.timing(bounceValue, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
          easing: Easing.out(Easing.cubic),
        }),
        Animated.timing(bounceValue, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
          easing: Easing.in(Easing.cubic),
        }),
      ])
    ).start();
  }, [active, bounceValue]);

  const translateY = bounceValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -10],
  });

  return (
    <Animated.View style={{ transform: [{ translateY }] }}>
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  confettiContainer: {
    ...StyleSheet.absoluteFillObject,
    overflow: "hidden",
    pointerEvents: "none",
  },
  confettiPiece: {
    position: "absolute",
    top: 0,
  },
  confettiEmoji: {
    fontSize: 24,
  },
  flipContainer: {
    flex: 1,
  },
  flipFace: {
    backfaceVisibility: "hidden",
  },
});
