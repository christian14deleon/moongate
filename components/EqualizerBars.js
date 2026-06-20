// components/EqualizerBars.js
// A row of bars that rise and fall like a waveform / equalizer. Reinforces
// the "sound" feel under the breathing orb on the Player screen.
//
// Heights are animated, so these use useNativeDriver: false (layout props
// such as height can't run on the native driver). Performance is fine for
// the handful of bars we render.

import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import { useApp } from '../context/AppContext';

const BAR_COUNT = 7;
const MIN_H = 6;
const MAX_H = 34;

export default function EqualizerBars({ isPlaying }) {
  const { colors } = useApp();

  // One Animated.Value per bar, created once.
  const bars = useRef(
    Array.from({ length: BAR_COUNT }, () => new Animated.Value(MIN_H))
  ).current;

  useEffect(() => {
    const loops = bars.map((bar, i) => {
      // Vary the speed per bar so they don't move in lockstep.
      const up = 280 + i * 70;
      const down = 360 + i * 50;
      return Animated.loop(
        Animated.sequence([
          Animated.timing(bar, {
            toValue: MAX_H - (i % 3) * 6,
            duration: up,
            useNativeDriver: false,
          }),
          Animated.timing(bar, {
            toValue: MIN_H,
            duration: down,
            useNativeDriver: false,
          }),
        ])
      );
    });

    if (isPlaying) {
      loops.forEach((l) => l.start());
    } else {
      // Settle every bar back to the resting height when paused.
      bars.forEach((b) => b.setValue(MIN_H));
    }

    return () => loops.forEach((l) => l.stop());
  }, [isPlaying, bars]);

  return (
    <View style={styles.row}>
      {bars.map((bar, i) => (
        <Animated.View
          key={i}
          style={[
            styles.bar,
            {
              height: bar,
              backgroundColor: i % 2 === 0 ? colors.accent : colors.aqua,
            },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: MAX_H,
    gap: 6,
  },
  bar: {
    width: 5,
    borderRadius: 3,
  },
});
