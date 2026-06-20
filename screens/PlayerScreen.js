// screens/PlayerScreen.js
// The full-screen player. Audio is simulated (no copyrighted sound is
// bundled), but everything around it is functional:
//   - Play / Pause toggles the animation and the countdown.
//   - Timer presets (15 / 30 / 60 min) set the session length.
//   - A live countdown ticks down while playing and auto-stops at zero.
//   - The volume slider is a real, draggable control (wired to state).
//
// To add real sound later, see the expo-av notes in the README; the hooks
// here (isPlaying, volume) are exactly what you'd feed into a Sound object.

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Slider from '@react-native-community/slider';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import WaveAnimation from '../components/WaveAnimation';
import EqualizerBars from '../components/EqualizerBars';
import TimerSelector from '../components/TimerSelector';
import { getSessionById, TIMER_OPTIONS } from '../data/sessions';
import { radius, spacing } from '../theme/colors';

// Format seconds as M:SS for the countdown display.
function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function PlayerScreen({ route, navigation }) {
  const { colors, isFavorite, toggleFavorite } = useApp();
  const { sessionId } = route.params;
  const session = useMemo(() => getSessionById(sessionId), [sessionId]);

  const [isPlaying, setIsPlaying] = useState(false);
  const [minutes, setMinutes] = useState(15);
  const [remaining, setRemaining] = useState(15 * 60); // seconds
  const [volume, setVolume] = useState(0.7);

  const intervalRef = useRef(null);

  // When the user picks a new timer length, reset the countdown.
  useEffect(() => {
    setRemaining(minutes * 60);
  }, [minutes]);

  // Drive the countdown whenever we're playing.
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setRemaining((prev) => {
          if (prev <= 1) {
            // Time's up: stop playback and reset to the chosen length.
            clearInterval(intervalRef.current);
            setIsPlaying(false);
            return minutes * 60;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [isPlaying, minutes]);

  if (!session) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.text, padding: spacing.lg }}>
          Session not found.
        </Text>
      </SafeAreaView>
    );
  }

  const favorite = isFavorite(session.id);

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors.background }]}
      edges={['top', 'bottom']}
    >
      {/* Header: back + favorite */}
      <View style={styles.header}>
        <Pressable
          hitSlop={12}
          onPress={() => navigation.goBack()}
          accessibilityLabel="Go back"
        >
          <Ionicons name="chevron-down" size={28} color={colors.text} />
        </Pressable>
        <Text style={[styles.headerLabel, { color: colors.textMuted }]}>
          Now playing
        </Text>
        <Pressable
          hitSlop={12}
          onPress={() => toggleFavorite(session.id)}
          accessibilityLabel={favorite ? 'Remove from saved' : 'Save session'}
        >
          <Ionicons
            name={favorite ? 'heart' : 'heart-outline'}
            size={26}
            color={favorite ? colors.danger : colors.text}
          />
        </Pressable>
      </View>

      {/* Animation block */}
      <View style={styles.visual}>
        <WaveAnimation isPlaying={isPlaying} />
        <View style={styles.eq}>
          <EqualizerBars isPlaying={isPlaying} />
        </View>
      </View>

      {/* Track info + countdown */}
      <View style={styles.info}>
        <Text style={[styles.title, { color: colors.text }]}>
          {session.title}
        </Text>
        <Text style={[styles.subtitle, { color: colors.textMuted }]}>
          {session.frequency} · {session.band} · {session.category}
        </Text>
        <Text style={[styles.countdown, { color: colors.accent }]}>
          {formatTime(remaining)}
        </Text>
      </View>

      {/* Timer presets */}
      <TimerSelector
        options={TIMER_OPTIONS}
        selected={minutes}
        onSelect={setMinutes}
      />

      {/* Transport: rewind / play-pause / forward (rewind+forward are decorative) */}
      <View style={styles.transport}>
        <Ionicons name="play-skip-back" size={26} color={colors.textFaint} />
        <Pressable
          style={[styles.playButton, { backgroundColor: colors.accent }]}
          onPress={() => setIsPlaying((p) => !p)}
          accessibilityLabel={isPlaying ? 'Pause' : 'Play'}
        >
          <Ionicons
            name={isPlaying ? 'pause' : 'play'}
            size={36}
            color="#FFFFFF"
            style={!isPlaying && { marginLeft: 4 }}
          />
        </Pressable>
        <Ionicons name="play-skip-forward" size={26} color={colors.textFaint} />
      </View>

      {/* Volume */}
      <View style={styles.volumeRow}>
        <Ionicons name="volume-low" size={20} color={colors.textMuted} />
        <Slider
          style={styles.slider}
          minimumValue={0}
          maximumValue={1}
          value={volume}
          onValueChange={setVolume}
          minimumTrackTintColor={colors.accent}
          maximumTrackTintColor={colors.border}
          thumbTintColor={colors.accentSoft}
        />
        <Ionicons name="volume-high" size={20} color={colors.textMuted} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  headerLabel: {
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  visual: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  eq: {
    marginTop: spacing.md,
  },
  info: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 14,
    marginTop: spacing.xs,
  },
  countdown: {
    fontSize: 40,
    fontWeight: '800',
    marginTop: spacing.md,
    fontVariant: ['tabular-nums'],
  },
  transport: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xl,
    marginTop: spacing.xl,
  },
  playButton: {
    width: 84,
    height: 84,
    borderRadius: 42,
    alignItems: 'center',
    justifyContent: 'center',
  },
  volumeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    marginTop: spacing.xl,
    marginBottom: spacing.lg,
    gap: spacing.md,
  },
  slider: {
    flex: 1,
    height: 40,
  },
});
