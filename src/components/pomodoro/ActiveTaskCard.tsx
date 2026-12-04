import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { TodoItem, PRIORITIES } from '../../types/todo';
import { Colors, Spacing, BorderRadius, Typography, Shadows } from '../../constants/theme';

interface ActiveTaskCardProps {
  task: TodoItem | null;
  onPressSelect: () => void;
  onClearTask?: () => void;
}

export const ActiveTaskCard: React.FC<ActiveTaskCardProps> = ({
  task,
  onPressSelect,
  onClearTask,
}) => {
  const isSpecial = task
    ? Boolean(task.isSpecial || (task.title && task.title.toLowerCase().includes('ezel')))
    : false;

  const priorityInfo = task
    ? PRIORITIES.find((p) => p.id === task.priority) || PRIORITIES[0]
    : null;

  return (
    <View style={styles.container}>
      {task ? (
        <View style={[styles.card, isSpecial && styles.specialCard]}>
          <View style={styles.headerRow}>
            <View style={styles.titleWithIcon}>
              <Ionicons
                name={isSpecial ? 'heart' : 'sparkles'}
                size={16}
                color={isSpecial ? '#E11D48' : Colors.primary}
                style={{ marginRight: 6 }}
              />
              <Text style={[styles.label, isSpecial && { color: '#E11D48' }]}>
                {isSpecial ? 'Özel Odak Görevi' : 'Odaklanılan Görev'}
              </Text>
            </View>
            <TouchableOpacity onPress={onPressSelect} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
              <Text style={[styles.changeText, isSpecial && { color: '#E11D48' }]}>Değiştir</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.titleRow}>
            <Text style={[styles.taskTitle, isSpecial && styles.specialTaskTitle]} numberOfLines={2}>
              {task.title}
            </Text>
            {isSpecial && (
              <Ionicons name="heart" size={18} color="#E11D48" style={{ marginLeft: 6 }} />
            )}
          </View>

          <View style={styles.footerRow}>
            {priorityInfo && (
              <View style={[styles.priorityBadge, { backgroundColor: priorityInfo.bgColor }]}>
                <Text style={[styles.priorityText, { color: priorityInfo.color }]}>
                  {priorityInfo.label} Öncelik
                </Text>
              </View>
            )}

            {onClearTask && (
              <TouchableOpacity
                onPress={onClearTask}
                style={styles.clearBtn}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <Ionicons name="close-circle-outline" size={18} color={Colors.textMuted} />
              </TouchableOpacity>
            )}
          </View>
        </View>
      ) : (
        <TouchableOpacity
          style={styles.emptyCard}
          onPress={onPressSelect}
          activeOpacity={0.7}
        >
          <View style={styles.emptyIconContainer}>
            <Ionicons name="add" size={20} color={Colors.primary} />
          </View>
          <View style={styles.emptyTextContainer}>
            <Text style={styles.emptyTitle}>Odaklanmak için bir görev seç</Text>
            <Text style={styles.emptySubtitle}>
              To-Do listenizdeki görevlerden birini zamanlayıcıya bağlayın
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: Spacing.xl,
    marginTop: Spacing.md,
    marginBottom: Spacing.lg,
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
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
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: Spacing.xs,
  },
  specialTaskTitle: {
    color: '#9F1239',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs + 2,
  },
  titleWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  label: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    color: Colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  changeText: {
    fontSize: Typography.sizes.xs + 1,
    fontWeight: Typography.weights.semiBold,
    color: Colors.primary,
  },
  taskTitle: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    lineHeight: 22,
    marginVertical: Spacing.xs,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
  priorityBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
  },
  priorityText: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.semiBold,
  },
  clearBtn: {
    padding: 2,
  },
  emptyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderStyle: 'dashed',
  },
  emptyIconContainer: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  emptyTextContainer: {
    flex: 1,
  },
  emptyTitle: {
    fontSize: Typography.sizes.sm + 1,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  emptySubtitle: {
    fontSize: Typography.sizes.xs,
    color: Colors.textMuted,
    marginTop: 2,
  },
});
