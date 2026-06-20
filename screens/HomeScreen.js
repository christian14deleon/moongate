// screens/HomeScreen.js
// Landing screen. Shows a time-aware greeting, a horizontal category filter,
// and the list of sessions for the selected category. Tapping play opens the
// Player and records the session as "recently played".

import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import CategoryChip from '../components/CategoryChip';
import SessionCard from '../components/SessionCard';
import { CATEGORIES, getSessionsByCategory } from '../data/sessions';
import { spacing } from '../theme/colors';

// Friendly greeting based on the device clock.
function greetingForNow() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
}

export default function HomeScreen({ navigation }) {
  const { colors, addRecent } = useApp();
  const [category, setCategory] = useState('All');

  const sessions = useMemo(() => getSessionsByCategory(category), [category]);

  const openPlayer = (session) => {
    addRecent(session.id);
    navigation.navigate('Player', { sessionId: session.id });
  };

  const filters = ['All', ...CATEGORIES];

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      <FlatList
        data={sessions}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View>
            <Text style={[styles.greeting, { color: colors.textMuted }]}>
              {greetingForNow()}
            </Text>
            <Text style={[styles.heading, { color: colors.text }]}>
              Find your frequency
            </Text>

            {/* Category filter row */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.filters}
              contentContainerStyle={styles.filtersContent}
            >
              {filters.map((c) => (
                <CategoryChip
                  key={c}
                  label={c}
                  active={category === c}
                  onPress={() => setCategory(c)}
                />
              ))}
            </ScrollView>

            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              {category === 'All' ? 'All sessions' : `${category} sessions`}
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <SessionCard session={item} onPlay={openPlayer} />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  greeting: {
    fontSize: 15,
    marginTop: spacing.sm,
  },
  heading: {
    fontSize: 28,
    fontWeight: '800',
    marginTop: 2,
  },
  filters: {
    marginTop: spacing.lg,
  },
  filtersContent: {
    paddingVertical: spacing.xs,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: spacing.lg,
    marginBottom: spacing.md,
  },
});
