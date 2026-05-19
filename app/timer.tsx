import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PM, FONT } from '@/theme/tokens';
import { Icon } from '@/components/Icon';
import { BookCover } from '@/components/BookCover';
import { PMRing } from '@/components/ui';

const dim = 'rgba(246,241,232,0.5)';

export default function Timer() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={{ flex: 1, backgroundColor: PM.darkBg }}>
      <StatusBar style="light" />

      <View style={{ paddingTop: insets.top + 8, paddingHorizontal: 24 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Pressable
            onPress={() => router.back()}
            style={{ width: 38, height: 38, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.08)', alignItems: 'center', justifyContent: 'center' }}
          >
            <Icon name="chevD" size={18} color={PM.darkInk} />
          </Pressable>
          <Text style={{ fontFamily: FONT.sansSemi, fontSize: 11, color: dim, letterSpacing: 1.6 }}>FOCUS SESSION</Text>
          <View style={{ width: 38, height: 38, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.08)', alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="moon" size={18} color={PM.darkInk} />
          </View>
        </View>
      </View>

      <View style={{ alignItems: 'center', marginTop: 24 }}>
        <BookCover title="The Idiot" author="Dostoyevsky" width={120} palette={5} variant={1} />
        <Text style={{ fontFamily: FONT.serif, fontSize: 22, color: PM.darkInk, marginTop: 18 }}>The Idiot</Text>
        <Text style={{ fontFamily: FONT.sans, fontSize: 12, color: dim, marginTop: 2 }}>
          Dostoyevsky · Started at page 324
        </Text>
      </View>

      <View style={{ alignItems: 'center', marginTop: 28 }}>
        <PMRing value={42} size={260} stroke={3} color={PM.accentLight} bg="rgba(255,255,255,0.06)">
          <Text style={{ fontFamily: FONT.serif, fontSize: 78, color: PM.darkInk, letterSpacing: -2 }}>
            28<Text style={{ fontSize: 38, color: 'rgba(246,241,232,0.55)' }}>:14</Text>
          </Text>
          <Text style={{ fontFamily: FONT.sansSemi, fontSize: 11, color: dim, letterSpacing: 1.6, marginTop: 8 }}>
            READING · 22 PAGES SO FAR
          </Text>
        </PMRing>
      </View>

      {/* pace */}
      <View
        style={{
          marginHorizontal: 24,
          marginTop: 24,
          padding: 16,
          backgroundColor: 'rgba(255,255,255,0.05)',
          borderWidth: 1,
          borderColor: 'rgba(255,255,255,0.08)',
          borderRadius: 16,
          flexDirection: 'row',
          alignItems: 'center',
        }}
      >
        <View>
          <Text style={{ fontFamily: FONT.sansSemi, fontSize: 10.5, color: dim, letterSpacing: 1.4 }}>PACE</Text>
          <Text style={{ fontFamily: FONT.serif, fontSize: 22, color: PM.darkInk, marginTop: 2 }}>
            0.78 <Text style={{ fontSize: 12, color: dim }}>p/min</Text>
          </Text>
        </View>
        <View style={{ flex: 1, marginLeft: 18, flexDirection: 'row', alignItems: 'flex-end', gap: 3, height: 32 }}>
          {[14, 18, 22, 12, 28, 32, 24, 30, 26, 22, 18, 28].map((h, i) => (
            <View key={i} style={{ flex: 1, height: h, backgroundColor: i > 7 ? PM.accentLight : 'rgba(255,255,255,0.15)', borderRadius: 2 }} />
          ))}
        </View>
        <View style={{ marginLeft: 18, alignItems: 'flex-end' }}>
          <Text style={{ fontFamily: FONT.sansSemi, fontSize: 10.5, color: dim, letterSpacing: 1.4 }}>GOAL</Text>
          <Text style={{ fontFamily: FONT.serif, fontSize: 22, color: PM.darkInk, marginTop: 2 }}>
            + 28 <Text style={{ fontSize: 12, color: dim }}>min</Text>
          </Text>
        </View>
      </View>

      {/* controls */}
      <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 18, paddingBottom: insets.bottom + 24 }}>
        <View style={{ width: 56, height: 56, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.08)', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="bookmark" size={22} color={PM.darkInk} stroke={1.8} />
        </View>
        <View
          style={{
            width: 84,
            height: 84,
            borderRadius: 999,
            backgroundColor: PM.accent,
            alignItems: 'center',
            justifyContent: 'center',
            shadowColor: PM.accentLight,
            shadowOpacity: 0.4,
            shadowRadius: 24,
            shadowOffset: { width: 0, height: 8 },
            elevation: 8,
          }}
        >
          <Icon name="pause" size={28} color="#fff" stroke={1.6} />
        </View>
        <Pressable
          onPress={() => router.back()}
          style={{ width: 56, height: 56, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.08)', alignItems: 'center', justifyContent: 'center' }}
        >
          <Icon name="check" size={22} color={PM.darkInk} stroke={2.2} />
        </Pressable>
      </View>
    </View>
  );
}
