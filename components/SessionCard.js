// components/SessionCard.js
// The card that represents one sound session. Used on Home (full width) and
// reusable in the Library. The gradient comes from the session's category so
// each category reads with its own color identity.

import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { categoryGradients, radius, spacing } from '../theme/colors';

export default function SessionCard({ session, onPlay, compact = false }) {
  const { colors, isFavorite, toggleFavorite } = useApp();
  const gradient = categoryGradients[session.category] || colors.orbGradient;
  const favorite = isFavorite(session.id);

  return (
    <LinearGradient
      colors={gradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.card, compact && styles.cardCompact]}
    >
      {/* Top row: category tag + favorite toggle */}
      <View style={styles.topRow}>
        <View style={styles.tag}>
          <Text style={styles.tagText}>{session.category}</Text>
        </View>
        <Pressable
          hitSlop={10}
          onPress={() => toggleFavorite(session.id)}
          accessibilityLabel={favorite ? 'Remove from saved' : 'Save session'}
        >
          <Ionicons
            name={favorite ? 'heart' : 'heart-outline'}
            size={22}
            color="#FFFFFF"
          />
        </Pressable>
      </View>

      {/* Title + frequency */}
      <View style={styles.body}>
        <Text style={styles.title}>{session.title}</Text>
        <Text style={styles.meta}>
          {session.frequency} · {session.band}
        </Text>
        {!compact && (
          <Text style={styles.desc} numberOfLines={2}>
            {session.description}
          </Text>
        )}
      </View>

      {/* Play button */}
      <Pressable
        style={styles.playBtn}
        onPress={() => onPlay(session)}
        accessibilityLabel={`Play ${session.title}`}
      >
        <Ionicons name="play" size={20} color={gradient[1]} />
        <Text style={[styles.playText, { color: gradient[1] }]}>Play</Text>
      </Pressable>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    minHeight: 168,
    justifyContent: 'space-between',
  },
  cardCompact: {
    minHeight: 130,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tag: {
    backgroundColor: 'rgba(255,255,255,0.18)',
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  tagText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  body: {
    marginVertical: spacing.md,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
  },
  meta: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 13,
    marginTop: 2,
    fontWeight: '600',
  },
  desc: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 13,
    marginTop: spacing.sm,
    lineHeight: 18,
  },
  playBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    gap: 6,
  },
  playText: {
    fontWeight: '700',
    fontSize: 14,
  },
});
