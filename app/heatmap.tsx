import React, { useMemo } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PM, FONT, SHADOW } from '@/theme/tokens';
import { g } from '@/theme/styles';
import { useTheme } from '@/theme/ThemeContext';
import { Icon } from '@/components/Icon';

const HEAT = ['#f4d6c0', '#e8a880', '#d97844', '#b04812'];

export default function Heatmap() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { c } = useTheme();
  const heatScale = [c.warm, ...HEAT];

  const days = useMemo(() => {
    const out: number[] = [];
    for (let w = 0; w < 26; w++) {
      for (let d = 0; d < 7; d++) {
        const r = Math.sin(w * 0.7 + d * 0.3) * 0.5 + Math.random() * 0.6 + 0.1;
        out.push(Math.max(0, Math.min(4, Math.floor(r * 4))));
      }
    }
    return out;
  }, []);

  return (
    <View style={[g.flex1, { backgroundColor: c.bg }]}>
      <StatusBar style={c.isDark ? 'light' : 'dark'} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: insets.top + 4, paddingBottom: insets.bottom + 40 }}>
        <View style={[g.rowBetween, { paddingHorizontal: 24 }]}>
          <Pressable
            onPress={() => router.back()}
            style={[g.iconBtn, { backgroundColor: c.card, borderWidth: c.isDark ? 1 : 0, borderColor: c.border }, SHADOW.sm]}
          >
            <Icon name="chevL" size={18} color={c.text} />
          </Pressable>
          <Text style={{ fontFamily: FONT.sansSemi, fontSize: 13, color: c.text }}>Activity</Text>
          <View style={[g.iconBtn, { backgroundColor: c.card, borderWidth: c.isDark ? 1 : 0, borderColor: c.border }, SHADOW.sm]}>
            <Icon name="share" size={16} color={c.text} />
          </View>
        </View>

        <View style={{ paddingHorizontal: 24, marginTop: 20 }}>
          <Text style={{ fontFamily: FONT.sansSemi, fontSize: 12, color: c.muted, letterSpacing: 1.4 }}>2026 · SO FAR</Text>
          <Text style={{ fontFamily: FONT.serif, fontSize: 48, color: c.text, marginTop: 4 }}>
            <Text style={{ color: PM.accent }}>132</Text>
            <Text style={{ fontFamily: FONT.serifItalic, color: c.muted, fontSize: 24 }}>  days read</Text>
          </Text>
          <Text style={{ fontFamily: FONT.sans, fontSize: 13, color: c.muted, marginTop: 4 }}>
            out of 139 · 95% of the year
          </Text>
        </View>

        {/* heatmap */}
        <View style={[{ marginHorizontal: 20, marginTop: 24, padding: 18, backgroundColor: c.card, borderRadius: 20, borderWidth: c.isDark ? 1 : 0, borderColor: c.border }, SHADOW.sm]}>
          <View style={[g.rowBetween, { marginBottom: 14 }]}>
            <Text style={[g.label, { color: c.muted }]}>READING GARDEN</Text>
            <View style={[g.row, { gap: 4 }]}>
              <Text style={{ fontFamily: FONT.sans, fontSize: 10.5, color: c.muted }}>less</Text>
              {heatScale.map((hc, i) => (
                <View key={i} style={{ width: 10, height: 10, borderRadius: 2, backgroundColor: hc }} />
              ))}
              <Text style={{ fontFamily: FONT.sans, fontSize: 10.5, color: c.muted }}>more</Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row', gap: 3 }}>
            {Array.from({ length: 26 }).map((_, w) => (
              <View key={w} style={{ gap: 3 }}>
                {Array.from({ length: 7 }).map((_, d) => (
                  <View key={d} style={{ width: 11, height: 11, borderRadius: 2.5, backgroundColor: heatScale[days[w * 7 + d]] }} />
                ))}
              </View>
            ))}
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 }}>
            {['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'].map((m) => (
              <Text key={m} style={{ fontFamily: FONT.sansSemi, fontSize: 9.5, color: c.muted }}>{m}</Text>
            ))}
          </View>
        </View>

        {/* streaks */}
        <View style={{ marginHorizontal: 20, marginTop: 14, padding: 18, backgroundColor: c.soft, borderRadius: 20 }}>
          <Text style={[g.label, { color: c.muted }]}>STREAKS</Text>
          <View style={{ flexDirection: 'row', gap: 14, marginTop: 14 }}>
            {[
              { v: '47', l: 'Current', col: PM.accent, sub: 'started Apr 2' },
              { v: '62', l: 'Best ever', col: c.text, sub: 'Jan – Mar' },
              { v: '12', l: 'Books/streak', col: PM.teal, sub: '+ 2 vs last year' },
            ].map((s, i) => (
              <View key={i} style={{ flex: 1 }}>
                <Text style={{ fontFamily: FONT.serif, fontSize: 36, color: s.col }}>{s.v}</Text>
                <Text style={{ fontFamily: FONT.sansSemi, fontSize: 11.5, color: c.text, marginTop: 4 }}>{s.l}</Text>
                <Text style={{ fontFamily: FONT.sans, fontSize: 10.5, color: c.muted, marginTop: 1 }}>{s.sub}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* best hour */}
        <View style={[{ marginHorizontal: 20, marginTop: 14, padding: 16, backgroundColor: c.card, borderRadius: 18, borderWidth: c.isDark ? 1 : 0, borderColor: c.border }, SHADOW.sm]}>
          <Text style={[g.label, { color: c.muted }]}>BEST READING HOUR</Text>
          <Text style={{ fontFamily: FONT.serif, fontSize: 24, color: c.text, marginTop: 2 }}>
            10–11 pm · <Text style={{ fontFamily: FONT.serifItalic, color: PM.teal }}>night owl</Text>
          </Text>
          <View style={{ flexDirection: 'row', gap: 2, marginTop: 14, height: 28, alignItems: 'flex-end' }}>
            {Array.from({ length: 24 }).map((_, h) => {
              const v = Math.max(0, Math.sin((h - 22) * 0.4) * 0.5 + (h > 7 && h < 11 ? 0.5 : h > 19 ? 0.9 : 0.15));
              return (
                <View
                  key={h}
                  style={{ flex: 1, height: Math.max(2, v * 28), backgroundColor: h === 22 ? PM.accent : c.warm, borderRadius: 1.5 }}
                />
              );
            })}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
