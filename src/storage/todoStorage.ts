import AsyncStorage from '@react-native-async-storage/async-storage';
import { TodoItem } from '../types/todo';

const STORAGE_KEY = '@bt_lab_todos_v1';

export const EZEL_SPECIAL_TASK: TodoItem = {
  id: 'special-ezel-task',
  title: 'Ezel ile konuşmak',
  description: 'Günün en güzel ve en özel anı 💖',
  isCompleted: false,
  priority: 'high',
  category: 'Personal',
  createdAt: Date.now(),
  isSpecial: true,
};

const INITIAL_TODOS: TodoItem[] = [
  EZEL_SPECIAL_TASK,
  {
    id: 'demo-1',
    title: 'React Native To-Do uygulamasını keşfet 🚀',
    description: 'Filtreleri, kategori seçimlerini ve öncelik göstergelerini incele.',
    isCompleted: false,
    priority: 'high',
    category: 'Work',
    createdAt: Date.now() - 3600000,
  },
  {
    id: 'demo-2',
    title: 'Haftalık market alışverişi listesi hazırla',
    description: 'Meyve, sebze, süt ve kahve çekirdeği al.',
    isCompleted: false,
    priority: 'medium',
    category: 'Shopping',
    createdAt: Date.now() - 7200000,
  },
  {
    id: 'demo-3',
    title: 'Akşam 30 dakika yürüyüş veya spor yap 🏃‍♂️',
    description: 'Temiz hava ve günlük adım hedefine ulaş.',
    isCompleted: true,
    priority: 'low',
    category: 'Health',
    createdAt: Date.now() - 86400000,
    completedAt: Date.now() - 40000000,
  },
];

export async function loadStoredTodos(): Promise<TodoItem[]> {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    if (jsonValue != null) {
      const parsed = JSON.parse(jsonValue);
      if (Array.isArray(parsed)) {
        // "Ezel ile konuşmak" görevinin mevcut olup olmadığını kontrol et
        const hasEzel = parsed.some(
          (t: TodoItem) =>
            t.id === 'special-ezel-task' ||
            (t.title && t.title.toLowerCase().includes('ezel'))
        );

        if (!hasEzel) {
          const updatedTodos = [EZEL_SPECIAL_TASK, ...parsed];
          await saveStoredTodos(updatedTodos);
          return updatedTodos;
        }

        return parsed;
      }
    }
    // İlk açılış: Varsayılan verileri kaydet ve dön
    await saveStoredTodos(INITIAL_TODOS);
    return INITIAL_TODOS;
  } catch (error) {
    console.error('AsyncStorage yüklenirken hata oluştu:', error);
    return INITIAL_TODOS;
  }
}

export async function saveStoredTodos(todos: TodoItem[]): Promise<void> {
  try {
    const jsonValue = JSON.stringify(todos);
    await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
  } catch (error) {
    console.error('AsyncStorage kaydedilirken hata oluştu:', error);
  }
}
