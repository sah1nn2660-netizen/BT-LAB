import React from 'react';
import { ScrollView, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Category, CATEGORIES } from '../types/todo';
import { Colors, Spacing, BorderRadius, Typography } from '../constants/theme';

interface CategoryFilterProps {
  selectedCategory: Category;
  onSelectCategory: (category: Category) => void;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  selectedCategory,
  onSelectCategory,
}) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
      style={styles.container}
    >
      {CATEGORIES.map((item) => {
        const isSelected = selectedCategory === item.id;
        return (
          <TouchableOpacity
            key={item.id}
            style={[styles.chip, isSelected && styles.activeChip]}
            onPress={() => onSelectCategory(item.id)}
            activeOpacity={0.7}
          >
            <Ionicons
              name={item.icon as any}
              size={15}
              color={isSelected ? Colors.textWhite : Colors.textSecondary}
              style={styles.icon}
            />
            <Text style={[styles.chipText, isSelected && styles.activeChipText]}>
              {item.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.md,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm - 1,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  activeChip: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  icon: {
    marginRight: 6,
  },
  chipText: {
    fontSize: Typography.sizes.xs + 1,
    color: Colors.textSecondary,
    fontWeight: Typography.weights.medium,
  },
  activeChipText: {
    color: Colors.textWhite,
    fontWeight: Typography.weights.semiBold,
  },
});
