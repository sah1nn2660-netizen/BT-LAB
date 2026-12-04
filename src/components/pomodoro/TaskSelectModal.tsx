import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { TodoItem, PRIORITIES } from '../../types/todo';
import { Colors, Spacing, BorderRadius, Typography, Shadows } from '../../constants/theme';

interface TaskSelectModalProps {
  visible: boolean;
  tasks: TodoItem[];
  selectedTaskId: string | null;
  onClose: () => void;
  onSelectTask: (taskId: string) => void;
}

export const TaskSelectModal: React.FC<TaskSelectModalProps> = ({
  visible,
  tasks,
  selectedTaskId,
  onClose,
  onSelectTask,
}) => {
  const activeTasks = tasks.filter((t) => !t.isCompleted);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <TouchableOpacity
          style={styles.backdrop}
          activeOpacity={1}
          onPress={onClose}
        />
        <View style={styles.sheet}>
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>Odaklanılacak Görev Seç</Text>
              <Text style={styles.subtitle}>
                Pomodoro seansınız boyunca bu göreve odaklanacaksınız.
              </Text>
            </View>
            <TouchableOpacity onPress={onClose} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
              <Ionicons name="close" size={24} color={Colors.textSecondary} />
            </TouchableOpacity>
          </View>

          {activeTasks.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Ionicons name="sparkles-outline" size={40} color={Colors.primary} />
              <Text style={styles.emptyText}>Aktif bir görev bulunamadı.</Text>
              <Text style={styles.emptySubtext}>
                Görevler sekmesinden yeni bir görev ekleyebilirsiniz.
              </Text>
            </View>
          ) : (
            <FlatList
              data={activeTasks}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => {
                const isSelected = selectedTaskId === item.id;
                const isSpecial = Boolean(
                  item.isSpecial || (item.title && item.title.toLowerCase().includes('ezel'))
                );
                const priorityInfo = PRIORITIES.find((p) => p.id === item.priority) || PRIORITIES[0];

                return (
                  <TouchableOpacity
                    style={[
                      styles.taskItem,
                      isSpecial && { borderColor: '#F43F5E', backgroundColor: '#FFF5F7' },
                      isSelected && styles.selectedTaskItem,
                    ]}
                    onPress={() => {
                      onSelectTask(item.id);
                      onClose();
                    }}
                    activeOpacity={0.7}
                  >
                    <View style={styles.taskContent}>
                      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Text
                          style={[
                            styles.taskTitle,
                            isSpecial && { color: '#9F1239', fontWeight: '700' },
                            isSelected && styles.selectedTaskTitle,
                          ]}
                          numberOfLines={1}
                        >
                          {item.title}
                        </Text>
                        {isSpecial && (
                          <Ionicons name="heart" size={15} color="#E11D48" style={{ marginLeft: 5 }} />
                        )}
                      </View>
                      <View style={styles.badgeRow}>
                        <View style={[styles.priorityBadge, { backgroundColor: priorityInfo.bgColor }]}>
                          <Text style={[styles.priorityText, { color: priorityInfo.color }]}>
                            {priorityInfo.label}
                          </Text>
                        </View>
                        <Text style={styles.categoryLabel}>{item.category}</Text>
                      </View>
                    </View>

                    {isSelected && (
                      <Ionicons name="checkmark-circle" size={22} color={Colors.primary} />
                    )}
                  </TouchableOpacity>
                );
              }}
              contentContainerStyle={styles.listContent}
            />
          )}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(131, 24, 67, 0.35)',
  },
  sheet: {
    backgroundColor: Colors.card,
    borderTopLeftRadius: BorderRadius.xl,
    borderTopRightRadius: BorderRadius.xl,
    paddingTop: Spacing.lg,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Platform.OS === 'ios' ? 34 : Spacing.lg,
    maxHeight: '80%',
    ...Shadows.modal,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    paddingBottom: Spacing.sm,
  },
  title: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  subtitle: {
    fontSize: Typography.sizes.xs,
    color: Colors.textMuted,
    marginTop: 2,
  },
  listContent: {
    paddingVertical: Spacing.sm,
    gap: Spacing.sm,
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.cardSecondary,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  selectedTaskItem: {
    backgroundColor: Colors.primaryLight,
    borderColor: Colors.primary,
  },
  taskContent: {
    flex: 1,
    marginRight: Spacing.sm,
  },
  taskTitle: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.semiBold,
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  selectedTaskTitle: {
    color: Colors.primaryDark,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  priorityBadge: {
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: BorderRadius.full,
  },
  priorityText: {
    fontSize: 10,
    fontWeight: Typography.weights.semiBold,
  },
  categoryLabel: {
    fontSize: 11,
    color: Colors.textMuted,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xxl,
  },
  emptyText: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
    marginTop: Spacing.sm,
  },
  emptySubtext: {
    fontSize: Typography.sizes.xs,
    color: Colors.textMuted,
    marginTop: 4,
    textAlign: 'center',
  },
});
