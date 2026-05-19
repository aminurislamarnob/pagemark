import React from 'react';
import { View, Text, ViewStyle, TextStyle, StyleProp } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { PM, FONT } from '@/theme/tokens';
import { Icon } from './Icon';

/* ── Typography helpers ── */
export const Serif = ({ children, style }: { children: React.ReactNode; style?: StyleProp<TextStyle> }) => (
  <Text style={[{ fontFamily: FONT.serif, color: PM.ink, letterSpacing: -0.3 }, style]}>{children}</Text>
);
export const SerifIt = ({ children, style }: { children: React.ReactNode; style?: StyleProp<TextStyle> }) => (
  <Text style={[{ fontFamily: FONT.serifItalic, color: PM.ink, letterSpacing: -0.3 }, style]}>{children}</Text>
);
export const Sans = ({ children, style }: { children: React.ReactNode; style?: StyleProp<TextStyle> }) => (
  <Text style={[{ fontFamily: FONT.sans, color: PM.ink }, style]}>{children}</Text>
);

/* ── Button ── */
type BtnVariant = 'primary' | 'ink' | 'secondary' | 'ghost' | 'teal';
type BtnSize = 'sm' | 'md' | 'lg';

export const PMButton = ({
  label,
  variant = 'primary',
  size = 'md',
  icon,
  dark = false,
  style,
}: {
  label: string;
  variant?: BtnVariant;
  size?: BtnSize;
  icon?: string;
  dark?: boolean;
  style?: StyleProp<ViewStyle>;
}) => {
  const sizes = {
    sm: { h: 36, px: 14, fs: 13 },
    md: { h: 48, px: 18, fs: 15 },
    lg: { h: 56, px: 22, fs: 16 },
  }[size];
  const variants: Record<BtnVariant, { bg: string; fg: string; border: string }> = {
    primary: { bg: PM.accent, fg: '#fff', border: PM.accent },
    ink: { bg: PM.ink, fg: PM.paper, border: PM.ink },
    secondary: {
      bg: dark ? PM.darkCard : '#fff',
      fg: dark ? PM.darkInk : PM.ink,
      border: dark ? PM.darkBorder : PM.border,
    },
    ghost: { bg: 'transparent', fg: dark ? PM.darkInk : PM.ink, border: 'transparent' },
    teal: { bg: PM.teal, fg: '#fff', border: PM.teal },
  };
  const v = variants[variant];
  return (
    <View
      style={[
        {
          height: sizes.h,
          paddingHorizontal: sizes.px,
          borderRadius: 999,
          backgroundColor: v.bg,
          borderWidth: 1,
          borderColor: v.border,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
        },
        style,
      ]}
    >
      {icon ? <Icon name={icon} size={sizes.fs + 3} color={v.fg} stroke={1.8} /> : null}
      <Text style={{ fontFamily: FONT.sansSemi, fontSize: sizes.fs, color: v.fg, letterSpacing: -0.1 }}>
        {label}
      </Text>
    </View>
  );
};

/* ── Chip ── */
export const PMChip = ({
  label,
  active = false,
  dark = false,
  icon,
  color,
}: {
  label: string;
  active?: boolean;
  dark?: boolean;
  icon?: string;
  color?: string;
}) => {
  const bg = active ? color || PM.ink : dark ? PM.darkCard : '#fff';
  const fg = active ? '#fff' : dark ? PM.darkInk : PM.inkSoft;
  const bc = active ? color || PM.ink : dark ? PM.darkBorder : PM.border;
  return (
    <View
      style={{
        height: 32,
        paddingHorizontal: 12,
        borderRadius: 999,
        backgroundColor: bg,
        borderWidth: 1,
        borderColor: bc,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
      }}
    >
      {icon ? <Icon name={icon} size={13} color={fg} stroke={1.8} /> : null}
      <Text style={{ fontFamily: FONT.sansSemi, fontSize: 12.5, color: fg, letterSpacing: -0.1 }}>{label}</Text>
    </View>
  );
};

/* ── Progress bar ── */
export const PMProgress = ({
  value,
  color = PM.accent,
  height = 6,
  bg,
  style,
}: {
  value: number;
  color?: string;
  height?: number;
  bg?: string;
  style?: StyleProp<ViewStyle>;
}) => (
  <View
    style={[
      { height, backgroundColor: bg || 'rgba(26,22,18,0.07)', borderRadius: 999, overflow: 'hidden' },
      style,
    ]}
  >
    <View style={{ width: `${value}%`, height: '100%', backgroundColor: color, borderRadius: 999 }} />
  </View>
);

/* ── Progress ring ── */
export const PMRing = ({
  value,
  size = 80,
  stroke = 8,
  color = PM.accent,
  bg = 'rgba(26,22,18,0.07)',
  children,
}: {
  value: number;
  size?: number;
  stroke?: number;
  color?: string;
  bg?: string;
  children?: React.ReactNode;
}) => {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} style={{ position: 'absolute' }}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={bg} strokeWidth={stroke} fill="none" />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - value / 100)}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      <View style={{ alignItems: 'center' }}>{children}</View>
    </View>
  );
};
