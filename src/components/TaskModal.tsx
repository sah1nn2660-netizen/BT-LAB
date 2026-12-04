import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { TodoItem, Priority, Category, PRIORITIES, CATEGORIES } from '../types/todo';
import { Colors, Spacing, BorderRadius, Typography, Shadows } from '../constants/theme';

interface TaskModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: (
    title: string,
    description?: string,
    priority?: Priority,
    category?: Exclude<Category, 'All'>
  ) => void;
  initialItem?: TodoItem | null;
}

interface TaskModalFormProps {
  initialItem?: TodoItem | null;
  onClose: () => void;
  onSave: (
    title: string,
    description?: string,
    priority?: Priority,
    category?: Exclude<Category, 'All'>
  ) => void;
}

const TaskModalForm: React.FC<TaskModalFormProps> = ({
  initialItem,
  onClose,
  onSave,
}) => {
  const [title, setTitle] = useState(initialItem?.title ?? '');
  const [description, setDescription] = useState(initialItem?.description ?? '');
  const [priority, setPriority] = useState<Priority>(initialItem?.priority ?? 'medium');
  const [category, setCategory] = useState<Exclude<Category, 'All'>>(
    initialItem?.category ?? 'Personal'
  );
  const [error, setError] = useState('');

  const handleSave = () => {
    if (!title.trim()) {
      setError('Lütfen bir görev başlığı girin.');
      return;
    }
    onSave(title, description, priority, category);
    onClose();
  };

  const selectableCategories = CATEGORIES.filter((c) => c.id !== 'All') as {
    id: Exclude<Category, 'All'>;
    label: string;
    icon: string;
  }[];

  return (
    <>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          {initialItem ? 'Görevi Düzenle' : 'Yeni Görev Ekle'}
        </Text>
        <TouchableOpacity
          onPress={onClose}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="close" size={24} color={Colors.textSecondary} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Başlık Alanı */}
        <Text style={styles.fieldLabel}>Görev Başlığı *</Text>
        <TextInput
          style={[styles.input, error ? styles.inputError : null]}
          placeholder="Örn: Raporu tamamla..."
          placeholderTextColor={Colors.textMuted}
          value={title}
          onChangeText={(text) => {
            setTitle(text);
            if (error) setError('');
          }}
          autoFocus={!initialItem}
        />
        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        {/* Açıklama Alanı */}
        <Text style={styles.fieldLabel}>Açıklama (İsteğe Bağlı)</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Detaylar, notlar veya maddeler..."
          placeholderTextColor={Colors.textMuted}
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={3}
          textAlignVertical="top"
        />

        {/* Öncelik Seçimi */}
        <Text style={styles.fieldLabel}>Öncelik Seviyesi</Text>
        <View style={styles.priorityRow}>
          {PRIORITIES.map((p) => {
            const isSelected = priority === p.id;
            return (
              <TouchableOpacity
                key={p.id}
                style={[
                  styles.priorityOption,
                  isSelected && {
                    backgroundColor: p.bgColor,
                    borderColor: p.color,
                    borderWidth: 2,
                  },
                ]}
                onPress={() => setPriority(p.id)}
                activeOpacity={0.7}
              >
                <View
                  style={[
                    styles.priorityDot,
                    { backgroundColor: p.color },
                  ]}
                />
                <Text
                  style={[
                    styles.priorityText,
                    isSelected && { color: p.color, fontWeight: Typography.weights.bold },
                  ]}
                >
                  {p.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Kategori Seçimi */}
        <Text style={styles.fieldLabel}>Kategori</Text>
        <View style={styles.categoryGrid}>
          {selectableCategories.map((c) => {
            const isSelected = category === c.id;
            return (
              <TouchableOpacity
                key={c.id}
                style={[
                  styles.categoryOption,
                  isSelected && styles.categoryOptionSelected,
                ]}
                onPress={() => setCategory(c.id)}
                activeOpacity={0.7}
              >
                <Ionicons
                  name={c.icon as any}
                  size={16}
                  color={isSelected ? Colors.textWhite : Colors.textSecondary}
                  style={{ marginRight: 6 }}
                />
                <Text
                  style={[
                    styles.categoryText,
                    isSelected && styles.categoryTextSelected,
                  ]}
                >
                  {c.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Kaydet ve İptal Butonları */}
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={onClose}
            activeOpacity={0.7}
          >
            <Text style={styles.cancelButtonText}>Vazgeç</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.saveButton}
            onPress={handleSave}
            activeOpacity={0.8}
          >
            <Text style={styles.saveButtonText}>
              {initialItem ? 'Güncelle' : 'Kaydet'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </>
  );
};

export const TaskModal: React.FC<TaskModalProps> = ({
  visible,
  onClose,
  onSave,
  initialItem,
}) => {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.overlay}
      >
        <TouchableOpacity
          style={styles.backdrop}
          activeOpacity={1}
          onPress={onClose}
        />
        <View style={styles.sheet}>
          {visible && (
            <TaskModalForm
              key={initialItem?.id ?? 'new'}
              initialItem={initialItem}
              onClose={onClose}
              onSave={onSave}
            />
          )}
        </View>
      </KeyboardAvoidingView>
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
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  sheet: {
    backgroundColor: Colors.card,
    borderTopLeftRadius: BorderRadius.xl,
    borderTopRightRadius: BorderRadius.xl,
    paddingTop: Spacing.lg,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Platform.OS === 'ios' ? 34 : Spacing.lg,
    maxHeight: '90%',
    ...Shadows.modal,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  headerTitle: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  scrollContent: {
    paddingBottom: Spacing.md,
  },
  fieldLabel: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.semiBold,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs + 2,
    marginTop: Spacing.sm,
  },
  input: {
    backgroundColor: Colors.cardSecondary,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 2,
    fontSize: Typography.sizes.md,
    color: Colors.textPrimary,
  },
  inputError: {
    borderColor: Colors.danger,
  },
  errorText: {
    color: Colors.danger,
    fontSize: Typography.sizes.xs,
    marginTop: 4,
  },
  textArea: {
    minHeight: 70,
  },
  priorityRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  priorityOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.sm + 2,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.cardSecondary,
  },
  priorityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  priorityText: {
    fontSize: Typography.sizes.xs + 1,
    fontWeight: Typography.weights.medium,
    color: Colors.textSecondary,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  categoryOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.cardSecondary,
  },
  categoryOptionSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  categoryText: {
    fontSize: Typography.sizes.xs + 1,
    color: Colors.textSecondary,
    fontWeight: Typography.weights.medium,
  },
  categoryTextSelected: {
    color: Colors.textWhite,
    fontWeight: Typography.weights.semiBold,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginTop: Spacing.xl,
    paddingTop: Spacing.sm,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.cardSecondary,
  },
  cancelButtonText: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.semiBold,
    color: Colors.textSecondary,
  },
  saveButton: {
    flex: 2,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    ...Shadows.floating,
  },
  saveButtonText: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.textWhite,
  },
});
