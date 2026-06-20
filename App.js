// App.js
// Entry point. Order matters:
//   SafeAreaProvider -> AppProvider (theme + library state) -> Navigation.
// NavigationContainer gets a theme so its own background matches ours and
// you never see a white flash between screens. The StatusBar flips between
// light/dark icons based on the active theme.

import 'react-native-gesture-handler';
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AppProvider, useApp } from './context/AppContext';
import AppNavigator from './navigation/AppNavigator';

// Inner component so it can read the theme from context (the provider must
// wrap it, so this can't live in the default export directly).
function ThemedApp() {
  const { isDark, colors } = useApp();

  const navTheme = {
    ...(isDark ? DarkTheme : DefaultTheme),
    colors: {
      ...(isDark ? DarkTheme : DefaultTheme).colors,
      background: colors.background,
      card: colors.backgroundAlt,
      text: colors.text,
      primary: colors.accent,
      border: colors.border,
    },
  };

  return (
    <NavigationContainer theme={navTheme}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <AppNavigator />
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <ThemedApp />
      </AppProvider>
    </SafeAreaProvider>
  );
}
