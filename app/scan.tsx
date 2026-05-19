import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PM, FONT } from '@/theme/tokens';
import { Icon } from '@/components/Icon';
import { BookCover } from '@/components/BookCover';

const GlassPill = ({ children }: { children: React.ReactNode }) => (
  <BlurView intensity={30} tint="dark" style={{ borderRadius: 999, overflow: 'hidden' }}>
    {children}
  </BlurView>
);

const Corner = ({ pos }: { pos: 'tl' | 'tr' | 'bl' | 'br' }) => {
  const map: any = {
    tl: { top: 0, left: 0, borderTopWidth: 2.5, borderLeftWidth: 2.5, borderTopLeftRadius: 12 },
    tr: { top: 0, right: 0, borderTopWidth: 2.5, borderRightWidth: 2.5, borderTopRightRadius: 12 },
    bl: { bottom: 0, left: 0, borderBottomWidth: 2.5, borderLeftWidth: 2.5, borderBottomLeftRadius: 12 },
    br: { bottom: 0, right: 0, borderBottomWidth: 2.5, borderRightWidth: 2.5, borderBottomRightRadius: 12 },
  };
  return <View style={[{ position: 'absolute', width: 34, height: 34, borderColor: PM.accentLight }, map[pos]]} />;
};

export default function Scan() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={{ flex: 1, backgroundColor: '#0d0a07' }}>
      <StatusBar style="light" />
      <LinearGradient
        colors={['#3a2a1a', '#1a120c', '#0d0a07']}
        locations={[0, 0.5, 1]}
        style={StyleSheet.absoluteFill}
      />

      {/* top controls */}
      <View style={{ paddingTop: insets.top + 8, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <GlassPill>
          <Pressable onPress={() => router.back()} style={{ width: 40, height: 40, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="x" size={18} color="#fff" stroke={2} />
          </Pressable>
        </GlassPill>
        <GlassPill>
          <View style={{ width: 40, height: 40, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="flash" size={18} color="#fff" stroke={2} />
          </View>
        </GlassPill>
      </View>

      {/* mode switcher */}
      <View style={{ alignItems: 'center', marginTop: 24 }}>
        <BlurView intensity={25} tint="dark" style={{ flexDirection: 'row', gap: 4, padding: 4, borderRadius: 999, overflow: 'hidden' }}>
          {[
            { l: 'Cover', a: true },
            { l: 'Barcode' },
            { l: 'Shelf' },
            { l: 'Quote' },
          ].map((m, i) => (
            <View
              key={i}
              style={{
                paddingVertical: 8,
                paddingHorizontal: 14,
                borderRadius: 999,
                backgroundColor: m.a ? '#fff' : 'transparent',
              }}
            >
              <Text style={{ fontFamily: FONT.sansSemi, fontSize: 12.5, color: m.a ? PM.ink : 'rgba(255,255,255,0.6)' }}>
                {m.l}
              </Text>
            </View>
          ))}
        </BlurView>
      </View>

      {/* book in frame */}
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ width: 230, height: 340, alignItems: 'center', justifyContent: 'center' }}>
          <View style={{ transform: [{ rotate: '-3deg' }] }}>
            <BookCover title="The Idiot" author="Dostoyevsky" width={200} palette={5} variant={1} />
          </View>
          <Corner pos="tl" />
          <Corner pos="tr" />
          <Corner pos="bl" />
          <Corner pos="br" />
          <View
            style={{
              position: 'absolute',
              top: '50%',
              left: 8,
              right: 8,
              height: 2,
              backgroundColor: PM.accentLight,
            }}
          />
        </View>
      </View>

      {/* OCR readout */}
      <BlurView
        intensity={30}
        tint="dark"
        style={{
          marginHorizontal: 24,
          padding: 16,
          borderRadius: 18,
          overflow: 'hidden',
          borderWidth: 1,
          borderColor: 'rgba(255,255,255,0.15)',
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 }}>
          <View style={{ width: 8, height: 8, borderRadius: 999, backgroundColor: PM.tealLight }} />
          <Text style={{ fontFamily: FONT.sansSemi, fontSize: 11, color: PM.tealLight, letterSpacing: 1.4 }}>
            BOOK DETECTED · 98%
          </Text>
        </View>
        <Text style={{ fontFamily: FONT.serifItalic, fontSize: 22, color: '#fff' }}>The Idiot</Text>
        <Text style={{ fontFamily: FONT.sans, fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>
          Fyodor Dostoyevsky · 580 pages
        </Text>
      </BlurView>

      {/* shutter */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-around',
          paddingHorizontal: 36,
          paddingTop: 28,
          paddingBottom: insets.bottom + 24,
        }}
      >
        <View style={{ width: 48, height: 48, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="image" size={20} color="#fff" stroke={1.8} />
        </View>
        <Pressable
          onPress={() => router.push('/scan-confirm')}
          style={{
            width: 76,
            height: 76,
            borderRadius: 999,
            backgroundColor: '#fff',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <View style={{ width: 62, height: 62, borderRadius: 999, backgroundColor: PM.accent }} />
        </Pressable>
        <View style={{ width: 48, height: 48, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="pen" size={20} color="#fff" stroke={1.8} />
        </View>
      </View>
    </View>
  );
}
