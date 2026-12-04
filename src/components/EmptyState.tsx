import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography } from '../constants/theme';
import { FilterStatus, Category } from '../types/todo';

interface EmptyStateProps {
  filterStatus: FilterStatus;
  selectedCategory: Category;
  searchQuery: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  filterStatus,
  selectedCategory,
  searchQuery,
}) => {
  let title = 'Henüz görev yok';
  let message = 'Yeni bir görev eklemek için aşağıdaki "+" butonuna tıklayın.';
  let iconName = 'clipboard-outline';

  if (searchQuery.trim()) {
    title = 'Sonuç bulunamadı';
    message = `"${searchQuery}" aramasıyla eşleşen herhangi bir görev yok.`;
    iconName = 'search-outline';
  } else if (filterStatus === 'completed') {
    title = 'Tamamlanan görev yok';
    message = 'Tamamladığınız görevler burada listelenecektir.';
    iconName = 'checkmark-done-circle-outline';
  } else if (filterStatus === 'active') {
    title = 'Harika! Aktif görev yok';
    message = 'Bütün görevlerinizi tamamladınız veya yeni görev ekleyebilirsiniz.';
    iconName = 'sparkles-outline';
  } else if (selectedCategory !== 'All') {
    title = `${selectedCategory} kategorisinde görev yok`;
    message = 'Bu kategoriye ait bir görev eklemek için butona dokunun.';
    iconName = 'folder-open-outline';
  }

  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Ionicons name={iconName as any} size={48} color={Colors.primary} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.xxxl,
  },
  iconContainer: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  title: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
    textAlign: 'center',
  },
  message: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    maxWidth: 280,
  },
});
