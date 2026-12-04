import React, { useEffect, useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  useWindowDimensions,
  Easing,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Typography, BorderRadius, Shadows } from '../constants/theme';

interface ConfettiOverlayProps {
  active: boolean;
  onFinish?: () => void;
}

const CONFETTI_COLORS = [
  '#F43F5E', // Rose
  '#EC4899', // Pink
  '#F59E0B', // Amber / Gold
  '#10B981', // Emerald
  '#8B5CF6', // Purple
  '#0284C7', // Sky Blue
  '#E11D48', // Deep Red
  '#F472B6', // Light Pink
];

const EMOJI_LIST = ['💖', '💕', '❤️', '✨', '🎉', '🌸'];

interface ParticleConfig {
  id: number;
  startX: number;
  endX: number;
  peakY: number;
  color: string;
  size: number;
  isEmoji: boolean;
  emoji: string;
  rotation: number;
}

function generateParticles(width: number, height: number): ParticleConfig[] {
  return Array.from({ length: 55 }).map((_, i) => {
    const isEmoji = i % 3 === 0;
    const startX = width * 0.5 + (Math.random() - 0.5) * 140;
    const endX = startX + (Math.random() - 0.5) * width * 0.95;
    const peakY = -height * 0.35 - Math.random() * (height * 0.25);

    return {
      id: i,
      startX,
      endX,
      peakY,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      size: isEmoji ? 20 : Math.floor(Math.random() * 8) + 8,
      isEmoji,
      emoji: EMOJI_LIST[i % EMOJI_LIST.length],
      rotation: (Math.random() - 0.5) * 720,
    };
  });
}

const ConfettiAnimation: React.FC<{ onFinish?: () => void }> = ({ onFinish }) => {
  const { width, height } = useWindowDimensions();

  // React 19 uyumlu Animated.Value tutumu (Render-safe)
  const [progressAnim] = useState(() => new Animated.Value(0));
  const [bannerAnim] = useState(() => new Animated.Value(0));

  // Parçacıkları memoize et
  const particles = useMemo(() => generateParticles(width, height), [width, height]);

  useEffect(() => {
    // Kutlama banner'ını göster
    Animated.timing(bannerAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
      easing: Easing.out(Easing.back(1.5)),
    }).start();

    // Konfeti patlama ve süzülme animasyonu
    Animated.timing(progressAnim, {
      toValue: 1,
      duration: 2800,
      useNativeDriver: true,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    }).start(() => {
      Animated.timing(bannerAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start(() => {
        onFinish?.();
      });
    });
  }, [bannerAnim, progressAnim, onFinish]);

  const startY = height * 0.55;

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {/* Kutlama Banner'ı */}
      <Animated.View
        style={[
          styles.banner,
          {
            opacity: bannerAnim,
            transform: [
              {
                translateY: bannerAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [-60, 20],
                }),
              },
              {
                scale: bannerAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.85, 1],
                }),
              },
            ],
          },
        ]}
      >
        <Ionicons name="heart" size={22} color="#E11D48" style={{ marginRight: 8 }} />
        <View>
          <Text style={styles.bannerTitle}>Harika! Ezel ile konuştun 💖🎉</Text>
          <Text style={styles.bannerSubtitle}>Günün en güzel anı tamamlandı!</Text>
        </View>
      </Animated.View>

      {/* Konfeti Parçacıkları */}
      {particles.map((p) => {
        const translateY = progressAnim.interpolate({
          inputRange: [0, 0.35, 1],
          outputRange: [startY, startY + p.peakY, height + 80],
        });

        const translateX = progressAnim.interpolate({
          inputRange: [0, 0.4, 1],
          outputRange: [p.startX, p.startX + (p.endX - p.startX) * 0.6, p.endX],
        });

        const rotate = progressAnim.interpolate({
          inputRange: [0, 1],
          outputRange: ['0deg', `${p.rotation}deg`],
        });

        const opacity = progressAnim.interpolate({
          inputRange: [0, 0.05, 0.8, 1],
          outputRange: [0, 1, 0.9, 0],
        });

        const scale = progressAnim.interpolate({
          inputRange: [0, 0.2, 0.8, 1],
          outputRange: [0.3, 1.2, 1, 0.6],
        });

        return (
          <Animated.View
            key={p.id}
            style={[
              styles.particle,
              {
                transform: [{ translateX }, { translateY }, { rotate }, { scale }],
                opacity,
              },
            ]}
          >
            {p.isEmoji ? (
              <Text style={{ fontSize: p.size }}>{p.emoji}</Text>
            ) : (
              <View
                style={{
                  width: p.size,
                  height: p.size * 1.5,
                  backgroundColor: p.color,
                  borderRadius: 2,
                }}
              />
            )}
          </Animated.View>
        );
      })}
    </View>
  );
};

export const ConfettiOverlay: React.FC<ConfettiOverlayProps> = ({ active, onFinish }) => {
  if (!active) return null;
  return <ConfettiAnimation onFinish={onFinish} />;
};

const styles = StyleSheet.create({
  particle: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  banner: {
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF5F7',
    borderWidth: 2,
    borderColor: '#F43F5E',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: BorderRadius.xl,
    marginTop: 40,
    zIndex: 9999,
    ...Shadows.floating,
  },
  bannerTitle: {
    fontSize: Typography.sizes.sm + 1,
    fontWeight: Typography.weights.bold,
    color: '#9F1239',
  },
  bannerSubtitle: {
    fontSize: Typography.sizes.xs,
    color: '#BE123C',
    fontWeight: Typography.weights.medium,
    marginTop: 1,
  },
});
