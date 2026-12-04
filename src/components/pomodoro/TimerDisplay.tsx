import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { PomodoroMode } from '../../hooks/usePomodoro';
import { Colors, Spacing, BorderRadius, Typography, Shadows } from '../../constants/theme';

interface TimerDisplayProps {
  formattedTime: string;
  progress: number;
  mode: PomodoroMode;
  isRunning: boolean;
}

export const TimerDisplay: React.FC<TimerDisplayProps> = ({
  formattedTime,
  progress,
  mode,
  isRunning,
}) => {
  const getThemeColor = () => {
    switch (mode) {
      case 'shortBreak':
        return Colors.shortBreak;
      case 'longBreak':
        return Colors.longBreak;
      default:
        return Colors.focus;
    }
  };

  const getLightColor = () => {
    switch (mode) {
      case 'shortBreak':
        return Colors.shortBreakLight;
      case 'longBreak':
        return Colors.longBreakLight;
      default:
        return Colors.focusLight;
    }
  };

  const themeColor = getThemeColor();
  const lightColor = getLightColor();
  const percentage = Math.round(progress * 100);

  return (
    <View style={styles.container}>
      {/* Dış Halka & Kart */}
      <View
        style={[
          styles.outerCircle,
          {
            borderColor: lightColor,
            backgroundColor: Colors.card,
          },
        ]}
      >
        <View
          style={[
            styles.innerCircle,
            {
              borderColor: isRunning ? themeColor : Colors.border,
            },
          ]}
        >
          {/* Durum Rozeti */}
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: isRunning ? lightColor : Colors.cardSecondary },
            ]}
          >
            <View
              style={[
                styles.statusDot,
                { backgroundColor: isRunning ? themeColor : Colors.textMuted },
              ]}
            />
            <Text
              style={[
                styles.statusText,
                { color: isRunning ? themeColor : Colors.textMuted },
              ]}
            >
              {isRunning ? 'GERİ SAYIM AKTİF' : 'DURAKLATILDI'}
            </Text>
          </View>

          {/* Sayısal Saat */}
          <Text style={[styles.timerText, { color: themeColor }]}>
            {formattedTime}
          </Text>

          {/* İlerleme Bilgisi */}
          <View style={styles.progressContainer}>
            <View style={styles.progressBarTrack}>
              <View
                style={[
                  styles.progressBarFill,
                  {
                    width: `${percentage}%`,
                    backgroundColor: themeColor,
                  },
                ]}
              />
            </View>
            <Text style={styles.percentageText}>%{percentage}</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: Spacing.lg,
  },
  outerCircle: {
    width: 280,
    height: 280,
    borderRadius: 140,
    borderWidth: 12,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.card,
  },
  innerCircle: {
    width: 244,
    height: 244,
    borderRadius: 122,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.lg,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
    marginBottom: Spacing.sm,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  statusText: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    letterSpacing: 0.5,
  },
  timerText: {
    fontSize: Typography.sizes.timer,
    fontWeight: Typography.weights.bold,
    letterSpacing: 2,
    fontVariant: ['tabular-nums'],
    marginVertical: Spacing.xs,
  },
  progressContainer: {
    width: '70%',
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
  progressBarTrack: {
    width: '100%',
    height: 6,
    backgroundColor: Colors.borderLight,
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
    marginBottom: 4,
  },
  progressBarFill: {
    height: '100%',
    borderRadius: BorderRadius.full,
  },
  percentageText: {
    fontSize: Typography.sizes.xs,
    color: Colors.textMuted,
    fontWeight: Typography.weights.medium,
  },
});
