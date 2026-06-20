// components/TimerSelector.js
// Row of timer presets on the Player screen. Selecting one sets the session
// length; the Player counts down from it while playing.

import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useApp } from '../context/AppContext';
import { radius, spacing } from '../theme/colors';

export default function TimerSelector({ options, selected, onSelect }) {
  const { colors } = useApp();

  return (
    <View style={styles.row}>
      {options.map((min) => {
        const active = selected === min;
        return (
          <Pressable
            key={min}
            onPress={() => onSelect(min)}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            style={[
              styles.pill,
              {
                backgroundColor: active ? colors.accent : colors.card,
                borderColor: active ? colors.accent : colors.border,
              },
            ]}
          >
            <Text
              style={[
                styles.text,
                { color: active ? '#FFFFFF' : colors.textMuted },
              ]}
            >
              {min} min
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.md,
  },
  pill: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: radius.pill,
    borderWidth: 1,
  },
  text: {
    fontSize: 15,
    fontWeight: '600',
  },
});
