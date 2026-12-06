/**
 * Ritim tokens, taken from design-system/ritim/MASTER.md ("Applied Values").
 * Keep the two in step: MASTER.md is the source of truth.
 */
export const Colors = {
  light: {
    bg: '#FFFBEB',
    ink: '#0F172A',
    mute: '#475569',
    amber: '#F59E0B',
    amberInk: '#0F172A',
    deep: '#B45309',
    green: '#047857',
    onGreen: '#FFFFFF',
    greenSoft: '#ECFDF5',
    greenLine: '#A7F3D0',
    card: '#FFFFFF',
    line: '#F3E3C9',
    track: '#FDE7B0',
    danger: '#B91C1C',
  },
  dark: {
    bg: '#16110A',
    ink: '#FDF3E1',
    mute: '#CDBFA8',
    amber: '#3A2706',
    amberInk: '#FDE9C2',
    deep: '#F59E0B',
    green: '#34D399',
    onGreen: '#052E22',
    greenSoft: '#0F2A20',
    greenLine: '#1F5A45',
    card: '#221A10',
    line: '#3B2D1A',
    track: '#4A3410',
    danger: '#F87171',
  },
} as const;

export type Palette = { [K in keyof typeof Colors.light]: string };

export const Fonts = {
  display: 'VarelaRound_400Regular',
  body: 'NunitoSans_400Regular',
  bodyBold: 'NunitoSans_700Bold',
  bodyHeavy: 'NunitoSans_800ExtraBold',
} as const;

export const Radius = { sm: 14, md: 18, lg: 26 } as const;

/** Minimum touch target (iOS 44pt, Android 48dp); 48 covers both. */
export const Touch = 48;

/** Keeps content at a readable width on tablets and wide windows. */
export const Page = { width: '100%', maxWidth: 640, alignSelf: 'center' } as const;
