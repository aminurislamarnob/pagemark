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
import { PMChip } from '@/components/ui';

export default function Notes() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { c } = useTheme();

  return (
    <View style={[g.flex1, { backgroundColor: c.bg }]}>
      <StatusBar style={c.isDark ? 'light' : 'dark'} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: insets.top + 8, paddingBottom: insets.bottom + 40 }}>
        <View style={{ paddingHorizontal: 24 }}>
          <View style={g.rowEndBetween}>
            <View style={[g.row, { gap: 12 }]}>
              <Pressable onPress={() => router.back()} hitSlop={10}>
                <Icon name="chevL" size={22} color={c.text} />
              </Pressable>
              <View>
                <Text style={{ fontFamily: FONT.serif, fontSize: 38, color: c.text }}>Notes</Text>
                <Text style={{ fontFamily: FONT.sans, fontSize: 13, color: c.muted, marginTop: 4 }}>
                  248 highlights · 86 quotes · 32 notes
                </Text>
              </View>
            </View>
            <View style={[g.center, { width: 44, height: 44, borderRadius: 999, backgroundColor: c.feature }, SHADOW.md]}>
              <Icon name="plus" size={20} color={c.onFeature} stroke={2} />
            </View>
          </View>

          <View style={{ flexDirection: 'row', gap: 8, marginTop: 18 }}>
            <PMChip label="All · 366" active color={PM.ink} />
            <PMChip label="Quotes" icon="quote" color={PM.accent} />
            <PMChip label="Notes" icon="pen" />
            <PMChip label="Voice" icon="mic" />
          </View>
        </View>

        <View style={{ marginTop: 22, paddingHorizontal: 20, gap: 14 }}>
          {/* quote card */}
          <View style={{ padding: 20, backgroundColor: c.soft, borderRadius: 20 }}>
            <View style={[g.row, { gap: 10, marginBottom: 10 }]}>
              <BookCover title="Idiot" author="D" width={28} palette={5} variant={1} />
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: FONT.sansSemi, fontSize: 12, color: c.text }}>The Idiot</Text>
                <Text style={{ fontFamily: FONT.sans, fontSize: 10.5, color: c.muted }}>p. 218 · 2 days ago</Text>
              </View>
              <Icon name="quote" size={14} color={PM.accent} />
            </View>
            <Text style={{ fontFamily: FONT.serifItalic, fontSize: 22, lineHeight: 29, color: c.text }}>
              Beauty will save the world.
            </Text>
            <View style={{ flexDirection: 'row', gap: 6, marginTop: 12 }}>
              <PMChip label="Key Idea" color={PM.accent} active />
              <PMChip label="Philosophy" />
            </View>
          </View>

          {/* note card */}
          <View style={[{ padding: 18, backgroundColor: c.card, borderRadius: 20, borderWidth: c.isDark ? 1 : 0, borderColor: c.border }, SHADOW.sm]}>
            <View style={[g.row, { gap: 10, marginBottom: 8 }]}>
              <BookCover title="Pachinko" author="L" width={28} palette={7} variant={1} />
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: FONT.sansSemi, fontSize: 12, color: c.text }}>Pachinko</Text>
                <Text style={{ fontFamily: FONT.sans, fontSize: 10.5, color: c.muted }}>Chapter 4 · today</Text>
              </View>
              <Icon name="pen" size={14} color={c.muted} />
            </View>
            <Text style={{ fontFamily: FONT.sans, fontSize: 14.5, lineHeight: 22, color: c.textSoft }}>
              Sunja's choice to leave Yeongdo feels less about love and more about{' '}
              <Text style={{ backgroundColor: '#fbe5ad', color: PM.ink }}>refusing the shame her village would force on her child</Text>. The
              whole novel turns on this small, defiant act.
            </Text>
          </View>

          {/* voice note */}
          <View style={[g.row, { padding: 16, backgroundColor: c.card, borderRadius: 20, gap: 12, borderWidth: c.isDark ? 1 : 0, borderColor: c.border }, SHADOW.sm]}>
            <View style={[g.center, { width: 44, height: 44, borderRadius: 999, backgroundColor: PM.accentBg }]}>
              <Icon name="mic" size={20} color={PM.accent} stroke={1.8} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontFamily: FONT.sansSemi, fontSize: 12, color: c.text }}>Tomorrow & Tomorrow · ch. 7</Text>
              <Text style={{ fontFamily: FONT.sans, fontSize: 11, color: c.muted, marginTop: 2 }}>
                "Sam and Sadie's friendship vs..."
              </Text>
              <View style={[g.row, { gap: 2.5, marginTop: 8, height: 18 }]}>
                {[6, 10, 14, 8, 16, 12, 18, 10, 14, 6, 12, 16, 14, 10, 16, 12, 8, 14].map((h, i) => (
                  <View key={i} style={{ flex: 1, height: h, backgroundColor: i < 9 ? PM.accent : c.warm, borderRadius: 1 }} />
                ))}
              </View>
            </View>
            <Text style={{ fontFamily: FONT.mono, fontSize: 11, color: c.muted }}>0:48</Text>
          </View>

          {/* dark quote */}
          <View style={{ padding: 20, backgroundColor: c.feature, borderRadius: 20, overflow: 'hidden' }}>
            <Text style={{ fontFamily: FONT.serifItalic, fontSize: 20, lineHeight: 26, color: c.onFeature }}>
              We are how we treat each other{'\n'}and nothing more.
            </Text>
            <View style={[g.rowBetween, { marginTop: 14 }]}>
              <Text style={{ fontFamily: FONT.sans, fontSize: 11, color: 'rgba(255,255,255,0.5)' }}>
                Tomorrow & Tomorrow · p. 312
              </Text>
              <Pressable onPress={() => router.push('/share')}>
                <Icon name="share" size={14} color="rgba(255,255,255,0.5)" />
              </Pressable>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
