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
import { LIB, Book } from '@/data/lib';

const Shelf = ({
  label,
  subtitle,
  books,
  muted,
}: {
  label: string;
  subtitle: string;
  books: Book[];
  muted?: boolean;
}) => {
  const router = useRouter();
  const { c } = useTheme();
  return (
    <View style={{ marginBottom: 22 }}>
      <View style={[g.rowBaselineBetween, { paddingHorizontal: 24, marginBottom: 12 }]}>
        <View>
          <Text style={{ fontFamily: FONT.serif, fontSize: 20, color: c.text }}>{label}</Text>
          <Text style={{ fontFamily: FONT.sans, fontSize: 11, color: c.muted, marginTop: 2 }}>{subtitle}</Text>
        </View>
        <Icon name="chevR" size={16} color={c.muted} />
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 24, gap: 8, alignItems: 'flex-end' }}>
        {books.map((b, i) => (
          <Pressable key={i} onPress={() => router.push(`/book/${LIB.indexOf(b)}`)} style={{ opacity: muted ? 0.92 : 1 }}>
            <BookCover title={b.t} author={b.a} width={72} palette={b.p} variant={b.v} />
          </Pressable>
        ))}
      </ScrollView>
      <View style={{ marginHorizontal: 24, marginTop: 6, height: 4, backgroundColor: '#a08858', borderRadius: 2 }} />
    </View>
  );
};

export default function Library() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { c } = useTheme();
  const tabs = ['All', 'Reading', 'Want', 'Done'];
  const reading = LIB.filter((b) => b.prog > 0 && b.prog < 100);
  const want = LIB.filter((b) => b.prog === 0);
  const done = LIB.filter((b) => b.prog === 100);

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
              <Text style={{ fontFamily: FONT.serif, fontSize: 40, color: c.text }}>Library</Text>
            </View>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {(['search', 'sliders'] as const).map((ic) => (
                <View key={ic} style={[g.iconBtn, { backgroundColor: c.card, borderWidth: c.isDark ? 1 : 0, borderColor: c.border }, SHADOW.sm]}>
                  <Icon name={ic} size={18} color={c.text} />
                </View>
              ))}
            </View>
          </View>
          <Text style={{ fontFamily: FONT.sans, fontSize: 13, color: c.muted, marginTop: 4 }}>
            {LIB.length} books · 4 collections
          </Text>
          <View style={{ flexDirection: 'row', gap: 6, marginTop: 18 }}>
            {tabs.map((t, i) => (
              <View
                key={t}
                style={{
                  paddingVertical: 8,
                  paddingHorizontal: 14,
                  borderRadius: 999,
                  backgroundColor: i === 1 ? c.text : 'transparent',
                  borderWidth: 1,
                  borderColor: i === 1 ? c.text : c.border,
                }}
              >
                <Text style={{ fontFamily: FONT.sansSemi, fontSize: 13, color: i === 1 ? c.bg : c.muted }}>
                  {t}
                  {i === 1 ? `  ${reading.length}` : ''}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View style={{ marginTop: 22 }}>
          <Shelf label="Reading" subtitle={`${reading.length} books · avg 38% done`} books={reading} />
          <Shelf label="Want to read" subtitle={`${want.length} on the list`} books={want} muted />
          <Shelf label="Finished" subtitle="This year · 5 books" books={done.slice(0, 4)} muted />
        </View>
      </ScrollView>
    </View>
  );
}
