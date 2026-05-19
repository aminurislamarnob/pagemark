import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PM, FONT, SHADOW } from '@/theme/tokens';
import { g } from '@/theme/styles';
import { useTheme } from '@/theme/ThemeContext';
import { Icon } from '@/components/Icon';
import { PMRing, PMProgress } from '@/components/ui';

export default function Goals() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { c } = useTheme();

  return (
    <View style={[g.flex1, { backgroundColor: c.bg }]}>
      <StatusBar style={c.isDark ? 'light' : 'dark'} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: insets.top + 8, paddingBottom: insets.bottom + 40 }}>
        <View style={[g.row, { paddingHorizontal: 24, gap: 12 }]}>
          <Pressable onPress={() => router.back()} hitSlop={10}>
            <Icon name="chevL" size={22} color={c.text} />
          </Pressable>
          <View>
            <Text style={{ fontFamily: FONT.serif, fontSize: 38, color: c.text }}>Goals</Text>
            <Text style={{ fontFamily: FONT.sans, fontSize: 13, color: c.muted, marginTop: 4 }}>
              3 active challenges · 18 books to go
            </Text>
          </View>
        </View>

        {/* hero goal */}
        <View style={{ marginHorizontal: 20, marginTop: 22, borderRadius: 24, overflow: 'hidden' }}>
          <LinearGradient colors={['#fbeee5', '#f4d6c0']} style={{ padding: 22 }}>
            <View style={[g.row, { gap: 20 }]}>
              <PMRing value={72} size={108} stroke={10} color={PM.accent}>
                <Text style={{ fontFamily: FONT.serif, fontSize: 32, color: PM.ink }}>18</Text>
                <Text style={{ fontFamily: FONT.sansSemi, fontSize: 10, color: PM.muted, letterSpacing: 1, marginTop: 2 }}>
                  OF 25
                </Text>
              </PMRing>
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: FONT.sansBold, fontSize: 10.5, color: PM.accent, letterSpacing: 1.4 }}>
                  YEARLY CHALLENGE
                </Text>
                <Text style={{ fontFamily: FONT.serif, fontSize: 26, lineHeight: 27, color: PM.ink, marginTop: 4 }}>
                  2026 · 25 books
                </Text>
                <Text style={{ fontFamily: FONT.sansSemi, fontSize: 13, color: PM.teal, marginTop: 4 }}>
                  3 days ahead of pace
                </Text>
              </View>
            </View>
            <View
              style={[
                g.rowBetween,
                {
                  marginTop: 18,
                  paddingVertical: 12,
                  paddingHorizontal: 14,
                  backgroundColor: 'rgba(255,255,255,0.6)',
                  borderRadius: 14,
                },
              ]}
            >
              <Text style={{ fontFamily: FONT.sans, fontSize: 11, color: PM.muted }}>Projected finish</Text>
              <Text style={{ fontFamily: FONT.serif, fontSize: 18, color: PM.ink }}>Nov 4, 2026</Text>
            </View>
          </LinearGradient>
        </View>

        {/* monthly bars */}
        <View style={[{ marginHorizontal: 20, marginTop: 14, padding: 18, backgroundColor: c.card, borderRadius: 20, borderWidth: c.isDark ? 1 : 0, borderColor: c.border }, SHADOW.sm]}>
          <View style={[g.rowBaselineBetween, { marginBottom: 14 }]}>
            <Text style={[g.label, { color: c.muted }]}>THIS MONTH</Text>
            <Text style={{ fontFamily: FONT.serif, fontSize: 14, color: c.text }}>4 / 2 books</Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 5, height: 50, alignItems: 'flex-end' }}>
            {Array.from({ length: 31 }).map((_, i) => {
              const r = (i % 5) * 0.2 + 0.2 + (i > 18 ? 0.4 : 0);
              const filled = i < 19;
              return (
                <View
                  key={i}
                  style={{ flex: 1, height: Math.min(50, r * 50), backgroundColor: filled ? PM.accent : c.warm, borderRadius: 2 }}
                />
              );
            })}
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
            {['MAY 1', 'TODAY', 'MAY 31'].map((l) => (
              <Text key={l} style={{ fontFamily: FONT.sansSemi, fontSize: 9.5, color: c.muted }}>{l}</Text>
            ))}
          </View>
        </View>

        {/* custom challenges */}
        <View style={{ marginHorizontal: 20, marginTop: 14 }}>
          <View style={[g.rowBetween, { marginBottom: 10 }]}>
            <Text style={[g.label, { color: c.muted }]}>CUSTOM CHALLENGES</Text>
            <Icon name="plus" size={16} color={PM.accent} stroke={2.2} />
          </View>
          <View style={{ gap: 10 }}>
            {[
              { l: 'Read 5 Bangladeshi authors', p: 60, col: PM.accent, sub: '3 of 5', icon: 'sparkle' },
              { l: 'Finish the Pachinko trilogy', p: 33, col: PM.teal, sub: '1 of 3', icon: 'book' },
              { l: 'One classic every month', p: 80, col: PM.purple, sub: '4 of 5', icon: 'trophy' },
            ].map((ch, i) => (
              <View key={i} style={[g.row, { padding: 14, backgroundColor: c.card, borderRadius: 16, gap: 12, borderWidth: c.isDark ? 1 : 0, borderColor: c.border }, SHADOW.sm]}>
                <View style={[g.center, { width: 38, height: 38, borderRadius: 12, backgroundColor: ch.col + '1a' }]}>
                  <Icon name={ch.icon} size={18} color={ch.col} stroke={1.8} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontFamily: FONT.sansSemi, fontSize: 13.5, color: c.text }}>{ch.l}</Text>
                  <View style={[g.row, { gap: 8, marginTop: 6 }]}>
                    <PMProgress value={ch.p} color={ch.col} height={4} style={{ flex: 1 }} />
                    <Text style={{ fontFamily: FONT.sansSemi, fontSize: 11, color: c.muted }}>{ch.sub}</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
