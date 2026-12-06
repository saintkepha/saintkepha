import { Stack, router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Switch, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PresetChips } from '@/components/presets';
import { Button, Card, T, useColors } from '@/components/ui';
import { Fonts, Page, Radius, Touch } from '@/constants/theme';
import type { Reminder } from '@/lib/habits';
import type { Preset } from '@/lib/i18n';
import { ensurePermission } from '@/lib/reminders';
import { actions, useAppState, useI18n } from '@/lib/store';

const pad = (n: number) => String(n).padStart(2, '0');

function Stepper({ label, value, max, step, onChange }: { label: string; value: number; max: number; step: number; onChange: (v: number) => void }) {
  const c = useColors();
  const { t } = useI18n();
  const wrap = (v: number) => ((v % (max + 1)) + (max + 1)) % (max + 1);
  const btn = (sign: 1 | -1) => (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={sign > 0 ? t.later(label) : t.earlier(label)}
      onPress={() => onChange(wrap(value + sign * step))}
      style={({ pressed }) => [s.step, { borderColor: c.line, backgroundColor: pressed ? c.track : c.card }]}>
      <T v="heading">{sign > 0 ? '+' : '−'}</T>
    </Pressable>
  );
  return (
    <View style={{ flex: 1, gap: 6 }}>
      <T v="small" muted>{label}</T>
      <View style={s.stepRow} accessible={false}>
        {btn(-1)}
        <T v="heading" style={s.stepValue} accessibilityLabel={`${label} ${value}`}>{pad(value)}</T>
        {btn(1)}
      </View>
    </View>
  );
}

export default function HabitForm() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const { t } = useI18n();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { habits } = useAppState();
  const existing = habits.find((h) => h.id === id);
  const isNew = !existing;

  const [name, setName] = useState(existing?.name ?? '');
  const [detail, setDetail] = useState(existing?.detail ?? '');
  const [remind, setRemind] = useState(!!existing?.reminder);
  const [time, setTime] = useState<Reminder>(existing?.reminder ?? { hour: 20, minute: 0 });
  const [error, setError] = useState('');

  const pick = (p: Preset) => {
    setName(p.name);
    setDetail(p.detail);
    setTime({ hour: p.hour, minute: p.minute });
    setError('');
  };

  const save = async () => {
    if (!name.trim()) {
      setError(t.nameRequired);
      return;
    }
    let reminder: Reminder | null = remind ? time : null;
    if (reminder && !(await ensurePermission().catch(() => false))) {
      Alert.alert(t.reminder, t.notifDenied);
    }
    if (existing) actions.updateHabit(existing.id, { name, detail, reminder });
    else actions.addHabit(name, detail, reminder);
    router.back();
  };

  const remove = () => {
    if (!existing) return;
    Alert.alert(t.deleteHabit, t.deleteHabitConfirm(existing.name), [
      { text: t.cancel, style: 'cancel' },
      {
        text: t.delete,
        style: 'destructive',
        onPress: () => {
          actions.deleteHabit(existing.id);
          router.back();
        },
      },
    ]);
  };

  const input = [s.input, { borderColor: c.line, backgroundColor: c.card, color: c.ink }];

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: c.bg }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Stack.Screen options={{ title: isNew ? t.newHabit : t.editHabit, headerStyle: { backgroundColor: c.bg } }} />
      <ScrollView contentContainerStyle={[Page, { padding: 20, paddingBottom: insets.bottom + 32, gap: 16 }]} keyboardShouldPersistTaps="handled">
        {isNew && (
          <Card style={{ gap: 10 }}>
            <View>
              <T v="heading" accessibilityRole="header">{t.presetsTitle}</T>
              <T v="small" muted>{t.presetsHelp}</T>
            </View>
            <PresetChips selected={name.trim()} onPick={pick} />
          </Card>
        )}

        <Card style={{ gap: 14 }}>
          <View style={{ gap: 6 }}>
            <T v="label" nativeID="nameLabel">{t.name}</T>
            <TextInput
              value={name}
              onChangeText={(v) => {
                setName(v);
                if (error) setError('');
              }}
              placeholder={t.namePh}
              placeholderTextColor={c.mute}
              accessibilityLabelledBy="nameLabel"
              accessibilityLabel={t.name}
                            maxLength={40}
              returnKeyType="next"
              style={[input, error ? { borderColor: c.danger } : null]}
            />
            {!!error && <T v="small" color={c.danger} accessibilityLiveRegion="polite">{error}</T>}
          </View>
          <View style={{ gap: 6 }}>
            <T v="label" nativeID="detailLabel">{t.detail}</T>
            <TextInput
              value={detail}
              onChangeText={setDetail}
              placeholder={t.detailPh}
              placeholderTextColor={c.mute}
              accessibilityLabelledBy="detailLabel"
              accessibilityLabel={t.detail}
              maxLength={40}
              style={input}
            />
          </View>
        </Card>

        <Card style={{ gap: 14 }}>
          <View style={s.switchRow}>
            <View style={{ flex: 1 }}>
              <T v="bold">{t.reminder}</T>
              <T v="small" muted>{t.reminderHelp}</T>
            </View>
            <Switch
              value={remind}
              onValueChange={setRemind}
              accessibilityLabel={t.reminder}
              trackColor={{ true: c.green, false: c.track }}
              thumbColor={Platform.OS === 'android' ? c.card : undefined}
            />
          </View>
          {remind && (
            <View style={s.time}>
              <Stepper label={t.hour} value={time.hour} max={23} step={1} onChange={(hour) => setTime({ ...time, hour })} />
              <Stepper label={t.minute} value={time.minute} max={59} step={5} onChange={(minute) => setTime({ ...time, minute: minute - (minute % 5) })} />
            </View>
          )}
        </Card>

        <Button label={t.save} onPress={save} />
        {!isNew && <Button label={t.deleteHabit} kind="danger" onPress={remove} />}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  input: { minHeight: Touch + 4, borderWidth: 2, borderRadius: Radius.sm, paddingHorizontal: 14, fontSize: 17, fontFamily: Fonts.body },
  switchRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  time: { flexDirection: 'row', gap: 16 },
  stepRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  step: { width: Touch, height: Touch, borderRadius: Radius.sm, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  stepValue: { flex: 1, textAlign: 'center', fontVariant: ['tabular-nums'] },
});
