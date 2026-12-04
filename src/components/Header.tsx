import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Spacing, Typography, BorderRadius } from '../constants/theme';

interface HeaderProps {
  activeCount: number;
}

export const Header: React.FC<HeaderProps> = ({ activeCount }) => {
  const todayFormatted = new Intl.DateTimeFormat('tr-TR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(new Date());

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.date}>{todayFormatted}</Text>
        <Text style={styles.title}>Görevlerim</Text>
      </View>

      <View style={styles.badge}>
        <Text style={styles.badgeText}>
          {activeCount > 0 ? `${activeCount} Aktif` : 'Tamamı Bitti 🎉'}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  date: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    textTransform: 'capitalize',
    fontWeight: Typography.weights.medium,
    marginBottom: 2,
  },
  title: {
    fontSize: Typography.sizes.title,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  badge: {
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 2,
    borderRadius: BorderRadius.full,
  },
  badgeText: {
    color: Colors.primaryDark,
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
  },
});
