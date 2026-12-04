import { useState, useEffect, useRef, useCallback } from 'react';
import { Vibration, Alert } from 'react-native';

export type PomodoroMode = 'focus' | 'shortBreak' | 'longBreak';

export interface PomodoroDurations {
  focus: number;
  shortBreak: number;
  longBreak: number;
}

export const DEFAULT_DURATIONS: PomodoroDurations = {
  focus: 25 * 60,       // 25 dakika
  shortBreak: 5 * 60,   // 5 dakika
  longBreak: 15 * 60,   // 15 dakika
};

export function usePomodoro() {
  const [mode, setMode] = useState<PomodoroMode>('focus');
  const [timeLeft, setTimeLeft] = useState<number>(DEFAULT_DURATIONS.focus);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [completedSessions, setCompletedSessions] = useState<number>(0);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);

  // Interval referansı
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Mod değişimi
  const switchMode = useCallback(
    (newMode: PomodoroMode) => {
      setIsRunning(false);
      setMode(newMode);
      setTimeLeft(DEFAULT_DURATIONS[newMode]);
    },
    []
  );

  // Seans bittiğinde yapılacak işlemler
  const handleSessionComplete = useCallback(() => {
    try {
      Vibration.vibrate([0, 500, 200, 500]);
    } catch {
      // Titreşim desteklenmeyen cihazlarda yoksay
    }

    if (mode === 'focus') {
      const nextSessionCount = completedSessions + 1;
      setCompletedSessions(nextSessionCount);

      if (nextSessionCount % 4 === 0) {
        Alert.alert(
          'Harika İş Çıkardın! 🏆',
          '4 odaklanma seansını tamamladın! Şimdi 15 dakikalık hak ettiğin uzun bir mola zamanı.',
          [
            {
              text: 'Uzun Molaya Başla',
              onPress: () => switchMode('longBreak'),
            },
            { text: 'Kapat', style: 'cancel' },
          ]
        );
        switchMode('longBreak');
      } else {
        Alert.alert(
          'Tebrikler! 🎉',
          '25 dakikalık odaklanma seansını tamamladın. Şimdi 5 dakikalık kısa bir mola ver.',
          [
            {
              text: 'Kısa Molaya Başla',
              onPress: () => switchMode('shortBreak'),
            },
            { text: 'Kapat', style: 'cancel' },
          ]
        );
        switchMode('shortBreak');
      }
    } else {
      Alert.alert(
        'Mola Bitti! ⚡',
        'Dinlendin ve tazelendin. Yeni bir odaklanma seansına hazır mısın?',
        [
          {
            text: 'Odaklanmaya Başla',
            onPress: () => switchMode('focus'),
          },
          { text: 'Kapat', style: 'cancel' },
        ]
      );
      switchMode('focus');
    }
  }, [mode, completedSessions, switchMode]);

  // Zamanlayıcı geri sayımı
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current!);
            setIsRunning(false);
            handleSessionComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, handleSessionComplete]);

  // Zamanlayıcıyı başlat / duraklat
  const toggleTimer = useCallback(() => {
    setIsRunning((prev) => !prev);
  }, []);

  // Zamanlayıcıyı sıfırla
  const reset = useCallback(() => {
    setIsRunning(false);
    setTimeLeft(DEFAULT_DURATIONS[mode]);
  }, [mode]);

  // Seansı atla
  const skip = useCallback(() => {
    setIsRunning(false);
    if (mode === 'focus') {
      switchMode('shortBreak');
    } else {
      switchMode('focus');
    }
  }, [mode, switchMode]);

  // Toplam süre ve ilerleme yüzdesi (0 - 1 arası)
  const totalDuration = DEFAULT_DURATIONS[mode];
  const progress = totalDuration > 0 ? (totalDuration - timeLeft) / totalDuration : 0;

  // Formatlanmış süre (MM:SS)
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds
    .toString()
    .padStart(2, '0')}`;

  return {
    mode,
    timeLeft,
    formattedTime,
    isRunning,
    progress,
    totalDuration,
    completedSessions,
    selectedTaskId,
    setSelectedTaskId,
    toggleTimer,
    reset,
    skip,
    switchMode,
  };
}
