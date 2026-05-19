import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PM, FONT, SHADOW } from '@/theme/tokens';
import { g } from '@/theme/styles';
import { useTheme } from '@/theme/ThemeContext';
import { Icon } from '@/components/Icon';

const bars = [
  { m: 'J', v: 320 },
  { m: 'F', v: 480 },
  { m: 'M', v: 620 },
  { m: 'A', v: 780 },
  { m: 'M', v: 1038, h: true },
  { m: 'J', v: 280, dim: true },
  { m: 'J', v: 0, dim: true },
  { m: 'A', v: 0, dim: true },
  { m: 'S', v: 0, dim: true },
  { m: 'O', v: 0, dim: true },
  { m: 'N', v: 0, dim: true },
  { m: 'D', v: 0, dim: true },
];

const tiles = [
  { l: 'Books read', v: '18', u: 'this year', c: PM.accent, ic: 'book', d: '+5' },
  { l: 'Pages read', v: '4,238', u: 'this year', c: PM.teal, ic: 'pen', d: '+412' },
  { l: 'Time reading', v: '63h', u: '38 min', c: PM.ink, ic: 'clock', d: '+3h' },
  { l: 'Avg pace', v: '0.82', u: 'pages/min', c: PM.purple, ic: 'flame', d: '↑' },
];

const links = [
  { l: 'Activity heatmap', r: '/heatmap', ic: 'calendar', c: PM.accent },
  { l: 'Goals & challenges', r: '/goals', ic: 'target', c: PM.teal },
  { l: 'Achievements', r: '/achievements', ic: 'trophy', c: PM.gold },
  { l: '2026 Wrapped', r: '/wrapped', ic: 'sparkle', c: PM.purple },
] as const;

export default function Stats() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { c } = useTheme();
  const cardStyle = [
    { backgroundColor: c.card, borderRadius: 18, borderWidth: c.isDark ? 1 : 0, borderColor: c.border },
    SHADOW.sm,
  ];

  return (
    <View style={[g.flex1, { backgroundColor: c.bg }]}>
      <StatusBar style={c.isDark ? 'light' : 'dark'} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: insets.top + 8, paddingBottom: 130 }}>
        <View style={{ paddingHorizontal: 24 }}>
          <Text style={{ fontFamily: FONT.serif, fontSize: 38, color: c.text }}>Your reading</Text>
          <View style={{ flexDirection: 'row', gap: 8, marginTop: 14 }}>
            {['Week', 'Month', 'Year', 'All'].map((t, i) => (
              <View
                key={t}
                style={{
                  paddingVertical: 7,
                  paddingHorizontal: 14,
                  borderRadius: 999,
                  backgroundColor: i === 2 ? c.text : 'transparent',
                  borderWidth: 1,
                  borderColor: i === 2 ? c.text : c.border,
                }}
              >
                <Text style={{ fontFamily: FONT.sansSemi, fontSize: 12.5, color: i === 2 ? c.bg : c.muted }}>{t}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* tiles */}
        <View style={{ paddingHorizontal: 20, marginTop: 20, flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          {tiles.map((s, i) => (
            <View key={i} style={[{ width: '47.5%', flexGrow: 1, padding: 16 }, ...cardStyle]}>
              <View style={g.rowBetween}>
                <Icon name={s.ic} size={16} color={s.c === PM.ink ? c.text : s.c} stroke={1.8} />
                <View style={{ backgroundColor: PM.tealBg, paddingVertical: 2, paddingHorizontal: 7, borderRadius: 999 }}>
                  <Text style={{ fontFamily: FONT.sansBold, fontSize: 10.5, color: PM.teal }}>{s.d}</Text>
                </View>
              </View>
              <Text style={{ fontFamily: FONT.serif, fontSize: 32, color: c.text, marginTop: 8 }}>{s.v}</Text>
              <Text style={{ fontFamily: FONT.sans, fontSize: 11.5, color: c.muted, marginTop: 2 }}>
                {s.l} · {s.u}
              </Text>
            </View>
          ))}
        </View>

        {/* monthly chart */}
        <View style={{ marginHorizontal: 20, marginTop: 14, padding: 18, backgroundColor: c.feature, borderRadius: 20 }}>
          <View style={g.rowBaselineBetween}>
            <View>
              <Text style={{ fontFamily: FONT.sansSemi, fontSize: 11, color: 'rgba(255,255,255,0.5)', letterSpacing: 1.5 }}>
                PAGES BY MONTH
              </Text>
              <Text style={{ fontFamily: FONT.serif, fontSize: 28, color: PM.accentLight, marginTop: 4 }}>4,238</Text>
            </View>
            <Text style={{ fontFamily: FONT.sans, fontSize: 11, color: 'rgba(255,255,255,0.45)' }}>2026 · YTD</Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 6, height: 100, marginTop: 18 }}>
            {bars.map((b, i) => (
              <View key={i} style={{ flex: 1, alignItems: 'center', gap: 6 }}>
                <View
                  style={{
                    width: '100%',
                    height: (b.v / 1100) * 90 || 4,
                    backgroundColor: b.h ? PM.accentLight : b.dim ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.4)',
                    borderRadius: 4,
                  }}
                />
                <Text style={{ fontFamily: FONT.sansSemi, fontSize: 9.5, color: 'rgba(255,255,255,0.4)' }}>{b.m}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* genre split */}
        <View style={[{ marginHorizontal: 20, marginTop: 14, padding: 16 }, ...cardStyle]}>
          <View style={[g.rowBaselineBetween, { marginBottom: 12 }]}>
            <Text style={[g.label, { color: c.muted }]}>WHERE TIME GOES</Text>
            <Text style={{ fontFamily: FONT.sans, fontSize: 11, color: c.muted }}>by genre</Text>
          </View>
          <View style={{ height: 16, borderRadius: 999, flexDirection: 'row', overflow: 'hidden' }}>
            <View style={{ flex: 42, backgroundColor: PM.accent }} />
            <View style={{ flex: 26, backgroundColor: PM.teal }} />
            <View style={{ flex: 18, backgroundColor: PM.purple }} />
            <View style={{ flex: 9, backgroundColor: PM.gold }} />
            <View style={{ flex: 5, backgroundColor: PM.muted }} />
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 14 }}>
            {[
              { c: PM.accent, l: 'Literary fiction', v: '42%' },
              { c: PM.teal, l: 'Memoir', v: '26%' },
              { c: PM.purple, l: 'Sci-fi', v: '18%' },
              { c: PM.gold, l: 'Essays', v: '9%' },
            ].map((gn, i) => (
              <View key={i} style={[g.row, { width: '50%', gap: 8, paddingVertical: 4 }]}>
                <View style={{ width: 8, height: 8, borderRadius: 2, backgroundColor: gn.c }} />
                <Text style={{ fontFamily: FONT.sans, fontSize: 12, color: c.textSoft, flex: 1 }}>{gn.l}</Text>
                <Text style={{ fontFamily: FONT.sansSemi, fontSize: 12, color: c.text, marginRight: 12 }}>{gn.v}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* more insights */}
        <View style={{ marginHorizontal: 20, marginTop: 18 }}>
          <Text style={[g.label, { color: c.muted, marginBottom: 10, marginLeft: 4 }]}>MORE</Text>
          <View style={[{ backgroundColor: c.card, borderRadius: 16, overflow: 'hidden', borderWidth: c.isDark ? 1 : 0, borderColor: c.border }, SHADOW.sm]}>
            {links.map((lk, i) => (
              <Pressable
                key={lk.r}
                onPress={() => router.push(lk.r as any)}
                style={[
                  g.row,
                  {
                    paddingVertical: 14,
                    paddingHorizontal: 14,
                    borderBottomWidth: i === links.length - 1 ? 0 : 1,
                    borderBottomColor: c.borderSoft,
                  },
                ]}
              >
                <View style={[g.center, { width: 32, height: 32, borderRadius: 9, backgroundColor: lk.c, marginRight: 12 }]}>
                  <Icon name={lk.ic} size={17} color="#fff" stroke={1.8} />
                </View>
                <Text style={{ flex: 1, fontFamily: FONT.sansMed, fontSize: 15, color: c.text }}>{lk.l}</Text>
                <Icon name="chevR" size={13} color={c.mutedSoft} />
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
