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

const Corner = ({ pos }: { pos: 'tl' | 'tr' | 'bl' | 'br' }) => {
  const c = '#e87c4f';
  const base: any = { position: 'absolute', width: 28, height: 28 };
  const map: any = {
    tl: { top: 24, left: 24, borderTopWidth: 2, borderLeftWidth: 2, borderTopLeftRadius: 8 },
    tr: { top: 24, right: 24, borderTopWidth: 2, borderRightWidth: 2, borderTopRightRadius: 8 },
    bl: { bottom: 24, left: 24, borderBottomWidth: 2, borderLeftWidth: 2, borderBottomLeftRadius: 8 },
    br: { bottom: 24, right: 24, borderBottomWidth: 2, borderRightWidth: 2, borderBottomRightRadius: 8 },
  };
  return <View style={[base, map[pos], { borderColor: c }]} />;
};

export default function ScanIntro() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={{ flex: 1, backgroundColor: PM.paper }}>
      <StatusBar style="dark" />

      <View style={{ paddingTop: insets.top + 8, paddingHorizontal: 24 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ fontFamily: FONT.sansSemi, fontSize: 13, color: PM.muted, letterSpacing: 1.2 }}>
            STEP 2 OF 3
          </Text>
          <Pressable onPress={() => router.push('/onboarding/goal')}>
            <Text style={{ fontFamily: FONT.sans, fontSize: 14, color: PM.muted }}>Skip</Text>
          </Pressable>
        </View>
        <View style={{ height: 4, backgroundColor: PM.warm, borderRadius: 999, marginTop: 14, overflow: 'hidden' }}>
          <View style={{ width: '66%', height: '100%', backgroundColor: PM.accent, borderRadius: 999 }} />
        </View>
      </View>

      <View style={{ paddingHorizontal: 28, marginTop: 36 }}>
        <Text style={{ fontFamily: FONT.serif, fontSize: 38, lineHeight: 40, color: PM.ink }}>
          Point your camera{'\n'}at any{' '}
          <Text style={{ fontFamily: FONT.serifItalic, color: PM.accent }}>cover</Text>.
        </Text>
        <Text style={{ fontFamily: FONT.sans, fontSize: 15, color: PM.muted, marginTop: 12, lineHeight: 23 }}>
          We'll pull the title, author, page count and cover art — usually in under a second.
        </Text>
      </View>

      {/* simulated camera frame */}
      <View style={{ flex: 1, justifyContent: 'center', paddingHorizontal: 40 }}>
        <View style={{ height: 380, borderRadius: 24, overflow: 'hidden', backgroundColor: '#1a1612' }}>
          <LinearGradient colors={['#3a322a', '#1a1612']} style={StyleSheet.absoluteFill} />
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingBottom: 30 }}>
            <BookCover title="The Idiot" author="Dostoyevsky" width={150} palette={5} variant={1} />
          </View>
          <Corner pos="tl" />
          <Corner pos="tr" />
          <Corner pos="bl" />
          <Corner pos="br" />
          <View
            style={{
              position: 'absolute',
              bottom: 24,
              left: 24,
              right: 24,
              padding: 14,
              borderRadius: 14,
              backgroundColor: 'rgba(0,0,0,0.55)',
              flexDirection: 'row',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <View style={{ width: 8, height: 8, borderRadius: 999, backgroundColor: PM.tealLight }} />
            <View style={{ flex: 1 }}>
              <Text style={{ fontFamily: FONT.serifItalic, fontSize: 16, color: '#fff' }}>The Idiot</Text>
              <Text style={{ fontFamily: FONT.sans, fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>
                Detected · Fyodor Dostoyevsky
              </Text>
            </View>
            <Icon name="check" size={18} color={PM.tealLight} stroke={2.5} />
          </View>
        </View>
      </View>

      <View style={{ flexDirection: 'row', gap: 12, paddingHorizontal: 28, paddingBottom: insets.bottom + 36 }}>
        <Pressable style={{ flex: 1 }} onPress={() => router.back()}>
          <PMButton label="Back" variant="secondary" style={{ width: '100%' }} />
        </Pressable>
        <Pressable style={{ flex: 2 }} onPress={() => router.push('/onboarding/goal')}>
          <PMButton label="Try the camera" variant="primary" icon="arrow" style={{ width: '100%' }} />
        </Pressable>
      </View>
    </View>
  );
}
