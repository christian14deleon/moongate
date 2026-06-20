// components/CategoryChip.js
// A single pill in the horizontal category selector on Home. Shows an
// active (filled) and inactive (outlined) state.

import React from 'react';
import { Text, Pressable, StyleSheet } from 'react-native';
import { useApp } from '../context/AppContext';
import { radius, spacing } from '../theme/colors';

export default function CategoryChip({ label, active, onPress }) {
  const { colors } = useApp();

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      style={[
        styles.chip,
        {
          backgroundColor: active ? colors.accent : colors.card,
          borderColor: active ? colors.accent : colors.border,
        },
      ]}
    >
      <Text
        style={[
          styles.label,
          { color: active ? '#FFFFFF' : colors.textMuted },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    borderWidth: 1,
    marginRight: spacing.sm,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
  },
});
