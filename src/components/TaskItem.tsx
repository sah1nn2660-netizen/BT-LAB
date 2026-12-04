import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { TodoItem, PRIORITIES, CATEGORIES } from '../types/todo';
import { Colors, Spacing, BorderRadius, Typography, Shadows } from '../constants/theme';

interface TaskItemProps {
  item: TodoItem;
  onToggle: (id: string) => void;
  onEdit: (item: TodoItem) => void;
  onDelete: (id: string) => void;
  onSpecialComplete?: () => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({
  item,
  onToggle,
  onEdit,
  onDelete,
  onSpecialComplete,
}) => {
  const isSpecialTask = Boolean(
    item.isSpecial || (item.title && item.title.toLowerCase().includes('ezel'))
  );

  const priorityInfo = PRIORITIES.find((p) => p.id === item.priority) || PRIORITIES[0];
  const categoryInfo = CATEGORIES.find((c) => c.id === item.category) || CATEGORIES[1];

  const handleToggle = () => {
    // Özel görev tamamlandığında konfeti tetikle
    if (!item.isCompleted && isSpecialTask) {
      onSpecialComplete?.();
    }
    onToggle(item.id);
  };

  const handleDelete = () => {
    Alert.alert(
      'Görevi Sil',
      `"${item.title}" görevini silmek istediğinize emin misiniz?`,
      [
        { text: 'Vazgeç', style: 'cancel' },
        {
          text: 'Sil',
          style: 'destructive',
          onPress: () => onDelete(item.id),
        },
      ]
    );
  };

  const formattedDate = new Intl.DateTimeFormat('tr-TR', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(item.createdAt));

  return (
    <View
      style={[
        styles.card,
        isSpecialTask && styles.specialCard,
        item.isCompleted && (isSpecialTask ? styles.specialCompletedCard : styles.completedCard),
      ]}
    >
      {/* Sol Kısım: Checkbox */}
      <TouchableOpacity
        style={styles.checkboxTouch}
        onPress={handleToggle}
        activeOpacity={0.7}
      >
        <View
          style={[
            styles.checkbox,
            isSpecialTask && styles.specialCheckbox,
            item.isCompleted && (isSpecialTask ? styles.specialCheckboxChecked : styles.checkboxChecked),
          ]}
        >
          {item.isCompleted && (
            <Ionicons
              name={isSpecialTask ? 'heart' : 'checkmark'}
              size={isSpecialTask ? 13 : 16}
              color={Colors.textWhite}
            />
          )}
        </View>
      </TouchableOpacity>

      {/* Orta Kısım: Metinler ve Rozetler */}
      <View style={styles.content}>
        <View style={styles.titleRow}>
          <Text
            style={[
              styles.title,
              isSpecialTask && styles.specialTitle,
              item.isCompleted && (isSpecialTask ? styles.specialCompletedTitle : styles.completedTitle),
            ]}
            numberOfLines={2}
          >
            {item.title}
          </Text>
          {isSpecialTask && (
            <Ionicons
              name="heart"
              size={18}
              color="#E11D48"
              style={styles.heartIcon}
            />
          )}
        </View>

        {item.description ? (
          <Text
            style={[
              styles.description,
              isSpecialTask && styles.specialDescription,
              item.isCompleted && (isSpecialTask ? styles.specialCompletedDescription : styles.completedDescription),
            ]}
            numberOfLines={2}
          >
            {item.description}
          </Text>
        ) : null}

        {/* Rozetler ve Tarih */}
        <View style={styles.badgesRow}>
          {/* Özel Görev Rozeti */}
          {isSpecialTask && (
            <View style={styles.specialBadge}>
              <Ionicons
                name="heart"
                size={11}
                color="#E11D48"
                style={{ marginRight: 3 }}
              />
              <Text style={styles.specialBadgeText}>
                {item.isCompleted ? 'Konuşuldu & Kalplerde 💖🎉' : 'En Özel 💖'}
              </Text>
            </View>
          )}

          {/* Öncelik Rozeti */}
          <View style={[styles.badge, { backgroundColor: priorityInfo.bgColor }]}>
            <Text style={[styles.badgeText, { color: priorityInfo.color }]}>
              {priorityInfo.label}
            </Text>
          </View>

          {/* Kategori Rozeti */}
          <View style={[styles.badge, styles.categoryBadge]}>
            <Ionicons
              name={categoryInfo.icon as any}
              size={11}
              color={Colors.textSecondary}
              style={{ marginRight: 3 }}
            />
            <Text style={[styles.badgeText, { color: Colors.textSecondary }]}>
              {categoryInfo.label}
            </Text>
          </View>

          {/* Zaman */}
          <Text style={styles.timeText}>{formattedDate}</Text>
        </View>
      </View>

      {/* Sağ Kısım: Aksiyonlar (Düzenle ve Sil) */}
      <View style={styles.actions}>
        {!item.isCompleted && (
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => onEdit(item)}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Ionicons
              name="create-outline"
              size={18}
              color={isSpecialTask ? '#BE123C' : Colors.textSecondary}
            />
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={styles.actionButton}
          onPress={handleDelete}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Ionicons name="trash-outline" size={18} color={Colors.danger} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.sm + 2,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadows.card,
  },
  specialCard: {
    backgroundColor: '#FFF5F7',
    borderWidth: 2,
    borderColor: '#F43F5E',
    shadowColor: '#F43F5E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.28,
    shadowRadius: 10,
    elevation: 6,
  },
  specialCompletedCard: {
    backgroundColor: '#FFF0F5',
    borderWidth: 2,
    borderColor: '#F43F5E',
    opacity: 1, // Kesinlikle soluklaşmaz!
    shadowColor: '#F43F5E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.28,
    shadowRadius: 10,
    elevation: 6,
  },
  completedCard: {
    backgroundColor: '#F8FAFC',
    opacity: 0.8,
  },
  checkboxTouch: {
    paddingTop: 2,
    paddingRight: Spacing.md,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: Colors.checkboxBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  specialCheckbox: {
    borderColor: '#F43F5E',
    borderWidth: 2,
  },
  checkboxChecked: {
    backgroundColor: Colors.success,
    borderColor: Colors.success,
  },
  specialCheckboxChecked: {
    backgroundColor: '#E11D48',
    borderColor: '#E11D48',
  },
  content: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  title: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.semiBold,
    color: Colors.textPrimary,
    lineHeight: 20,
  },
  specialTitle: {
    fontSize: Typography.sizes.md + 1,
    fontWeight: Typography.weights.bold,
    color: '#9F1239',
  },
  specialCompletedTitle: {
    textDecorationLine: 'none', // Asla üstü çizilmez!
    color: '#9F1239',           // Canlı rengi korunur!
    fontWeight: Typography.weights.bold,
  },
  heartIcon: {
    marginLeft: 6,
  },
  completedTitle: {
    textDecorationLine: 'line-through',
    color: Colors.textMuted,
  },
  description: {
    fontSize: Typography.sizes.xs + 1,
    color: Colors.textSecondary,
    marginTop: 4,
    lineHeight: 18,
  },
  specialDescription: {
    color: '#BE123C',
    fontWeight: Typography.weights.medium,
  },
  specialCompletedDescription: {
    color: '#BE123C',
    fontWeight: Typography.weights.medium,
  },
  completedDescription: {
    color: Colors.textMuted,
  },
  badgesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: Spacing.sm,
    gap: 6,
  },
  specialBadge: {
    backgroundColor: '#FFE4E6',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FECDD3',
  },
  specialBadgeText: {
    fontSize: Typography.sizes.xs - 1,
    fontWeight: Typography.weights.bold,
    color: '#BE123C',
  },
  badge: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryBadge: {
    backgroundColor: Colors.cardSecondary,
  },
  badgeText: {
    fontSize: Typography.sizes.xs - 1,
    fontWeight: Typography.weights.semiBold,
  },
  timeText: {
    fontSize: Typography.sizes.xs - 1,
    color: Colors.textMuted,
    marginLeft: 2,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: Spacing.sm,
    paddingTop: 2,
    gap: Spacing.xs,
  },
  actionButton: {
    padding: 4,
  },
});
