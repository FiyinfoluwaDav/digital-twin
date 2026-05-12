import { DarkTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import * as SplashScreen from 'expo-splash-screen';
import 'react-native-reanimated';
import { useEngine } from '../src/hooks/useEngine';
import { colors } from '../src/theme/colors';
import LoadingScreen from '../src/components/LoadingScreen';

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

export const unstable_settings = {
  anchor: '(tabs)',
};

const CustomDarkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.background,
    card: colors.background,
    border: colors.cardBorder,
  },
};

export default function RootLayout() {
  const [appIsReady, setAppIsReady] = useState(false);
  useEngine(); // start simulation ticker logic

  useEffect(() => {
    async function prepare() {
      try {
        // Hide the native splash screen as soon as possible
        // so we can show our custom LoadingScreen
        await SplashScreen.hideAsync();
        
        // Now wait for 4 seconds to show off the premium loading screen
        await new Promise(resolve => setTimeout(resolve, 4000));
      } catch (e) {
        console.warn(e);
      } finally {
        setAppIsReady(true);
      }
    }

    prepare();
  }, []);

  if (!appIsReady) {
    return (
      <ThemeProvider value={CustomDarkTheme}>
        <LoadingScreen />
        <StatusBar style="light" />
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider value={CustomDarkTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="light" />
    </ThemeProvider>
  );
}
