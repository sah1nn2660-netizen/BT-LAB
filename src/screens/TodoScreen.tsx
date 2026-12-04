import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Vibration,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { TodoItem, FilterStatus, Category, Priority } from '../types/todo';
import { Colors, Spacing, Shadows } from '../constants/theme';

import { Header } from '../components/Header';
import { ProgressBar } from '../components/ProgressBar';
import { SearchBar } from '../components/SearchBar';
import { StatusFilter } from '../components/StatusFilter';
import { CategoryFilter } from '../components/CategoryFilter';
import { TaskItem } from '../components/TaskItem';
import { TaskModal } from '../components/TaskModal';
import { EmptyState } from '../components/EmptyState';
import { ConfettiOverlay } from '../components/ConfettiOverlay';

export interface TodoScreenProps {
  filteredTodos: TodoItem[];
  isLoading: boolean;
  filterStatus: FilterStatus;
  setFilterStatus: (status: FilterStatus) => void;
  selectedCategory: Category;
  setSelectedCategory: (category: Category) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  addTodo: (
    title: string,
    description?: string,
    priority?: Priority,
    category?: Exclude<Category, 'All'>
  ) => void;
  toggleTodo: (id: string) => void;
  updateTodo: (
    id: string,
    updates: Partial<Pick<TodoItem, 'title' | 'description' | 'priority' | 'category'>>
  ) => void;
  deleteTodo: (id: string) => void;
  totalCount: number;
  completedCount: number;
  activeCount: number;
  completionRate: number;
}

export const TodoScreen: React.FC<TodoScreenProps> = ({
  filteredTodos,
  isLoading,
  filterStatus,
  setFilterStatus,
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
  addTodo,
  toggleTodo,
  updateTodo,
  deleteTodo,
  totalCount,
  completedCount,
  activeCount,
  completionRate,
}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<TodoItem | null>(null);
  const [confettiActive, setConfettiActive] = useState(false);

  const handleOpenAddModal = () => {
    setEditingItem(null);
    setModalVisible(true);
  };

  const handleOpenEditModal = (item: TodoItem) => {
    setEditingItem(item);
    setModalVisible(true);
  };

  const handleSaveTask = (
    title: string,
    description?: string,
    priority?: any,
    category?: any
  ) => {
    if (editingItem) {
      updateTodo(editingItem.id, {
        title,
        description,
        priority,
        category,
      });
    } else {
      addTodo(title, description, priority, category);
    }
  };

  const handleSpecialComplete = () => {
    setConfettiActive(true);
    try {
      Vibration.vibrate([0, 150, 100, 200]);
    } catch {
      // Titreşim desteklenmeyen cihazlarda yoksay
    }
  };

  return (
    <View style={styles.container}>
      {/* Üst Başlık ve İstatistik */}
      <Header activeCount={activeCount} />

      {/* İlerleme Çubuğu */}
      <ProgressBar
        total={totalCount}
        completed={completedCount}
        rate={completionRate}
      />

      {/* Arama Çubuğu */}
      <SearchBar query={searchQuery} onChangeQuery={setSearchQuery} />

      {/* Durum Filtresi */}
      <StatusFilter
        currentStatus={filterStatus}
        onSelectStatus={setFilterStatus}
        counts={{
          all: totalCount,
          active: activeCount,
          completed: completedCount,
        }}
      />

      {/* Kategori Çipleri */}
      <CategoryFilter
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      {/* Görev Listesi */}
      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.primary} />
        </View>
      ) : (
        <FlatList
          data={filteredTodos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TaskItem
              item={item}
              onToggle={toggleTodo}
              onEdit={handleOpenEditModal}
              onDelete={deleteTodo}
              onSpecialComplete={handleSpecialComplete}
            />
          )}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <EmptyState
              filterStatus={filterStatus}
              selectedCategory={selectedCategory}
              searchQuery={searchQuery}
            />
          }
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* Yeni Görev Ekleme Butonu (FAB) */}
      <TouchableOpacity
        style={styles.fab}
        onPress={handleOpenAddModal}
        activeOpacity={0.85}
      >
        <Ionicons name="add" size={32} color={Colors.textWhite} />
      </TouchableOpacity>

      {/* Ekleme & Düzenleme Modalı */}
      <TaskModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSave={handleSaveTask}
        initialItem={editingItem}
      />

      {/* Konfeti ve Kutlama Katmanı */}
      <ConfettiOverlay
        active={confettiActive}
        onFinish={() => setConfettiActive(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    paddingBottom: 90,
  },
  fab: {
    position: 'absolute',
    right: Spacing.xl,
    bottom: Spacing.xxl,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.floating,
  },
});
