import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PM, FONT, SHADOW } from '@/theme/tokens';
import { g } from '@/theme/styles';
import { useTheme } from '@/theme/ThemeContext';
import { Icon } from '@/components/Icon';
import { BookCover } from '@/components/BookCover';
import { PMButton, PMProgress } from '@/components/ui';
import { LIB } from '@/data/lib';

export default function BookDetail() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { c } = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const book = LIB[Number(id) || 0] ?? LIB[0];
  const pct = book.pages ? Math.round((book.cur / book.pages) * 100) : 0;

  const RoundBtn = ({ icon, onPress }: { icon: string; onPress?: () => void }) => (
    <Pressable
      onPress={onPress}
      style={[g.iconBtn, { backgroundColor: c.isDark ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.7)' }]}
    >
      <Icon name={icon} size={17} color={c.text} />
    </Pressable>
  );

  return (
    <View style={[g.flex1, { backgroundColor: c.bg }]}>
      <StatusBar style={c.isDark ? 'light' : 'dark'} />
      <LinearGradient
        colors={c.isDark ? ['#241a12', c.bg] : ['#f4e3d0', c.bg]}
        style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 360 }}
      />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: insets.bottom + 40 }}>
        <View style={[g.rowBetween, { paddingTop: insets.top + 2, paddingHorizontal: 16 }]}>
          <RoundBtn icon="chevL" onPress={() => router.back()} />
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <RoundBtn icon="share" onPress={() => router.push('/share')} />
            <RoundBtn icon="settings" />
          </View>
        </View>

        <View style={{ alignItems: 'center', marginTop: 28 }}>
          <BookCover title={book.t} author={book.a} width={156} palette={book.p} variant={book.v} />
        </View>

        <View style={{ alignItems: 'center', marginTop: 22, paddingHorizontal: 32 }}>
          <Text style={{ fontFamily: FONT.serif, fontSize: 28, lineHeight: 29, color: c.text, textAlign: 'center' }}>
            {book.t}
          </Text>
          <Text style={{ fontFamily: FONT.sans, fontSize: 14, color: c.muted, marginTop: 4 }}>{book.a} · 1869</Text>
          <View style={[g.row, { gap: 3, marginTop: 10 }]}>
            {[1, 1, 1, 1, 0].map((v, i) => (
              <Icon key={i} name="star" size={16} color={v ? PM.accent : c.warm} stroke={1.5} />
            ))}
            <Text style={{ fontFamily: FONT.sansSemi, fontSize: 12, color: c.muted, marginLeft: 6 }}>4.5 · your rating</Text>
          </View>
        </View>

        {/* progress card */}
        <View style={[{ marginHorizontal: 20, marginTop: 28, padding: 18, backgroundColor: c.card, borderRadius: 20, borderWidth: c.isDark ? 1 : 0, borderColor: c.border }, SHADOW.md]}>
          <View style={[g.rowBaselineBetween, { marginBottom: 10 }]}>
            <Text style={{ fontFamily: FONT.serif, fontSize: 24, color: c.text }}>
              p. {book.cur}{' '}
              <Text style={{ fontFamily: FONT.serifItalic, fontSize: 14, color: c.muted }}>of {book.pages}</Text>
            </Text>
            <Text style={{ fontFamily: FONT.serif, fontSize: 22, color: PM.accent }}>{pct}%</Text>
          </View>
          <PMProgress value={pct} height={8} bg={c.warm} />
          <View style={[g.rowBetween, { marginTop: 10 }]}>
            <Text style={{ fontFamily: FONT.sansMed, fontSize: 11, color: c.muted }}>Started Apr 28</Text>
            <Text style={{ fontFamily: FONT.sansMed, fontSize: 11, color: c.muted }}>Finish by May 30 →</Text>
          </View>
        </View>

        {/* actions */}
        <View style={{ marginHorizontal: 20, marginTop: 14, flexDirection: 'row', gap: 10 }}>
          <Pressable style={{ flex: 1 }} onPress={() => router.push('/timer')}>
            <PMButton label="Continue reading" variant="primary" icon="play" size="lg" style={{ width: '100%' }} />
          </Pressable>
          <View style={[g.center, { width: 56, height: 56, borderRadius: 999, backgroundColor: c.card, borderWidth: c.isDark ? 1 : 0, borderColor: c.border }, SHADOW.sm]}>
            <Icon name="bookmark" size={20} color={c.text} />
          </View>
        </View>

        {/* tabs */}
        <View style={{ marginHorizontal: 20, marginTop: 24, flexDirection: 'row', gap: 24, borderBottomWidth: 1, borderBottomColor: c.border }}>
          {[
            { l: 'Sessions', a: true },
            { l: 'Notes', n: 12 },
            { l: 'Quotes', n: 8 },
            { l: 'About' },
          ].map((t) => (
            <View key={t.l} style={[g.row, { paddingVertical: 10, gap: 6 }]}>
              <Text style={{ fontFamily: FONT.sansSemi, fontSize: 13.5, color: t.a ? c.text : c.muted }}>{t.l}</Text>
              {t.n ? (
                <View style={{ backgroundColor: c.warm, borderRadius: 999, paddingHorizontal: 6, paddingVertical: 1 }}>
                  <Text style={{ fontFamily: FONT.sansSemi, fontSize: 10, color: c.textSoft }}>{t.n}</Text>
                </View>
              ) : null}
              {t.a ? (
                <View style={{ position: 'absolute', bottom: -1, left: 0, right: 0, height: 2, backgroundColor: PM.accent, borderRadius: 2 }} />
              ) : null}
            </View>
          ))}
        </View>

        {/* sessions */}
        <View style={{ marginHorizontal: 20, marginTop: 8 }}>
          {[
            { d: 'May 18', dur: '32 min', p: '298 → 324', sp: '0.8 p/min' },
            { d: 'May 17', dur: '28 min', p: '276 → 298', sp: '0.8 p/min' },
            { d: 'May 15', dur: '41 min', p: '244 → 276', sp: '0.78 p/min' },
          ].map((s, i) => (
            <View
              key={i}
              style={[
                g.row,
                {
                  paddingVertical: 12,
                  paddingHorizontal: 4,
                  borderBottomWidth: 1,
                  borderBottomColor: c.borderSoft,
                },
              ]}
            >
              <View style={{ width: 4, height: 4, borderRadius: 999, backgroundColor: PM.accent, marginRight: 14 }} />
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: FONT.sansSemi, fontSize: 13, color: c.text }}>{s.d}</Text>
                <Text style={{ fontFamily: FONT.mono, fontSize: 11, color: c.muted, marginTop: 2 }}>
                  {s.p} · {s.sp}
                </Text>
              </View>
              <Text style={{ fontFamily: FONT.serif, fontSize: 18, color: c.text }}>{s.dur}</Text>
            </View>
          ))}
          <Pressable onPress={() => router.push('/notes')} style={{ alignSelf: 'center', marginTop: 16 }}>
            <Text style={{ fontFamily: FONT.sansSemi, fontSize: 13, color: PM.accent }}>View all notes & quotes →</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}
