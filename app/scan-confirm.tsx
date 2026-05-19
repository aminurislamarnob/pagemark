import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PM, FONT, SHADOW } from '@/theme/tokens';
import { Icon } from '@/components/Icon';
import { BookCover } from '@/components/BookCover';
import { PMButton, PMChip } from '@/components/ui';

export default function ScanConfirm() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={{ flex: 1, backgroundColor: '#0d0a07' }}>
      <StatusBar style="light" />
      <LinearGradient colors={['#2a1f18', '#0d0a07']} style={StyleSheet.absoluteFill} />
      <View style={{ position: 'absolute', top: 180, left: 0, right: 0, alignItems: 'center', opacity: 0.5 }}>
        <View style={{ transform: [{ rotate: '-3deg' }] }}>
          <BookCover title="The Idiot" author="Dostoyevsky" width={170} palette={5} variant={1} />
        </View>
      </View>

      {/* sheet */}
      <View
        style={{
          marginTop: 'auto',
          backgroundColor: PM.paper,
          borderTopLeftRadius: 36,
          borderTopRightRadius: 36,
          paddingBottom: insets.bottom + 28,
        }}
      >
        <View style={{ alignItems: 'center', paddingTop: 10, paddingBottom: 6 }}>
          <View style={{ width: 44, height: 5, borderRadius: 999, backgroundColor: PM.warm }} />
        </View>

        <View style={{ paddingHorizontal: 24, paddingTop: 8 }}>
          <View style={{ flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center', gap: 6, paddingVertical: 4, paddingHorizontal: 10, borderRadius: 999, backgroundColor: PM.tealBg }}>
            <Icon name="sparkle" size={11} color={PM.teal} stroke={2} />
            <Text style={{ fontFamily: FONT.sansSemi, fontSize: 10.5, color: PM.teal, letterSpacing: 1.2 }}>
              MATCH FOUND · 98%
            </Text>
          </View>

          <View style={{ flexDirection: 'row', gap: 18, marginTop: 16 }}>
            <BookCover title="The Idiot" author="Dostoyevsky" width={88} palette={5} variant={1} />
            <View style={{ flex: 1 }}>
              <Text style={{ fontFamily: FONT.serif, fontSize: 28, lineHeight: 29, color: PM.ink }}>The Idiot</Text>
              <Text style={{ fontFamily: FONT.sans, fontSize: 14, color: PM.muted, marginTop: 4 }}>Fyodor Dostoyevsky</Text>
              <View style={{ flexDirection: 'row', gap: 6, marginTop: 12, flexWrap: 'wrap' }}>
                <PMChip label="580 p" icon="book" />
                <PMChip label="1869" />
                <PMChip label="Classic" />
              </View>
            </View>
          </View>

          <View style={[{ marginTop: 22, padding: 14, backgroundColor: '#fff', borderRadius: 16 }, SHADOW.sm]}>
            <Text style={{ fontFamily: FONT.sansSemi, fontSize: 11, color: PM.muted, letterSpacing: 1.2, marginBottom: 10 }}>
              ADD TO
            </Text>
            <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
              <PMChip label="Reading" active color={PM.accent} icon="bookmark" />
              <PMChip label="Want to read" icon="bookmark" />
              <PMChip label="Finished" icon="check" />
              <PMChip label="New shelf" icon="plus" />
            </View>
          </View>

          <View style={[{ marginTop: 10, padding: 14, backgroundColor: '#fff', borderRadius: 16, flexDirection: 'row', alignItems: 'center' }, SHADOW.sm]}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontFamily: FONT.sansSemi, fontSize: 11, color: PM.muted, letterSpacing: 1.2 }}>STARTING PAGE</Text>
              <Text style={{ fontFamily: FONT.serif, fontSize: 22, color: PM.ink, marginTop: 2 }}>Page 1</Text>
            </View>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {['1', '100', 'Pick'].map((l, i) => (
                <View
                  key={i}
                  style={{
                    paddingVertical: 8,
                    paddingHorizontal: 12,
                    borderRadius: 999,
                    backgroundColor: i === 0 ? PM.ink : PM.cream,
                  }}
                >
                  <Text style={{ fontFamily: FONT.sansSemi, fontSize: 12.5, color: i === 0 ? '#fff' : PM.ink }}>{l}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={{ flexDirection: 'row', gap: 10, marginTop: 20 }}>
            <Pressable style={{ flex: 1 }} onPress={() => router.back()}>
              <PMButton label="Not it" variant="secondary" style={{ width: '100%' }} />
            </Pressable>
            <Pressable style={{ flex: 2 }} onPress={() => router.replace('/(tabs)')}>
              <PMButton label="Add to library" variant="primary" icon="check" style={{ width: '100%' }} />
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
}
