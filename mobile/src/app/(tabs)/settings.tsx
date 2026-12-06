import Constants from 'expo-constants';
import { Alert, Pressable, ScrollView, Share, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, Card, T, useColors } from '@/components/ui';
import { Page, Radius, Touch } from '@/constants/theme';
import type { LangSetting } from '@/lib/i18n';
import { actions, useAppState, useI18n } from '@/lib/store';

export default function Settings() {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const { lang: setting } = useAppState();
  const { t } = useI18n();
  const options: [LangSetting, string][] = [
    ['system', t.langSystem],
    ['tr', t.langTr],
    ['en', t.langEn],
  ];

  const exportData = () => {
    const { habits, log } = actions.snapshot();
    Share.share({ message: JSON.stringify({ app: 'Ritim', exportedAt: new Date().toISOString(), habits, log }, null, 2) }).catch(() => {});
  };

  const reset = () =>
    Alert.alert(t.resetConfirmTitle, t.resetConfirmBody, [
      { text: t.cancel, style: 'cancel' },
      { text: t.delete, style: 'destructive', onPress: () => actions.reset() },
    ]);

  return (
    <ScrollView
      style={{ backgroundColor: c.bg }}
      contentContainerStyle={[Page, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 120, paddingHorizontal: 20, gap: 16 }]}>
      <T v="title" accessibilityRole="header">{t.settingsTitle}</T>

      <Card style={{ gap: 10 }}>
        <T v="heading" accessibilityRole="header">{t.language}</T>
        <View accessibilityRole="radiogroup" style={{ gap: 8 }}>
          {options.map(([value, label]) => {
            const on = setting === value;
            return (
              <Pressable
                key={value}
                accessibilityRole="radio"
                accessibilityState={{ checked: on }}
                onPress={() => actions.setLang(value)}
                style={[s.option, { borderColor: on ? c.green : c.line, backgroundColor: on ? c.greenSoft : c.card }]}>
                <View style={[s.radio, { borderColor: on ? c.green : c.mute }]}>
                  {on && <View style={[s.dot, { backgroundColor: c.green }]} />}
                </View>
                <T v="bold">{label}</T>
              </Pressable>
            );
          })}
        </View>
      </Card>

      <Card style={{ gap: 10 }}>
        <T v="heading" accessibilityRole="header">{t.data}</T>
        <T muted>{t.dataNote}</T>
        <Button label={t.export} kind="secondary" onPress={exportData} />
        <Button label={t.reset} kind="danger" onPress={reset} />
      </Card>

      <Card style={{ gap: 6 }}>
        <T v="heading" accessibilityRole="header">{t.about}</T>
        <T muted>{t.version}: {Constants.expoConfig?.version ?? '1.0.0'}</T>
        <T muted>{t.authors}: Uğurcan Metin</T>
      </Card>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  option: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: Touch + 4, paddingHorizontal: 14, borderWidth: 2, borderRadius: Radius.md },
  radio: { width: 24, height: 24, borderRadius: 12, borderWidth: 2.5, alignItems: 'center', justifyContent: 'center' },
  dot: { width: 12, height: 12, borderRadius: 6 },
});
