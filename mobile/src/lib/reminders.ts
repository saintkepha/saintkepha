import * as Notifications from 'expo-notifications';
import { AndroidImportance } from 'expo-notifications';
import { Platform } from 'react-native';

import { addDays, dayKey, fromKey, type Habit, type Log } from './habits';
import type { Strings } from './i18n';

const CHANNEL = 'reminders';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

/** Asks for permission once; returns whether reminders can be shown. */
export async function ensurePermission(): Promise<boolean> {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(CHANNEL, {
      name: 'Ritim',
      importance: AndroidImportance.DEFAULT,
    });
  }
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  if (!current.canAskAgain) return false;
  const asked = await Notifications.requestPermissionsAsync();
  return asked.granted;
}

/** Days ahead to schedule. iOS keeps at most 64 pending notifications, so this stays small. */
const HORIZON = 7;

/**
 * Rebuilds the reminder schedule as one-off notifications for the next few days,
 * skipping days already ticked off, so nobody is reminded of something they've done.
 * Called on every change and whenever the app comes to the foreground.
 */
export async function syncReminders(habits: Habit[], log: Log, t: Strings, now = new Date()): Promise<void> {
  if (Platform.OS === 'web') return;
  await Notifications.cancelAllScheduledNotificationsAsync();
  const withReminder = habits.filter((h) => h.reminder);
  if (withReminder.length === 0) return;
  const { granted } = await Notifications.getPermissionsAsync();
  if (!granted) return;
  const perDay = Math.max(1, Math.floor(60 / withReminder.length));
  const horizon = Math.min(HORIZON, perDay);
  const today = dayKey(now);
  for (const h of withReminder) {
    const done = new Set(log[h.id] ?? []);
    for (let i = 0; i < horizon; i++) {
      const day = addDays(today, i);
      if (done.has(day)) continue;
      const at = fromKey(day);
      at.setHours(h.reminder!.hour, h.reminder!.minute, 0, 0);
      if (at <= now) continue;
      await Notifications.scheduleNotificationAsync({
        content: { title: t.notifTitle, body: t.notifBody(h.name), data: { habitId: h.id } },
        trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: at, channelId: CHANNEL },
      });
    }
  }
}
