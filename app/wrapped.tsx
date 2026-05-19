import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PM, FONT } from '@/theme/tokens';
import { Icon } from '@/components/Icon';
import { BookCover } from '@/components/BookCover';
import { PMButton } from '@/components/ui';

const Glow = ({ color, style }: { color: string; style: any }) => (
  <View
    style={[
      { position: 'absolute', width: 280, height: 280, borderRadius: 999, backgroundColor: color, opacity: 0.35 },
      style,
    ]}
  />
);

export default function Wrapped() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={{ flex: 1, backgroundColor: '#1a0e08' }}>
      <StatusBar style="light" />
      <LinearGradient colors={['#2a1a10', '#1a0e08']} style={StyleSheet.absoluteFill} />
      <Glow color="#c2582a" style={{ top: -60, left: -80 }} />
      <Glow color="#2a7c72" style={{ bottom: -40, right: -90 }} />

      {/* top mark */}
      <View style={{ alignItems: 'center', marginTop: insets.top + 8 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 6, paddingHorizontal: 14, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.1)' }}>
          <Icon name="sparkle" size={11} color="#e87c4f" stroke={2} />
          <Text style={{ fontFamily: FONT.sansSemi, fontSize: 11, color: '#fff', letterSpacing: 1.5 }}>
            2026 WRAPPED
          </Text>
        </View>
      </View>

      {/* huge number */}
      <View style={{ alignItems: 'center', marginTop: 40 }}>
        <Text style={{ fontFamily: FONT.serif, fontSize: 200, lineHeight: 180, color: '#fff', letterSpacing: -10 }}>
          18
        </Text>
        <Text style={{ fontFamily: FONT.serifItalic, fontSize: 26, color: PM.accentLight, marginTop: 10 }}>
          books, this year.
        </Text>
      </View>

      {/* book stack */}
      <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 10, marginTop: 36 }}>
        {[
          { t: 'Idiot', a: 'D', p: 5, v: 1 },
          { t: 'Pachinko', a: 'M', p: 7, v: 1 },
          { t: 'Stoner', a: 'W', p: 6, v: 2 },
          { t: 'Beloved', a: 'M', p: 11, v: 3 },
          { t: 'Klara', a: 'I', p: 0, v: 1 },
        ].map((b, i) => (
          <View key={i} style={{ transform: [{ rotate: `${(i - 2) * 4}deg` }, { translateY: Math.abs(i - 2) * 6 }] }}>
            <BookCover title={b.t} author={b.a} width={56} palette={b.p} variant={b.v} />
          </View>
        ))}
      </View>

      {/* stat row */}
      <View
        style={{
          marginHorizontal: 28,
          marginTop: 40,
          flexDirection: 'row',
          justifyContent: 'space-around',
          paddingVertical: 14,
          borderTopWidth: 1,
          borderBottomWidth: 1,
          borderColor: 'rgba(255,255,255,0.1)',
        }}
      >
        {[
          { v: '4,238', l: 'PAGES', c: '#fff' },
          { v: '63h', l: 'READ', c: PM.accentLight },
          { v: '47', l: 'STREAK', c: PM.tealLight },
        ].map((s, i) => (
          <View key={i} style={{ alignItems: 'center' }}>
            <Text style={{ fontFamily: FONT.serif, fontSize: 28, color: s.c }}>{s.v}</Text>
            <Text style={{ fontFamily: FONT.sansSemi, fontSize: 10.5, color: 'rgba(255,255,255,0.55)', letterSpacing: 1.2, marginTop: 4 }}>
              {s.l}
            </Text>
          </View>
        ))}
      </View>

      {/* mood */}
      <View style={{ alignItems: 'center', marginTop: 36, paddingHorizontal: 28 }}>
        <Text style={{ fontFamily: FONT.sansSemi, fontSize: 11, color: 'rgba(255,255,255,0.5)', letterSpacing: 1.4, marginBottom: 8 }}>
          YOUR YEAR TASTED LIKE
        </Text>
        <Text style={{ fontFamily: FONT.serifItalic, fontSize: 22, lineHeight: 29, color: '#fff', textAlign: 'center' }}>
          slow Russian winters &{'\n'}long Korean summers.
        </Text>
      </View>

      <View style={{ marginTop: 'auto', paddingHorizontal: 28, paddingBottom: insets.bottom + 28 }}>
        <Pressable onPress={() => router.push('/share')}>
          <PMButton label="Share my Wrapped" variant="primary" size="lg" icon="share" style={{ width: '100%' }} />
        </Pressable>
        <Pressable onPress={() => router.back()} style={{ alignItems: 'center', marginTop: 14 }}>
          <Text style={{ fontFamily: FONT.sansSemi, fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>Close</Text>
        </Pressable>
      </View>
    </View>
  );
}
