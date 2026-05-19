import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PM, FONT } from '@/theme/tokens';
import { PMButton, PMChip } from '@/components/ui';

export default function Goal() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={{ flex: 1, backgroundColor: PM.paper }}>
      <StatusBar style="dark" />

      <View style={{ paddingTop: insets.top + 8, paddingHorizontal: 24 }}>
        <Text style={{ fontFamily: FONT.sansSemi, fontSize: 13, color: PM.muted, letterSpacing: 1.2, marginBottom: 8 }}>
          STEP 3 OF 3
        </Text>
        <View style={{ height: 4, backgroundColor: PM.warm, borderRadius: 999, overflow: 'hidden' }}>
          <View style={{ width: '100%', height: '100%', backgroundColor: PM.accent, borderRadius: 999 }} />
        </View>
      </View>

      <View style={{ paddingHorizontal: 28, marginTop: 36 }}>
        <Text style={{ fontFamily: FONT.serif, fontSize: 38, lineHeight: 40, color: PM.ink }}>
          How many books{'\n'}in <Text style={{ fontFamily: FONT.serifItalic, color: PM.accent }}>2026</Text>?
        </Text>
        <Text style={{ fontFamily: FONT.sans, fontSize: 15, color: PM.muted, marginTop: 12, lineHeight: 23 }}>
          A gentle goal. No shame in adjusting it later.
        </Text>
      </View>

      <View style={{ flex: 1, justifyContent: 'center' }}>
        <View style={{ alignItems: 'center' }}>
          <Text style={{ fontFamily: FONT.serif, fontSize: 168, lineHeight: 168, color: PM.ink, letterSpacing: -4 }}>
            24
          </Text>
          <Text style={{ fontFamily: FONT.sans, fontSize: 14, color: PM.muted, marginTop: -8 }}>
            books · about 2 per month
          </Text>
        </View>

        {/* slider */}
        <View style={{ paddingHorizontal: 32, marginTop: 40 }}>
          <View style={{ height: 6, backgroundColor: PM.warm, borderRadius: 999 }}>
            <View style={{ position: 'absolute', left: 0, top: 0, height: 6, width: '32%', backgroundColor: PM.accent, borderRadius: 999 }} />
            <View
              style={{
                position: 'absolute',
                left: '32%',
                top: 3,
                marginLeft: -13,
                marginTop: -13,
                width: 26,
                height: 26,
                borderRadius: 999,
                backgroundColor: '#fff',
                borderWidth: 2,
                borderColor: PM.accent,
                shadowColor: '#1a1612',
                shadowOpacity: 0.1,
                shadowRadius: 8,
                shadowOffset: { width: 0, height: 4 },
                elevation: 4,
              }}
            />
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 }}>
            {['5', '25', '50', '75', '100+'].map((n) => (
              <Text key={n} style={{ fontFamily: FONT.sans, fontSize: 11, color: PM.muted }}>
                {n}
              </Text>
            ))}
          </View>
        </View>

        {/* presets */}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center', paddingHorizontal: 28, marginTop: 28 }}>
          <PMChip label="Casual · 12" />
          <PMChip label="Steady · 24" active color={PM.accent} />
          <PMChip label="Avid · 50" />
          <PMChip label="Bibliophile · 100" />
        </View>
      </View>

      <View style={{ paddingHorizontal: 28, paddingBottom: insets.bottom + 36 }}>
        <Pressable onPress={() => router.replace('/(tabs)')}>
          <PMButton label="Start reading" variant="primary" size="lg" icon="check" style={{ width: '100%' }} />
        </Pressable>
      </View>
    </View>
  );
}
