import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PM, FONT, SHADOW } from '@/theme/tokens';
import { g } from '@/theme/styles';
import { useTheme } from '@/theme/ThemeContext';
import { Icon } from '@/components/Icon';
import { BookCover } from '@/components/BookCover';
import { PMButton, PMProgress, PMRing } from '@/components/ui';
import { LIB } from '@/data/lib';

export default function Home() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { c } = useTheme();
  const upNext = LIB.filter((b) => b.prog < 100 && b.prog > 0).slice(0, 4);
  const want = LIB.filter((b) => b.prog === 0).slice(0, 1);

  const Label = ({ children }: { children: React.ReactNode }) => (
    <Text style={[g.label, { color: c.muted }]}>{children}</Text>
  );
  const cardStyle = [
    { backgroundColor: c.card, borderRadius: 18, borderWidth: c.isDark ? 1 : 0, borderColor: c.border },
    SHADOW.sm,
  ];

  return (
    <View style={[g.flex1, { backgroundColor: c.bg }]}>
      <StatusBar style={c.isDark ? 'light' : 'dark'} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: insets.top + 8, paddingBottom: 130 }}
      >
        {/* header */}
        <View style={[g.rowBetween, { paddingHorizontal: 24 }]}>
          <View style={{ flex: 1 }}>
            <Label>TUESDAY · MAY 19</Label>
            <Text style={{ fontFamily: FONT.serif, fontSize: 34, lineHeight: 36, color: c.text, marginTop: 2 }}>
              Welcome back,{' '}
              <Text style={{ fontFamily: FONT.serifItalic, color: PM.accent }}>Rafi</Text>.
            </Text>
          </View>
          <View style={[g.iconBtn, { backgroundColor: c.warm }]}>
            <Icon name="bell" size={18} color={c.text} stroke={1.8} />
          </View>
        </View>

        {/* currently reading hero */}
        <View style={{ marginHorizontal: 24, marginTop: 20, padding: 18, backgroundColor: c.feature, borderRadius: 22, overflow: 'hidden' }}>
          <View style={[g.row, { gap: 6, marginBottom: 14 }]}>
            <Icon name="bookmark" size={11} color={PM.accentLight} stroke={2.2} />
            <Text style={{ fontFamily: FONT.sansSemi, fontSize: 11, color: PM.accentLight, letterSpacing: 1.5 }}>
              CURRENTLY READING
            </Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 16 }}>
            <BookCover title="The Idiot" author="Dostoyevsky" width={88} palette={5} variant={1} />
            <View style={{ flex: 1, justifyContent: 'space-between' }}>
              <View>
                <Text style={{ fontFamily: FONT.serif, fontSize: 24, lineHeight: 25, color: c.onFeature }}>The Idiot</Text>
                <Text style={{ fontFamily: FONT.sans, fontSize: 13, color: 'rgba(255,255,255,0.55)', marginTop: 2 }}>
                  Dostoyevsky · 1869
                </Text>
              </View>
              <View>
                <View style={[g.rowBaselineBetween, { marginBottom: 6 }]}>
                  <Text style={{ fontFamily: FONT.mono, fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>p. 324 / 580</Text>
                  <Text style={{ fontFamily: FONT.serif, fontSize: 16, color: PM.accentLight }}>56%</Text>
                </View>
                <PMProgress value={56} color={PM.accentLight} bg="rgba(255,255,255,0.12)" />
              </View>
            </View>
          </View>
          <View style={{ flexDirection: 'row', gap: 10, marginTop: 16 }}>
            <Pressable style={{ flex: 1 }} onPress={() => router.push('/timer')}>
              <PMButton label="Resume reading" variant="primary" icon="play" size="sm" style={{ width: '100%' }} />
            </Pressable>
            <View style={[g.center, { height: 36, width: 36, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.1)' }]}>
              <Icon name="bookmark" size={16} color="#fff" stroke={1.8} />
            </View>
          </View>
        </View>

        {/* today grid */}
        <View style={{ marginHorizontal: 24, marginTop: 14, flexDirection: 'row', gap: 12 }}>
          <View style={[{ flex: 1, padding: 16 }, ...cardStyle]}>
            <View style={[g.row, { gap: 6 }]}>
              <Icon name="flame" size={12} color={PM.accent} stroke={2} />
              <Text style={[g.labelSm, { color: c.muted }]}>STREAK</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 4, marginTop: 4 }}>
              <Text style={{ fontFamily: FONT.serif, fontSize: 38, color: c.text }}>47</Text>
              <Text style={{ fontFamily: FONT.sans, fontSize: 12, color: c.muted }}>days</Text>
            </View>
            <View style={{ flexDirection: 'row', gap: 4, marginTop: 12 }}>
              {[1, 1, 1, 1, 1, 1, 0.4].map((v, i) => (
                <View key={i} style={{ flex: 1, height: 18, borderRadius: 4, backgroundColor: v === 1 ? PM.accent : c.warm, opacity: v }} />
              ))}
            </View>
          </View>
          <View style={[g.row, { flex: 1, padding: 16, gap: 12 }, ...cardStyle]}>
            <PMRing value={68} size={64} stroke={7} color={PM.teal} bg={c.warm}>
              <Text style={{ fontFamily: FONT.serif, fontSize: 17, color: c.text }}>34</Text>
              <Text style={{ fontFamily: FONT.sans, fontSize: 8, color: c.muted }}>/ 50p</Text>
            </PMRing>
            <View style={{ flex: 1 }}>
              <Text style={[g.labelSm, { color: c.muted }]}>TODAY</Text>
              <Text style={{ fontFamily: FONT.serif, fontSize: 18, color: c.text, marginTop: 2 }}>16 to go</Text>
              <Text style={{ fontFamily: FONT.sansSemi, fontSize: 11, color: PM.teal }}>~ 20 min</Text>
            </View>
          </View>
        </View>

        {/* up next */}
        <View style={{ marginTop: 20 }}>
          <View style={[g.rowBetween, { paddingHorizontal: 24, marginBottom: 12 }]}>
            <Label>UP NEXT</Label>
            <Pressable onPress={() => router.push('/library')}>
              <Text style={{ fontFamily: FONT.sansSemi, fontSize: 12, color: PM.accent }}>See all →</Text>
            </Pressable>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 24, gap: 12 }}>
            {[...upNext, ...want].map((b, i) => (
              <Pressable key={i} onPress={() => router.push(`/book/${i}`)}>
                <BookCover title={b.t} author={b.a} width={78} palette={b.p} variant={b.v} />
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* quote of day */}
        <View style={{ marginHorizontal: 24, marginTop: 20, padding: 22, backgroundColor: c.soft, borderRadius: 20 }}>
          <Icon name="quote" size={20} color={PM.accent} />
          <Text style={{ fontFamily: FONT.serifItalic, fontSize: 18, lineHeight: 24, color: c.text, marginTop: 6 }}>
            "Beauty will save the world."
          </Text>
          <View style={[g.rowBetween, { marginTop: 10 }]}>
            <Text style={{ fontFamily: FONT.sans, fontSize: 11, color: c.muted }}>From your highlights · p. 218</Text>
            <Text style={{ fontFamily: FONT.sans, fontSize: 11, color: c.muted }}>The Idiot</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
