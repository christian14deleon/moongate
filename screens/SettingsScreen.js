// screens/SettingsScreen.js
// Preferences screen. The dark mode toggle is fully functional (it drives the
// app-wide theme through context). The other toggles are UI-only placeholders
// kept in local state, so the layout feels complete without pretending to do
// things the frontend can't yet.

import React, { useState } from 'react';
import { View, Text, Switch, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context/AppContext';
import { radius, spacing } from '../theme/colors';

// A single settings row with an icon, label, and a control on the right.
function Row({ icon, label, sublabel, colors, right, last }) {
  return (
    <View
      style={[
        styles.row,
        { borderBottomColor: colors.border },
        last && { borderBottomWidth: 0 },
      ]}
    >
      <View style={[styles.rowIcon, { backgroundColor: colors.cardAlt }]}>
        <Ionicons name={icon} size={18} color={colors.accent} />
      </View>
      <View style={styles.rowText}>
        <Text style={[styles.rowLabel, { color: colors.text }]}>{label}</Text>
        {sublabel ? (
          <Text style={[styles.rowSub, { color: colors.textMuted }]}>
            {sublabel}
          </Text>
        ) : null}
      </View>
      <View>{right}</View>
    </View>
  );
}

export default function SettingsScreen() {
  const { colors, isDark, toggleTheme } = useApp();

  // UI-only preferences (local state only).
  const [notifications, setNotifications] = useState(true);
  const [hiFi, setHiFi] = useState(false);
  const [background, setBackground] = useState(true);

  // Shared props for every Switch so they look consistent.
  const switchProps = {
    trackColor: { false: colors.border, true: colors.accent },
    thumbColor: '#FFFFFF',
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
        <Text style={[styles.heading, { color: colors.text }]}>Settings</Text>

        {/* Appearance group */}
        <Text style={[styles.groupTitle, { color: colors.textMuted }]}>
          Appearance
        </Text>
        <View style={[styles.group, { backgroundColor: colors.card }]}>
          <Row
            icon={isDark ? 'moon' : 'sunny'}
            label="Dark mode"
            sublabel="Use the night-friendly color theme"
            colors={colors}
            last
            right={
              <Switch value={isDark} onValueChange={toggleTheme} {...switchProps} />
            }
          />
        </View>

        {/* Playback group */}
        <Text style={[styles.groupTitle, { color: colors.textMuted }]}>
          Playback
        </Text>
        <View style={[styles.group, { backgroundColor: colors.card }]}>
          <Row
            icon="musical-note"
            label="High quality audio"
            sublabel="Stream at the highest bitrate"
            colors={colors}
            right={
              <Switch value={hiFi} onValueChange={setHiFi} {...switchProps} />
            }
          />
          <Row
            icon="play"
            label="Background playback"
            sublabel="Keep playing when the app is minimized"
            colors={colors}
            last
            right={
              <Switch
                value={background}
                onValueChange={setBackground}
                {...switchProps}
              />
            }
          />
        </View>

        {/* Notifications group */}
        <Text style={[styles.groupTitle, { color: colors.textMuted }]}>
          Notifications
        </Text>
        <View style={[styles.group, { backgroundColor: colors.card }]}>
          <Row
            icon="notifications"
            label="Bedtime reminder"
            sublabel="Nudge me to wind down each night"
            colors={colors}
            last
            right={
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                {...switchProps}
              />
            }
          />
        </View>

        {/* About group (static rows) */}
        <Text style={[styles.groupTitle, { color: colors.textMuted }]}>
          About
        </Text>
        <View style={[styles.group, { backgroundColor: colors.card }]}>
          <Row
            icon="information-circle"
            label="Version"
            colors={colors}
            right={
              <Text style={{ color: colors.textMuted }}>1.0.0</Text>
            }
          />
          <Row
            icon="document-text"
            label="Privacy policy"
            colors={colors}
            last
            right={
              <Ionicons name="chevron-forward" size={18} color={colors.textFaint} />
            }
          />
        </View>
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
  groupTitle: {
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
    marginLeft: spacing.xs,
  },
  group: {
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: spacing.md,
  },
  rowIcon: {
    width: 36,
    height: 36,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowText: { flex: 1 },
  rowLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  rowSub: {
    fontSize: 13,
    marginTop: 2,
  },
});
