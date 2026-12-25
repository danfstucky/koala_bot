import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { StoreProvider, useSettings } from '@/state/store';

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StoreProvider>
        <Screens />
      </StoreProvider>
    </SafeAreaProvider>
  );
}

function Screens() {
  const { colors, isDark, welcomed } = useSettings();

  useEffect(() => {
    SplashScreen.hideAsync().catch(() => {});
  }, []);

  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }}>
        <Stack.Protected guard={!welcomed}>
          <Stack.Screen name="welcome" />
        </Stack.Protected>
        <Stack.Protected guard={welcomed}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="find" />
          <Stack.Screen name="module/[id]" />
          <Stack.Screen name="lesson/[id]" />
          <Stack.Screen name="quiz" />
          <Stack.Screen name="review" />
          <Stack.Screen name="dress-up" />
        </Stack.Protected>
      </Stack>
    </>
  );
}
