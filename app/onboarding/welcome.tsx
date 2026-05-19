import React from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PM, FONT } from '@/theme/tokens';
import { Icon } from '@/components/Icon';
import { BookCover } from '@/components/BookCover';
import { PMButton } from '@/components/ui';
import { Pressable } from 'react-native';

export default function Welcome() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={{ flex: 1 }}>
      <StatusBar style="dark" />
      <LinearGradient
        colors={['#faf7f2', '#f0ebe3', '#e8dfd3']}
        locations={[0, 0.5, 1]}
        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
      />

      {/* floating covers */}
      <View style={{ height: 430, marginTop: insets.top + 60 }}>
        <View style={{ position: 'absolute', top: 24, left: 38, transform: [{ rotate: '-12deg' }] }}>
          <BookCover title="Tomorrow" author="Zevin" width={110} palette={4} variant={0} />
        </View>
        <View style={{ position: 'absolute', top: 0, left: '50%', marginLeft: -70, transform: [{ rotate: '2deg' }], zIndex: 2 }}>
          <BookCover title="The Idiot" author="Dostoyevsky" width={140} palette={5} variant={1} />
        </View>
        <View style={{ position: 'absolute', top: 36, right: 28, transform: [{ rotate: '8deg' }] }}>
          <BookCover title="Pachinko" author="Min Jin Lee" width={115} palette={7} variant={2} />
        </View>
        <View style={{ position: 'absolute', top: 250, left: 96, transform: [{ rotate: '-6deg' }] }}>
          <BookCover title="Beloved" author="Morrison" width={90} palette={11} variant={3} />
        </View>
        <View style={{ position: 'absolute', top: 270, right: 84, transform: [{ rotate: '10deg' }] }}>
          <BookCover title="Stoner" author="Williams" width={90} palette={6} variant={0} />
        </View>
      </View>

      {/* hero */}
      <View style={{ flex: 1, justifyContent: 'flex-end', paddingHorizontal: 28, paddingBottom: insets.bottom + 36 }}>
        <View style={{ alignItems: 'center' }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 6,
              paddingVertical: 5,
              paddingHorizontal: 12,
              borderRadius: 999,
              backgroundColor: 'rgba(26,22,18,0.05)',
              marginBottom: 18,
            }}
          >
            <Icon name="bookmark" size={11} stroke={2} color={PM.accent} />
            <Text style={{ fontFamily: FONT.sansSemi, fontSize: 11, letterSpacing: 1.4, color: PM.accent }}>
              PAGEMARK
            </Text>
          </View>
          <Text style={{ fontFamily: FONT.serif, fontSize: 46, lineHeight: 48, textAlign: 'center', color: PM.ink, marginBottom: 12 }}>
            A bookmark{'\n'}that{' '}
            <Text style={{ fontFamily: FONT.serifItalic, color: PM.accent }}>remembers</Text>.
          </Text>
          <Text style={{ fontFamily: FONT.sans, fontSize: 15, color: PM.muted, lineHeight: 23, textAlign: 'center', marginBottom: 28, paddingHorizontal: 8 }}>
            Scan a book's cover. Log your sessions. Watch a quiet reading life take shape.
          </Text>
          <Pressable style={{ width: '100%' }} onPress={() => router.push('/onboarding/scan')}>
            <PMButton label="Scan my first book" variant="primary" size="lg" icon="camera" style={{ width: '100%' }} />
          </Pressable>
          <Text style={{ fontFamily: FONT.sans, fontSize: 13, color: PM.muted, marginTop: 14 }}>
            Already have a library?{' '}
            <Text style={{ fontFamily: FONT.sansSemi, color: PM.ink }}>Import from Goodreads</Text>
          </Text>
        </View>
      </View>
    </View>
  );
}
