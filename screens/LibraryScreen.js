// screens/LibraryScreen.js
// Two sections backed by context state: Saved (favorites) and Recently
// played. Each renders compact session cards. Friendly empty states guide
// the user back to Home when a section has nothing yet.

import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import SessionCard from '../components/SessionCard';
import { getSessionById } from '../data/sessions';
import { radius, spacing } from '../theme/colors';

// Small reusable empty-state block.
function EmptyState({ icon, text, colors }) {
  return (
    <View style={[styles.empty, { borderColor: colors.border }]}>
      <Ionicons name={icon} size={28} color={colors.textFaint} />
      <Text style={[styles.emptyText, { color: colors.textMuted }]}>{text}</Text>
    </View>
  );
}

export default function LibraryScreen({ navigation }) {
  const { colors, favorites, recent, addRecent } = useApp();

  const savedSessions = favorites.map(getSessionById).filter(Boolean);
  const recentSessions = recent.map(getSessionById).filter(Boolean);

  const openPlayer = (session) => {
    addRecent(session.id);
    navigation.navigate('Player', { sessionId: session.id });
  };

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.heading, { color: colors.text }]}>Library</Text>

        {/* Saved */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Saved sessions
        </Text>
        {savedSessions.length === 0 ? (
          <EmptyState
            icon="heart-outline"
            text="Tap the heart on any session to save it here."
            colors={colors}
          />
        ) : (
          savedSessions.map((s) => (
            <SessionCard key={s.id} session={s} onPlay={openPlayer} compact />
          ))
        )}

        {/* Recently played */}
        <Text
          style={[styles.sectionTitle, { color: colors.text, marginTop: spacing.xl }]}
        >
          Recently played
        </Text>
        {recentSessions.length === 0 ? (
          <EmptyState
            icon="time-outline"
            text="Sessions you play will show up here."
            colors={colors}
          />
        ) : (
          recentSessions.map((s) => (
            // Compact list rows for recents to differentiate from Saved.
            <Pressable
              key={s.id}
              onPress={() => openPlayer(s)}
              style={[styles.row, { backgroundColor: colors.card }]}
            >
              <View
                style={[styles.rowIcon, { backgroundColor: colors.cardAlt }]}
              >
                <Ionicons name="musical-notes" size={18} color={colors.accent} />
              </View>
              <View style={styles.rowText}>
                <Text style={[styles.rowTitle, { color: colors.text }]}>
                  {s.title}
                </Text>
                <Text style={[styles.rowMeta, { color: colors.textMuted }]}>
                  {s.frequency} · {s.category}
                </Text>
              </View>
              <Ionicons name="play-circle" size={30} color={colors.accent} />
            </Pressable>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  heading: {
    fontSize: 28,
    fontWeight: '800',
    marginVertical: spacing.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: spacing.md,
  },
  empty: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderRadius: radius.md,
    paddingVertical: spacing.xl,
    alignItems: 'center',
    gap: spacing.sm,
  },
  emptyText: {
    fontSize: 14,
    textAlign: 'center',
    paddingHorizontal: spacing.lg,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: radius.md,
    marginBottom: spacing.md,
    gap: spacing.md,
  },
  rowIcon: {
    width: 44,
    height: 44,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowText: { flex: 1 },
  rowTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  rowMeta: {
    fontSize: 13,
    marginTop: 2,
  },
});
