import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { TodoItem } from '../types/todo';
import { usePomodoro } from '../hooks/usePomodoro';
import { Colors, Spacing, BorderRadius, Typography, Shadows } from '../constants/theme';

import { ModeSelector } from '../components/pomodoro/ModeSelector';
import { TimerDisplay } from '../components/pomodoro/TimerDisplay';
import { ActiveTaskCard } from '../components/pomodoro/ActiveTaskCard';
import { TaskSelectModal } from '../components/pomodoro/TaskSelectModal';

interface PomodoroScreenProps {
  todos: TodoItem[];
  pomodoroState: ReturnType<typeof usePomodoro>;
}

export const PomodoroScreen: React.FC<PomodoroScreenProps> = ({
  todos,
  pomodoroState,
}) => {
  const {
    mode,
    formattedTime,
    isRunning,
    progress,
    completedSessions,
    selectedTaskId,
    setSelectedTaskId,
    toggleTimer,
    reset,
    skip,
    switchMode,
  } = pomodoroState;

  const [taskModalVisible, setTaskModalVisible] = useState(false);

  // Seçili görevi bul
  const selectedTask = todos.find((t) => t.id === selectedTaskId) || null;

  const getThemeColor = () => {
    switch (mode) {
      case 'shortBreak':
        return Colors.shortBreak;
      case 'longBreak':
        return Colors.longBreak;
      default:
        return Colors.focus;
    }
  };

  const themeColor = getThemeColor();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Üst Başlık & Seans Özeti */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerSubtitle}>Odaklanma & Verimlilik</Text>
          <Text style={styles.headerTitle}>Pomodoro Sayacı</Text>
        </View>

        <View style={styles.sessionBadge}>
          <Ionicons name="flame" size={16} color="#EA580C" style={{ marginRight: 4 }} />
          <Text style={styles.sessionBadgeText}>
            {completedSessions} Seans
          </Text>
        </View>
      </View>

      {/* Mod Seçimi (Odaklan, Kısa Mola, Uzun Mola) */}
      <ModeSelector
        currentMode={mode}
        onSelectMode={switchMode}
        disabled={isRunning}
      />

      {/* Büyük Zamanlayıcı Alanı */}
      <TimerDisplay
        formattedTime={formattedTime}
        progress={progress}
        mode={mode}
        isRunning={isRunning}
      />

      {/* Kontrol Butonları (Sıfırla, Başlat/Duraklat, Atla) */}
      <View style={styles.controlsRow}>
        {/* Sıfırla Butonu */}
        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={reset}
          activeOpacity={0.7}
        >
          <Ionicons name="refresh" size={24} color={Colors.textSecondary} />
        </TouchableOpacity>

        {/* Ana Başlat / Duraklat Butonu */}
        <TouchableOpacity
          style={[
            styles.playButton,
            { backgroundColor: themeColor },
          ]}
          onPress={toggleTimer}
          activeOpacity={0.85}
        >
          <Ionicons
            name={isRunning ? 'pause' : 'play'}
            size={36}
            color={Colors.textWhite}
            style={isRunning ? undefined : { marginLeft: 4 }}
          />
        </TouchableOpacity>

        {/* Sonrakine Geç / Atla Butonu */}
        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={skip}
          activeOpacity={0.7}
        >
          <Ionicons name="play-skip-forward" size={24} color={Colors.textSecondary} />
        </TouchableOpacity>
      </View>

      {/* Odaklanılan Görev Kartı */}
      <ActiveTaskCard
        task={selectedTask}
        onPressSelect={() => setTaskModalVisible(true)}
        onClearTask={selectedTask ? () => setSelectedTaskId(null) : undefined}
      />

      {/* Görev Seçim Modalı */}
      <TaskSelectModal
        visible={taskModalVisible}
        tasks={todos}
        selectedTaskId={selectedTaskId}
        onClose={() => setTaskModalVisible(false)}
        onSelectTask={(id) => setSelectedTaskId(id)}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  contentContainer: {
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.md,
  },
  headerSubtitle: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
    fontWeight: Typography.weights.semiBold,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  headerTitle: {
    fontSize: Typography.sizes.title,
    fontWeight: Typography.weights.bold,
    color: Colors.textPrimary,
  },
  sessionBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFEDD5',
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: BorderRadius.full,
  },
  sessionBadgeText: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    color: '#C2410C',
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: Spacing.md,
    gap: Spacing.xl,
  },
  playButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.floating,
  },
  secondaryButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.card,
  },
});
