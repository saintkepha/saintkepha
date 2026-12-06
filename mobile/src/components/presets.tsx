import { Pressable, StyleSheet, View } from 'react-native';

import { T, useColors } from '@/components/ui';
import { Touch } from '@/constants/theme';
import type { Preset } from '@/lib/i18n';
import { useAppState, useI18n } from '@/lib/store';

/** Chips for the suggested habits. Habits the user already has are left out. */
export function PresetChips({ selected, onPick }: { selected?: string; onPick: (p: Preset) => void }) {
  const c = useColors();
  const { t } = useI18n();
  const { habits } = useAppState();
  const taken = new Set(habits.map((h) => h.name.trim().toLocaleLowerCase()));
  const list = t.presets.filter((p) => !taken.has(p.name.toLocaleLowerCase()));
  if (!list.length) return null;
  return (
    <View style={s.chips}>
      {list.map((p) => {
        const on = selected === p.name;
        return (
          <Pressable
            key={p.name}
            accessibilityRole="button"
            accessibilityState={{ selected: on }}
            accessibilityLabel={`${p.name}, ${p.detail}`}
            onPress={() => onPick(p)}
            style={({ pressed }) => [
              s.chip,
              { borderColor: on ? c.green : c.line, backgroundColor: on ? c.greenSoft : pressed ? c.track : c.card },
            ]}>
            <T v="bold">{p.name}</T>
            <T v="small" muted>{p.detail}</T>
          </Pressable>
        );
      })}
    </View>
  );
}

const s = StyleSheet.create({
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { minHeight: Touch + 8, paddingHorizontal: 14, paddingVertical: 6, borderRadius: 16, borderWidth: 2, justifyContent: 'center' },
});
