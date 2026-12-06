import { NativeTabs } from 'expo-router/native-tabs';

import { useColors } from '@/components/ui';
import { useI18n } from '@/lib/store';

export default function TabsLayout() {
  const c = useColors();
  const { t } = useI18n();
  return (
    <NativeTabs
      backgroundColor={c.card}
      indicatorColor={c.track}
      labelStyle={{ selected: { color: c.ink } }}
      tintColor={c.deep}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>{t.tabToday}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'checkmark.circle', selected: 'checkmark.circle.fill' }} md="check_circle" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="stats">
        <NativeTabs.Trigger.Label>{t.tabStats}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="chart.bar" md="bar_chart" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="settings">
        <NativeTabs.Trigger.Label>{t.tabSettings}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="gearshape" md="settings" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
