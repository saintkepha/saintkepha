import { NunitoSans_400Regular, NunitoSans_700Bold, NunitoSans_800ExtraBold } from '@expo-google-fonts/nunito-sans';
import { VarelaRound_400Regular } from '@expo-google-fonts/varela-round';
import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { AppState, useColorScheme } from 'react-native';

import { Colors } from '@/constants/theme';
import { syncReminders } from '@/lib/reminders';
import { I18nProvider, actions, useAppState, useI18n } from '@/lib/store';

SplashScreen.preventAutoHideAsync();

/** Keeps the reminder schedule in step with the habits, the log and the language. */
function ReminderSync() {
  const { habits, log } = useAppState();
  const { t } = useI18n();
  useEffect(() => {
    syncReminders(habits, log, t).catch(() => {});
  }, [habits, log, t]);
  useEffect(() => {
    const sub = AppState.addEventListener('change', (s) => {
      if (s === 'active') {
        const st = actions.snapshot();
        syncReminders(st.habits, st.log, t).catch(() => {});
      }
    });
    return () => sub.remove();
  }, [t]);
  return null;
}

function Screens() {
  const scheme = useColorScheme();
  const c = Colors[scheme === 'dark' ? 'dark' : 'light'];
  const base = scheme === 'dark' ? DarkTheme : DefaultTheme;
  const { t } = useI18n();
  return (
    <ThemeProvider
      value={{ ...base, colors: { ...base.colors, background: c.bg, card: c.card, text: c.ink, primary: c.green, border: c.line } }}>
      <StatusBar style="auto" />
      <ReminderSync />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="habit/[id]"
          options={{ presentation: 'modal', headerShown: true, title: t.editHabit, headerTintColor: c.ink }}
        />
      </Stack>
    </ThemeProvider>
  );
}

export default function RootLayout() {
  const [loaded, error] = useFonts({
    VarelaRound_400Regular,
    NunitoSans_400Regular,
    NunitoSans_700Bold,
    NunitoSans_800ExtraBold,
  });
  useEffect(() => {
    if (loaded || error) SplashScreen.hideAsync();
  }, [loaded, error]);
  if (!loaded && !error) return null;
  return (
    <I18nProvider>
      <Screens />
    </I18nProvider>
  );
}
