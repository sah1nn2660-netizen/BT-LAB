import { useState, useEffect, useMemo, useCallback } from 'react';
import { TodoItem, Category, Priority, FilterStatus } from '../types/todo';
import { loadStoredTodos, saveStoredTodos } from '../storage/todoStorage';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';

// Supabase veri tabanı kaydı ile TodoItem eşleşmesi
function mapDbToTodo(dbItem: any): TodoItem {
  return {
    id: dbItem.id,
    title: dbItem.title,
    description: dbItem.description || undefined,
    isCompleted: Boolean(dbItem.is_completed),
    priority: dbItem.priority as Priority,
    category: dbItem.category as Exclude<Category, 'All'>,
    createdAt: Number(dbItem.created_at),
    completedAt: dbItem.completed_at ? Number(dbItem.completed_at) : undefined,
    isSpecial: Boolean(dbItem.is_special),
  };
}

function mapTodoToDb(item: TodoItem, userId: string) {
  return {
    id: item.id,
    user_id: userId,
    title: item.title,
    description: item.description || null,
    is_completed: item.isCompleted,
    priority: item.priority,
    category: item.category,
    is_special: Boolean(item.isSpecial),
    created_at: item.createdAt,
    completed_at: item.completedAt || null,
  };
}

export function useTodos() {
  const { user } = useAuth();
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Yerel depolamaya ve state'e kaydet
  const persistLocal = useCallback((newTodos: TodoItem[]) => {
    setTodos(newTodos);
    saveStoredTodos(newTodos);
  }, []);

  // Bulut ile senkronizasyon fonksiyonu
  const syncWithCloud = useCallback(async () => {
    if (!user) return;

    try {
      // 1. Supabase'deki görevleri çek
      const { data: cloudTodos, error } = await supabase
        .from('todos')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Bulut görevleri çekilirken hata:', error);
        return;
      }

      const currentLocal = await loadStoredTodos();

      if (cloudTodos && cloudTodos.length > 0) {
        // Bulutta görev varsa yerel ile birleştir
        const cloudMapped = cloudTodos.map(mapDbToTodo);
        const cloudIds = new Set(cloudMapped.map((t) => t.id));

        // Yerelde olup henüz buluta gitmemiş görevleri bul
        const missingInCloud = currentLocal.filter((t) => !cloudIds.has(t.id));

        if (missingInCloud.length > 0) {
          const uploads = missingInCloud.map((t) => mapTodoToDb(t, user.id));
          await supabase.from('todos').upsert(uploads);
        }

        const merged = [...missingInCloud, ...cloudMapped];
        persistLocal(merged);
      } else if (currentLocal.length > 0) {
        // Bulut boşsa yerel görevleri (örn: Ezel görevi) buluta yükle
        const uploads = currentLocal.map((t) => mapTodoToDb(t, user.id));
        await supabase.from('todos').upsert(uploads);
        persistLocal(currentLocal);
      }
    } catch (err) {
      console.error('Bulut senkronizasyon hatası:', err);
    }
  }, [user, persistLocal]);

  // İlk açılışta yerel verileri yükle ve oturum varsa bulutla eşitle
  useEffect(() => {
    async function init() {
      try {
        const loaded = await loadStoredTodos();
        setTodos(loaded);

        if (user) {
          await syncWithCloud();
        }
      } finally {
        setIsLoading(false);
      }
    }

    init();
  }, [user, syncWithCloud]);

  // Yeni görev ekle
  const addTodo = useCallback(
    async (
      title: string,
      description?: string,
      priority: Priority = 'medium',
      category: Exclude<Category, 'All'> = 'Personal'
    ) => {
      const trimmedTitle = title.trim();
      if (!trimmedTitle) return;

      const newTodo: TodoItem = {
        id: Date.now().toString() + Math.random().toString(36).substring(2, 6),
        title: trimmedTitle,
        description: description?.trim() || undefined,
        isCompleted: false,
        priority,
        category,
        createdAt: Date.now(),
        isSpecial: trimmedTitle.toLowerCase().includes('ezel'),
      };

      const updated = [newTodo, ...todos];
      persistLocal(updated);

      // Kullanıcı giriş yapmışsa buluta kaydet
      if (user) {
        try {
          await supabase.from('todos').insert(mapTodoToDb(newTodo, user.id));
        } catch (err) {
          console.error('Buluta ekleme hatası:', err);
        }
      }
    },
    [todos, user, persistLocal]
  );

  // Görev tamamlandı durumunu değiştir
  const toggleTodo = useCallback(
    async (id: string) => {
      let toggledItem: TodoItem | null = null;

      const updated = todos.map((todo) => {
        if (todo.id === id) {
          const isCompleted = !todo.isCompleted;
          const updatedItem = {
            ...todo,
            isCompleted,
            completedAt: isCompleted ? Date.now() : undefined,
          };
          toggledItem = updatedItem;
          return updatedItem;
        }
        return todo;
      });

      persistLocal(updated);

      // Kullanıcı giriş yapmışsa bulutta güncelle
      if (user && toggledItem) {
        try {
          await supabase
            .from('todos')
            .update({
              is_completed: (toggledItem as TodoItem).isCompleted,
              completed_at: (toggledItem as TodoItem).completedAt || null,
            })
            .eq('id', id);
        } catch (err) {
          console.error('Bulutta güncelleme hatası:', err);
        }
      }
    },
    [todos, user, persistLocal]
  );

  // Görev güncelle
  const updateTodo = useCallback(
    async (
      id: string,
      updates: Partial<Pick<TodoItem, 'title' | 'description' | 'priority' | 'category'>>
    ) => {
      let modifiedItem: TodoItem | null = null;

      const updated = todos.map((todo) => {
        if (todo.id === id) {
          const newItem = {
            ...todo,
            ...updates,
            isSpecial: updates.title
              ? updates.title.toLowerCase().includes('ezel')
              : todo.isSpecial,
          };
          modifiedItem = newItem;
          return newItem;
        }
        return todo;
      });

      persistLocal(updated);

      // Bulutta güncelle
      if (user && modifiedItem) {
        try {
          await supabase
            .from('todos')
            .update({
              title: (modifiedItem as TodoItem).title,
              description: (modifiedItem as TodoItem).description || null,
              priority: (modifiedItem as TodoItem).priority,
              category: (modifiedItem as TodoItem).category,
              is_special: (modifiedItem as TodoItem).isSpecial,
            })
            .eq('id', id);
        } catch (err) {
          console.error('Bulut güncelleme hatası:', err);
        }
      }
    },
    [todos, user, persistLocal]
  );

  // Görev sil
  const deleteTodo = useCallback(
    async (id: string) => {
      const filtered = todos.filter((todo) => todo.id !== id);
      persistLocal(filtered);

      // Buluttan sil
      if (user) {
        try {
          await supabase.from('todos').delete().eq('id', id);
        } catch (err) {
          console.error('Buluttan silme hatası:', err);
        }
      }
    },
    [todos, user, persistLocal]
  );

  // Tamamlananları temizle
  const clearCompleted = useCallback(() => {
    const activeOnly = todos.filter((todo) => !todo.isCompleted);
    persistLocal(activeOnly);

    if (user) {
      try {
        supabase.from('todos').delete().eq('is_completed', true);
      } catch (err) {
        console.error('Buluttan toplu silme hatası:', err);
      }
    }
  }, [todos, user, persistLocal]);

  // Filtrelenmiş görevler listesi
  const filteredTodos = useMemo(() => {
    return todos.filter((todo) => {
      // Durum Filtresi
      if (filterStatus === 'active' && todo.isCompleted) return false;
      if (filterStatus === 'completed' && !todo.isCompleted) return false;

      // Kategori Filtresi
      if (selectedCategory !== 'All' && todo.category !== selectedCategory) {
        return false;
      }

      // Arama Metni Filtresi
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const titleMatch = todo.title.toLowerCase().includes(query);
        const descMatch = todo.description?.toLowerCase().includes(query) ?? false;
        if (!titleMatch && !descMatch) return false;
      }

      return true;
    });
  }, [todos, filterStatus, selectedCategory, searchQuery]);

  // İstatistikler
  const totalCount = todos.length;
  const completedCount = todos.filter((t) => t.isCompleted).length;
  const activeCount = totalCount - completedCount;
  const completionRate = totalCount > 0 ? completedCount / totalCount : 0;

  return {
    todos,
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
    clearCompleted,
    syncWithCloud,
    totalCount,
    completedCount,
    activeCount,
    completionRate,
  };
}
