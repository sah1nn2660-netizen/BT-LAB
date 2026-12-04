import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { PomodoroMode } from '../../hooks/usePomodoro';
import { Colors, Spacing, BorderRadius, Typography } from '../../constants/theme';

interface ModeSelectorProps {
  currentMode: PomodoroMode;
  onSelectMode: (mode: PomodoroMode) => void;
  disabled?: boolean;
}

export const ModeSelector: React.FC<ModeSelectorProps> = ({
  currentMode,
  onSelectMode,
  disabled = false,
}) => {
  const modes: { id: PomodoroMode; label: string; icon: string; activeColor: string }[] = [
    { id: 'focus', label: 'Odaklan', icon: '🎯', activeColor: Colors.focus },
    { id: 'shortBreak', label: 'Kısa Mola', icon: '☕', activeColor: Colors.shortBreak },
    { id: 'longBreak', label: 'Uzun Mola', icon: '🌴', activeColor: Colors.longBreak },
  ];

  return (
    <View style={styles.container}>
      {modes.map((item) => {
        const isActive = currentMode === item.id;
        return (
          <TouchableOpacity
            key={item.id}
            style={[
              styles.button,
              isActive && {
                backgroundColor: item.activeColor,
                borderColor: item.activeColor,
              },
            ]}
            onPress={() => onSelectMode(item.id)}
            disabled={disabled}
            activeOpacity={0.7}
          >
            <Text style={styles.icon}>{item.icon}</Text>
            <Text
              style={[
                styles.label,
                isActive && styles.activeLabel,
              ]}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.full,
    padding: Spacing.xs,
    borderWidth: 1,
    borderColor: Colors.border,
    marginHorizontal: Spacing.xl,
    marginBottom: Spacing.xl,
    gap: Spacing.xs,
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.sm + 2,
    borderRadius: BorderRadius.full,
  },
  icon: {
    fontSize: 14,
    marginRight: 6,
  },
  label: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.medium,
    color: Colors.textSecondary,
  },
  activeLabel: {
    color: Colors.textWhite,
    fontWeight: Typography.weights.bold,
  },
});
