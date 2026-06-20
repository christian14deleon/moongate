// components/WaveAnimation.js
// The app's signature visual: a slow "breathing" orb wrapped in two
// expanding rings. Built only with the core React Native Animated API.
//
// - The orb gently scales in and out (the breath).
// - Two rings expand outward and fade, like ripples on water.
// When `isPlaying` is false the loops are stopped and the orb rests.

import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useApp } from '../context/AppContext';

const ORB_SIZE = 180;

export default function WaveAnimation({ isPlaying }) {
  const { colors } = useApp();

  // One value for the orb breath, two for the staggered rings.
  const breath = useRef(new Animated.Value(0)).current;
  const ring1 = useRef(new Animated.Value(0)).current;
  const ring2 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // A reusable looping helper for the rings.
    const makeRingLoop = (value, delay) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(value, {
            toValue: 1,
            duration: 3000,
            useNativeDriver: true,
          }),
          Animated.timing(value, {
            toValue: 0,
            duration: 0,
            useNativeDriver: true,
          }),
        ])
      );

    const breathLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(breath, {
          toValue: 1,
          duration: 2600,
          useNativeDriver: true,
        }),
        Animated.timing(breath, {
          toValue: 0,
          duration: 2600,
          useNativeDriver: true,
        }),
      ])
    );

    const r1 = makeRingLoop(ring1, 0);
    const r2 = makeRingLoop(ring2, 1500);

    if (isPlaying) {
      breathLoop.start();
      r1.start();
      r2.start();
    }

    // Always clean up on unmount or when isPlaying flips.
    return () => {
      breathLoop.stop();
      r1.stop();
      r2.stop();
    };
  }, [isPlaying, breath, ring1, ring2]);

  // Orb breathes between 90% and 110% scale.
  const orbScale = breath.interpolate({
    inputRange: [0, 1],
    outputRange: [0.9, 1.1],
  });

  // Each ring grows from the orb outward and fades as it expands.
  const ringStyle = (value) => ({
    transform: [
      {
        scale: value.interpolate({ inputRange: [0, 1], outputRange: [1, 2.1] }),
      },
    ],
    opacity: value.interpolate({ inputRange: [0, 1], outputRange: [0.35, 0] }),
  });

  return (
    <View style={styles.wrap} pointerEvents="none">
      <Animated.View
        style={[styles.ring, { borderColor: colors.accent }, ringStyle(ring1)]}
      />
      <Animated.View
        style={[styles.ring, { borderColor: colors.aqua }, ringStyle(ring2)]}
      />
      <Animated.View style={{ transform: [{ scale: orbScale }] }}>
        <LinearGradient
          colors={colors.orbGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.orb}
        >
          <View style={[styles.orbInner, { backgroundColor: colors.background }]} />
        </LinearGradient>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: ORB_SIZE * 2.2,
    height: ORB_SIZE * 2.2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    position: 'absolute',
    width: ORB_SIZE,
    height: ORB_SIZE,
    borderRadius: ORB_SIZE / 2,
    borderWidth: 1.5,
  },
  orb: {
    width: ORB_SIZE,
    height: ORB_SIZE,
    borderRadius: ORB_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orbInner: {
    width: ORB_SIZE * 0.62,
    height: ORB_SIZE * 0.62,
    borderRadius: ORB_SIZE,
    opacity: 0.55,
  },
});
