import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { FilterStatus } from '../types/todo';
import { Colors, Spacing, BorderRadius, Typography } from '../constants/theme';

interface StatusFilterProps {
  currentStatus: FilterStatus;
  onSelectStatus: (status: FilterStatus) => void;
  counts: {
    all: number;
    active: number;
    completed: number;
  };
}

export const StatusFilter: React.FC<StatusFilterProps> = ({
  currentStatus,
  onSelectStatus,
  counts,
}) => {
  const tabs: { id: FilterStatus; label: string; count: number }[] = [
    { id: 'all', label: 'Tümü', count: counts.all },
    { id: 'active', label: 'Aktif', count: counts.active },
    { id: 'completed', label: 'Tamamlanan', count: counts.completed },
  ];

  return (
    <View style={styles.container}>
      {tabs.map((tab) => {
        const isActive = currentStatus === tab.id;
        return (
          <TouchableOpacity
            key={tab.id}
            style={[styles.tab, isActive && styles.activeTab]}
            onPress={() => onSelectStatus(tab.id)}
            activeOpacity={0.7}
          >
            <Text style={[styles.tabText, isActive && styles.activeTabText]}>
              {tab.label}
            </Text>
            <View style={[styles.countBadge, isActive && styles.activeCountBadge]}>
              <Text style={[styles.countText, isActive && styles.activeCountText]}>
                {tab.count}
              </Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Colors.cardSecondary,
    borderRadius: BorderRadius.md,
    padding: Spacing.xs,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.sm,
  },
  activeTab: {
    backgroundColor: Colors.card,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  tabText: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.medium,
    color: Colors.textSecondary,
    marginRight: Spacing.xs,
  },
  activeTabText: {
    color: Colors.primaryDark,
    fontWeight: Typography.weights.bold,
  },
  countBadge: {
    backgroundColor: Colors.border,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
  },
  activeCountBadge: {
    backgroundColor: Colors.primaryLight,
  },
  countText: {
    fontSize: 10,
    fontWeight: Typography.weights.bold,
    color: Colors.textSecondary,
  },
  activeCountText: {
    color: Colors.primaryDark,
  },
});
