import React, { useState, useEffect, useCallback } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, StatusBar, Animated } from 'react-native';
import { Play, Pause, RotateCcw, Coffee, Target } from 'lucide-react-native';

const FOCUS_TIME = 25 * 60;
const BREAK_TIME = 5 * 60;

export default function App() {
  const [timeLeft, setTimeLeft] = useState(FOCUS_TIME);
  const [isActive, setIsActive] = useState(false);
  const [isFocus, setIsFocus] = useState(true);
  const [scaleAnim] = useState(new Animated.Value(1));

  const toggleTimer = () => {
    setIsActive(!isActive);
    animateButton();
  };

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(isFocus ? FOCUS_TIME : BREAK_TIME);
    animateButton();
  };

  const switchMode = useCallback(() => {
    const nextMode = !isFocus;
    setIsFocus(nextMode);
    setTimeLeft(nextMode ? FOCUS_TIME : BREAK_TIME);
    setIsActive(false);
  }, [isFocus]);

  const animateButton = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 0.9, duration: 100, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1, duration: 100, useNativeDriver: true }),
    ]).start();
  };

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      switchMode();
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft, switchMode]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <View style={[styles.container, { backgroundColor: isFocus ? '#0F172A' : '#1E1B4B' }]}>
      <StatusBar barStyle="light-content" />
      
      <View style={styles.header}>
        {isFocus ? (
          <View style={styles.statusBadge}>
            <Target size={20} color="#38BDF8" />
            <Text style={styles.statusText}>专注中</Text>
          </View>
        ) : (
          <View style={[styles.statusBadge, { borderColor: '#A78BFA' }]}>
            <Coffee size={20} color="#A78BFA" />
            <Text style={[styles.statusText, { color: '#A78BFA' }]}>休息中</Text>
          </View>
        )}
      </View>

      <View style={styles.timerContainer}>
        <Text style={styles.timerText}>{formatTime(timeLeft)}</Text>
        <Text style={styles.modeSubtext}>
          {isFocus ? '完成这 25 分钟，保持专注' : '休息一下，恢复精力'}
        </Text>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity onPress={resetTimer} style={styles.iconButton}>
          <RotateCcw size={28} color="#94A3B8" />
        </TouchableOpacity>

        <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
          <TouchableOpacity 
            onPress={toggleTimer} 
            style={[styles.mainButton, { backgroundColor: isFocus ? '#38BDF8' : '#A78BFA' }]}
          >
            {isActive ? (
              <Pause size={32} color="#FFFFFF" fill="#FFFFFF" />
            ) : (
              <Play size={32} color="#FFFFFF" fill="#FFFFFF" style={{ marginLeft: 4 }} />
            )}
          </TouchableOpacity>
        </Animated.View>

        <TouchableOpacity 
          onPress={switchMode} 
          style={styles.iconButton}
        >
          {isFocus ? (
            <Coffee size={28} color="#94A3B8" />
          ) : (
            <Target size={28} color="#94A3B8" />
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 80,
  },
  header: {
    marginTop: 20,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#38BDF8',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  statusText: {
    color: '#38BDF8',
    marginLeft: 8,
    fontWeight: '600',
    fontSize: 16,
  },
  timerContainer: {
    alignItems: 'center',
  },
  timerText: {
    fontSize: 96,
    fontWeight: '200',
    color: '#F8FAFC',
    letterSpacing: -2,
  },
  modeSubtext: {
    color: '#94A3B8',
    fontSize: 16,
    marginTop: 10,
    letterSpacing: 0.5,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    gap: 40,
  },
  mainButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  iconButton: {
    width: 50,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
