import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

import { Button, Card, Ring, T, useColors } from '@/components/ui';
import { Radius, Touch } from '@/constants/theme';
import { currentStreak, dayKey, type Habit } from '@/lib/habits';
import { formatDate } from '@/lib/i18n';
import { actions, useAppState, useI18n } from '@/lib/store';

function Check({ color }: { color: string }) {
  return (
    <Svg width={18} height={18} viewBox="0 0 24 24">
      <Path d="M5 12.5l4.5 4.5L19 7.5" stroke={color} strokeWidth={3.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

function Pencil({ color }: { color: string }) {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24">
      <Path d="M4 20h4L19 9l-4-4L4 16v4zM14 6l4 4" stroke={color} strokeWidth={2.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

function HabitRow({ habit, done, streak }: { habit: Habit; done: boolean; streak: number }) {
  const c = useColors();
  const { t } = useI18n();
  const toggle = () => {
    actions.toggle(habit.id);
    Haptics.impactAsync(done ? Haptics.ImpactFeedbackStyle.Light : Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
  };
  return (
    <View style={[s.row, { backgroundColor: done ? c.greenSoft : c.card, borderColor: done ? c.greenLine : c.line }]}>
      <Pressable
        onPress={toggle}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: done }}
        accessibilityLabel={done ? t.markUndone(habit.name) : t.markDone(habit.name)}
        style={({ pressed }) => [s.rowMain, pressed && { opacity: 0.7 }]}>
        <View style={[s.tick, { borderColor: done ? c.green : c.deep, backgroundColor: done ? c.green : 'transparent' }]}>
          {done && <Check color={c.onGreen} />}
        </View>
        <View style={{ flex: 1 }}>
          <T v="bold">{habit.name}</T>
          {!!habit.detail && <T v="small" muted>{habit.detail}</T>}
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <T v="label">{t.days(streak)}</T>
          <T v="small" muted>{t.streak}</T>
        </View>
      </Pressable>
      <Pressable
        onPress={() => router.push({ pathname: '/habit/[id]', params: { id: habit.id } })}
        accessibilityRole="button"
        accessibilityLabel={`${t.edit}: ${habit.name}`}
        hitSlop={4}
        style={({ pressed }) => [s.edit, pressed && { opacity: 0.6 }]}>
        <Pencil color={c.mute} />
      </Pressable>
    </View>
  );
}

export default function Today() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const { habits, log } = useAppState();
  const { t, lang } = useI18n();
  const now = new Date();
  const today = dayKey(now);
  const doneCount = habits.filter((h) => (log[h.id] ?? []).includes(today)).length;
  const hour = now.getHours();
  const greet = hour < 12 ? t.greetMorning : hour < 18 ? t.greetDay : t.greetEvening;

  return (
    <ScrollView
      style={{ backgroundColor: c.bg }}
      contentContainerStyle={{ paddingTop: insets.top + 16, paddingBottom: insets.bottom + 120, paddingHorizontal: 20, gap: 16 }}>
      <View>
        <T v="small" muted>{formatDate(now, lang, { weekday: 'long', day: 'numeric', month: 'long' })}</T>
        <T v="title" accessibilityRole="header">{greet}</T>
      </View>

      {habits.length > 0 ? (
        <>
          <Card style={s.summary}>
            <Ring value={doneCount} total={habits.length} />
            <View style={{ flex: 1 }}>
              <T v="heading">{doneCount === habits.length ? t.allDone : t.doneOf(doneCount, habits.length)}</T>
            </View>
          </Card>
          <T v="label" color={c.deep} accessibilityRole="header">{t.todayTitle}</T>
          <View style={{ gap: 10 }}>
            {habits.map((h) => {
              const days = log[h.id] ?? [];
              return <HabitRow key={h.id} habit={h} done={days.includes(today)} streak={currentStreak(days, today)} />;
            })}
          </View>
          <Button label={t.addHabit} kind="secondary" onPress={() => router.push({ pathname: '/habit/[id]', params: { id: 'new' } })} />
        </>
      ) : (
        <Card style={{ gap: 12 }}>
          <T v="heading" accessibilityRole="header">{t.emptyTitle}</T>
          <T muted>{t.emptyBody}</T>
          <T v="label" color={c.deep} style={{ marginTop: 4 }}>{t.presetsTitle}</T>
          <View style={s.chips}>
            {t.presets.map(([name, detail]) => (
              <Pressable
                key={name}
                accessibilityRole="button"
                accessibilityLabel={`${t.addHabit}: ${name}`}
                onPress={() => actions.addHabit(name, detail, null)}
                style={({ pressed }) => [s.chip, { borderColor: c.line, backgroundColor: pressed ? c.track : c.card }]}>
                <T v="bold">+ {name}</T>
              </Pressable>
            ))}
          </View>
          <Button label={t.addHabit} onPress={() => router.push({ pathname: '/habit/[id]', params: { id: 'new' } })} />
        </Card>
      )}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  summary: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  row: { flexDirection: 'row', alignItems: 'center', borderWidth: 2, borderRadius: Radius.md },
  rowMain: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 64, paddingVertical: 10, paddingLeft: 14 },
  tick: { width: 32, height: 32, borderRadius: 16, borderWidth: 3, alignItems: 'center', justifyContent: 'center' },
  edit: { width: Touch, height: Touch, alignItems: 'center', justifyContent: 'center', marginRight: 4 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { minHeight: Touch, paddingHorizontal: 16, borderRadius: 999, borderWidth: 2, justifyContent: 'center' },
});
