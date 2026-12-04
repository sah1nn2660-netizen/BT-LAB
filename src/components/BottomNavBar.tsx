import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius, Typography, Shadows } from '../constants/theme';

export type TabType = 'todos' | 'pomodoro' | 'profile';

interface BottomNavBarProps {
  activeTab: TabType;
  onSelectTab: (tab: TabType) => void;
  isPomodoroRunning: boolean;
  activeTaskCount: number;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({
  activeTab,
  onSelectTab,
  isPomodoroRunning,
  activeTaskCount,
}) => {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.wrapper,
        { paddingBottom: Math.max(insets.bottom, Platform.OS === 'ios' ? 16 : 8) },
      ]}
    >
      <View style={styles.container}>
        {/* Görevler Sekmesi */}
        <TouchableOpacity
          style={[styles.tab, activeTab === 'todos' && styles.activeTab]}
          onPress={() => onSelectTab('todos')}
          activeOpacity={0.8}
        >
          <View style={styles.iconWrapper}>
            <Ionicons
              name={activeTab === 'todos' ? 'checkbox' : 'checkbox-outline'}
              size={20}
              color={activeTab === 'todos' ? Colors.primary : Colors.textMuted}
            />
            {activeTaskCount > 0 && activeTab !== 'todos' && (
              <View style={styles.badgeDot} />
            )}
          </View>
          <Text
            style={[
              styles.label,
              activeTab === 'todos' && styles.activeLabel,
            ]}
          >
            Görevler
          </Text>
        </TouchableOpacity>

        {/* Pomodoro Sekmesi */}
        <TouchableOpacity
          style={[styles.tab, activeTab === 'pomodoro' && styles.activeTab]}
          onPress={() => onSelectTab('pomodoro')}
          activeOpacity={0.8}
        >
          <View style={styles.iconWrapper}>
            <Ionicons
              name={activeTab === 'pomodoro' ? 'timer' : 'timer-outline'}
              size={20}
              color={activeTab === 'pomodoro' ? Colors.primary : Colors.textMuted}
            />
            {isPomodoroRunning && (
              <View style={styles.runningDot} />
            )}
          </View>
          <Text
            style={[
              styles.label,
              activeTab === 'pomodoro' && styles.activeLabel,
            ]}
          >
            Pomodoro
          </Text>
        </TouchableOpacity>

        {/* Profil Sekmesi */}
        <TouchableOpacity
          style={[styles.tab, activeTab === 'profile' && styles.activeTab]}
          onPress={() => onSelectTab('profile')}
          activeOpacity={0.8}
        >
          <View style={styles.iconWrapper}>
            <Ionicons
              name={activeTab === 'profile' ? 'person' : 'person-outline'}
              size={20}
              color={activeTab === 'profile' ? Colors.primary : Colors.textMuted}
            />
          </View>
          <Text
            style={[
              styles.label,
              activeTab === 'profile' && styles.activeLabel,
            ]}
          >
            Profil
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: Colors.card,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    ...Shadows.navBar,
  },
  container: {
    flexDirection: 'row',
    paddingTop: Spacing.xs + 2,
    paddingHorizontal: Spacing.md,
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.sm,
    borderRadius: BorderRadius.full,
  },
  activeTab: {
    backgroundColor: Colors.primaryLight,
  },
  iconWrapper: {
    position: 'relative',
    marginRight: 4,
  },
  label: {
    fontSize: Typography.sizes.xs + 1,
    fontWeight: Typography.weights.medium,
    color: Colors.textMuted,
  },
  activeLabel: {
    color: Colors.primaryDark,
    fontWeight: Typography.weights.bold,
  },
  badgeDot: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.primary,
  },
  runningDot: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: Colors.success,
  },
});
