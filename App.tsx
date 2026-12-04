import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { AuthProvider } from './src/context/AuthContext';
import { useTodos } from './src/hooks/useTodos';
import { usePomodoro } from './src/hooks/usePomodoro';
import { Colors } from './src/constants/theme';

import { TodoScreen } from './src/screens/TodoScreen';
import { PomodoroScreen } from './src/screens/PomodoroScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { BottomNavBar, TabType } from './src/components/BottomNavBar';

function MainApp() {
  const [activeTab, setActiveTab] = useState<TabType>('todos');

  // To-Do Durumu (AuthContext ile bulut bağlantılı)
  const todoState = useTodos();

  // Pomodoro Durumu (Sekmeler arası geçişte kesintisiz çalışır)
  const pomodoroState = usePomodoro();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar style="dark" />

      <View style={styles.content}>
        {/* Görevler Ekranı */}
        <View
          style={[
            styles.screenContainer,
            activeTab !== 'todos' && styles.hiddenScreen,
          ]}
        >
          <TodoScreen
            filteredTodos={todoState.filteredTodos}
            isLoading={todoState.isLoading}
            filterStatus={todoState.filterStatus}
            setFilterStatus={todoState.setFilterStatus}
            selectedCategory={todoState.selectedCategory}
            setSelectedCategory={todoState.setSelectedCategory}
            searchQuery={todoState.searchQuery}
            setSearchQuery={todoState.setSearchQuery}
            addTodo={todoState.addTodo}
            toggleTodo={todoState.toggleTodo}
            updateTodo={todoState.updateTodo}
            deleteTodo={todoState.deleteTodo}
            totalCount={todoState.totalCount}
            completedCount={todoState.completedCount}
            activeCount={todoState.activeCount}
            completionRate={todoState.completionRate}
          />
        </View>

        {/* Pomodoro Ekranı */}
        <View
          style={[
            styles.screenContainer,
            activeTab !== 'pomodoro' && styles.hiddenScreen,
          ]}
        >
          <PomodoroScreen
            todos={todoState.todos}
            pomodoroState={pomodoroState}
          />
        </View>

        {/* Profil Ekranı */}
        <View
          style={[
            styles.screenContainer,
            activeTab !== 'profile' && styles.hiddenScreen,
          ]}
        >
          <ProfileScreen
            totalTasks={todoState.totalCount}
            completedTasks={todoState.completedCount}
            pomodoroSessions={pomodoroState.completedSessions}
            onSyncNow={todoState.syncWithCloud}
          />
        </View>
      </View>

      {/* Alt Navigasyon Çubuğu (Görevler, Pomodoro, Profil) */}
      <BottomNavBar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        isPomodoroRunning={pomodoroState.isRunning}
        activeTaskCount={todoState.activeCount}
      />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <MainApp />
      </AuthProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
  },
  screenContainer: {
    flex: 1,
  },
  hiddenScreen: {
    display: 'none',
  },
});
