import type { ReactNode } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  useColorScheme,
  type PressableProps,
  type StyleProp,
  type TextProps,
  type ViewStyle,
} from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { Colors, Fonts, Radius, Touch, type Palette } from '@/constants/theme';

export function useColors(): Palette {
  return Colors[useColorScheme() === 'dark' ? 'dark' : 'light'];
}

type Variant = 'title' | 'heading' | 'body' | 'bold' | 'small' | 'label';

const sizes: Record<Variant, { fontSize: number; lineHeight: number; fontFamily: string }> = {
  title: { fontSize: 32, lineHeight: 36, fontFamily: Fonts.display },
  heading: { fontSize: 20, lineHeight: 26, fontFamily: Fonts.display },
  body: { fontSize: 16, lineHeight: 24, fontFamily: Fonts.body },
  bold: { fontSize: 16, lineHeight: 22, fontFamily: Fonts.bodyBold },
  small: { fontSize: 14, lineHeight: 20, fontFamily: Fonts.body },
  label: { fontSize: 14, lineHeight: 18, fontFamily: Fonts.bodyHeavy },
};

export function T({
  v = 'body',
  muted,
  color,
  style,
  ...rest
}: TextProps & { v?: Variant; muted?: boolean; color?: string }) {
  const c = useColors();
  return <Text {...rest} style={[sizes[v], { color: color ?? (muted ? c.mute : c.ink) }, style]} />;
}

export function Card({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const c = useColors();
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: c.card, borderColor: c.line, shadowColor: c.line },
        style,
      ]}>
      {children}
    </View>
  );
}

export function Button({
  label,
  kind = 'primary',
  style,
  ...rest
}: PressableProps & { label: string; kind?: 'primary' | 'secondary' | 'danger'; style?: StyleProp<ViewStyle> }) {
  const c = useColors();
  const bg = kind === 'primary' ? c.green : 'transparent';
  const fg = kind === 'primary' ? c.onGreen : kind === 'danger' ? c.danger : c.ink;
  const border = kind === 'primary' ? c.green : kind === 'danger' ? c.danger : c.ink;
  return (
    <Pressable
      accessibilityRole="button"
      {...rest}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: bg, borderColor: border, opacity: rest.disabled ? 0.5 : 1 },
        pressed && { transform: [{ translateY: 2 }] },
        style,
      ]}>
      <T v="bold" color={fg}>
        {label}
      </T>
    </Pressable>
  );
}

export function Ring({ value, total, size = 64 }: { value: number; total: number; size?: number }) {
  const c = useColors();
  const stroke = 8;
  const r = (size - stroke) / 2;
  const len = 2 * Math.PI * r;
  const frac = total ? Math.min(1, value / total) : 0;
  return (
    <View style={{ width: size, height: size }} accessible={false}>
      <Svg width={size} height={size}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={c.track} strokeWidth={stroke} fill="none" />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={c.green}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${len * frac} ${len}`}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      <View style={StyleSheet.absoluteFill}>
        <T v="label" style={styles.ringText}>
          {value}/{total}
        </T>
      </View>
    </View>
  );
}

export const styles = StyleSheet.create({
  card: {
    borderWidth: 3,
    borderRadius: Radius.lg,
    padding: 18,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 0,
  },
  button: {
    minHeight: Touch + 4,
    borderWidth: 3,
    borderRadius: Radius.md,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringText: { textAlign: 'center', marginTop: 'auto', marginBottom: 'auto' },
});
