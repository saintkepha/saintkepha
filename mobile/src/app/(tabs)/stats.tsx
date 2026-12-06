import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Card, T, useColors } from '@/components/ui';
import { Page } from '@/constants/theme';
import { completionRate, currentStreak, dailyTotals, fromKey, longestStreak } from '@/lib/habits';
import { formatDate } from '@/lib/i18n';
import { useAppState, useI18n } from '@/lib/store';

const WEEKS = 5;

export default function Stats() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const { habits, log } = useAppState();
  const { t, lang } = useI18n();
  const totals = dailyTotals(habits, log, WEEKS * 7);
  const shade = (done: number, total: number) => {
    if (!total || !done) return c.track;
    const f = done / total;
    return f >= 1 ? c.green : f >= 0.5 ? `${c.green}B3` : `${c.green}66`;
  };

  return (
    <ScrollView
      style={{ backgroundColor: c.bg }}
      contentContainerStyle={[Page, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 120, paddingHorizontal: 20, gap: 16 }]}>
      <T v="title" accessibilityRole="header">{t.statsTitle}</T>
      {habits.length === 0 ? (
        <Card><T muted>{t.noStats}</T></Card>
      ) : (
        <>
          <Card style={{ gap: 12 }}>
            <T v="heading" accessibilityRole="header">{t.last5Weeks}</T>
            <View style={{ gap: 6 }}>
              {Array.from({ length: WEEKS }, (_, w) => (
                <View key={w} style={s.week}>
                  {totals.slice(w * 7, w * 7 + 7).map(({ day, done, total }) => (
                    <View
                      key={day}
                      accessible
                      accessibilityLabel={`${formatDate(fromKey(day), lang, { day: 'numeric', month: 'long' })}: ${t.heatLegend(done, total)}`}
                      style={[s.cell, { backgroundColor: shade(done, total) }]}
                    />
                  ))}
                </View>
              ))}
            </View>
          </Card>
          {habits.map((h) => {
            const days = log[h.id] ?? [];
            const rate = Math.round(completionRate(days) * 100);
            return (
              <Card key={h.id} style={{ gap: 12 }}>
                <T v="heading" accessibilityRole="header">{h.name}</T>
                <View style={s.facts}>
                  <View style={[s.fact, { borderColor: c.line, backgroundColor: c.bg }]}>
                    <T v="small" muted>{t.current}</T>
                    <T v="heading">{t.days(currentStreak(days))}</T>
                  </View>
                  <View style={[s.fact, { borderColor: c.line, backgroundColor: c.bg }]}>
                    <T v="small" muted>{t.longest}</T>
                    <T v="heading">{t.days(longestStreak(days))}</T>
                  </View>
                </View>
                <View accessible accessibilityLabel={`${t.week}: ${lang === 'tr' ? `%${rate}` : `${rate}%`}`}>
                  <View style={s.barHead}>
                    <T v="small" muted>{t.week}</T>
                    <T v="label">{lang === 'tr' ? `%${rate}` : `${rate}%`}</T>
                  </View>
                  <View style={[s.track, { backgroundColor: c.track }]}>
                    <View style={[s.fill, { width: `${rate}%`, backgroundColor: c.green }]} />
                  </View>
                </View>
              </Card>
            );
          })}
        </>
      )}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  week: { flexDirection: 'row', gap: 6 },
  cell: { flex: 1, aspectRatio: 1, borderRadius: 8 },
  facts: { flexDirection: 'row', gap: 10 },
  fact: { flex: 1, borderWidth: 2, borderRadius: 16, padding: 12, gap: 2 },
  barHead: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  track: { height: 14, borderRadius: 7, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 7 },
});
