import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PM, FONT } from '@/theme/tokens';
import { Icon } from '@/components/Icon';
import { BookCover } from '@/components/BookCover';
import { PMButton } from '@/components/ui';

const ink = '#1a1612';

export default function Share() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={{ flex: 1, backgroundColor: '#0a0806' }}>
      <StatusBar style="light" />

      <View style={{ paddingTop: insets.top + 8, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Pressable
          onPress={() => router.back()}
          style={{ width: 38, height: 38, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center' }}
        >
          <Icon name="x" size={18} color="#fff" stroke={2} />
        </Pressable>
        <Text style={{ fontFamily: FONT.sansSemi, fontSize: 13, color: '#fff' }}>Share</Text>
        <View style={{ width: 38, height: 38, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="download" size={18} color="#fff" stroke={1.8} />
        </View>
      </View>

      {/* story card */}
      <View style={{ flex: 1, paddingHorizontal: 24, paddingTop: 24 }}>
        <LinearGradient
          colors={['#f4d6c0', '#e87c4f', '#c2582a']}
          locations={[0, 0.6, 1]}
          style={{ flex: 1, borderRadius: 28, padding: 28 }}
        >
          <View style={{ flexDirection: 'row', alignSelf: 'flex-start', alignItems: 'center', gap: 6, paddingVertical: 4, paddingHorizontal: 10, borderRadius: 999, backgroundColor: 'rgba(26,22,18,0.12)' }}>
            <Icon name="bookmark" size={10} color={ink} stroke={2.2} />
            <Text style={{ fontFamily: FONT.sansBold, fontSize: 10.5, color: ink, letterSpacing: 1.4 }}>READING NOW</Text>
          </View>

          <View style={{ marginTop: 18, flexDirection: 'row', gap: 16, alignItems: 'flex-end' }}>
            <BookCover title="The Idiot" author="Dostoyevsky" width={88} palette={5} variant={1} />
            <View style={{ flex: 1 }}>
              <Text style={{ fontFamily: FONT.serif, fontSize: 26, color: ink }}>The Idiot</Text>
              <Text style={{ fontFamily: FONT.sans, fontSize: 12, color: 'rgba(26,22,18,0.6)', marginTop: 2 }}>
                Dostoyevsky
              </Text>
              <View style={{ flexDirection: 'row', gap: 2, marginTop: 8 }}>
                {[1, 1, 1, 1, 0].map((v, i) => (
                  <Icon key={i} name="star" size={12} color={v ? ink : 'rgba(26,22,18,0.25)'} stroke={1.5} />
                ))}
              </View>
            </View>
          </View>

          <View style={{ marginTop: 24, padding: 14, backgroundColor: 'rgba(26,22,18,0.08)', borderRadius: 14 }}>
            <Text style={{ fontFamily: FONT.serifItalic, fontSize: 16, lineHeight: 21, color: ink }}>
              "Beauty will save the world."
            </Text>
            <Text style={{ fontFamily: FONT.sans, fontSize: 10.5, color: 'rgba(26,22,18,0.5)', marginTop: 6 }}>
              p. 218 · highlighted by me
            </Text>
          </View>

          <View style={{ flex: 1 }} />

          <View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
              <Text style={{ fontFamily: FONT.sansSemi, fontSize: 11, color: 'rgba(26,22,18,0.6)' }}>56% · p. 324 of 580</Text>
              <Text style={{ fontFamily: FONT.sansSemi, fontSize: 11, color: 'rgba(26,22,18,0.6)' }}>22 days reading</Text>
            </View>
            <View style={{ height: 5, backgroundColor: 'rgba(26,22,18,0.15)', borderRadius: 999, overflow: 'hidden' }}>
              <View style={{ width: '56%', height: '100%', backgroundColor: ink, borderRadius: 999 }} />
            </View>
          </View>

          <View style={{ marginTop: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Text style={{ fontFamily: FONT.sansBold, fontSize: 10, color: 'rgba(26,22,18,0.5)', letterSpacing: 1.5 }}>
              VIA PAGEMARK
            </Text>
            <Text style={{ fontFamily: FONT.sansBold, fontSize: 10, color: 'rgba(26,22,18,0.5)', letterSpacing: 1.5 }}>
              @RAFI · 2026
            </Text>
          </View>
        </LinearGradient>
      </View>

      {/* template chooser */}
      <View style={{ paddingHorizontal: 20, marginTop: 18 }}>
        <Text style={{ fontFamily: FONT.sansSemi, fontSize: 10.5, color: 'rgba(255,255,255,0.45)', letterSpacing: 1.4, marginBottom: 8 }}>
          TEMPLATE
        </Text>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {[
            { l: 'Sunset', c: ['#f4d6c0', '#c2582a'], a: true },
            { l: 'Night', c: ['#2a2520', '#0d0a07'] },
            { l: 'Paper', c: ['#f0ebe3', '#d4cdc3'] },
            { l: 'Forest', c: ['#5a8a6a', '#1a3a2a'] },
          ].map((t, i) => (
            <LinearGradient
              key={i}
              colors={t.c as [string, string]}
              style={{
                flex: 1,
                height: 56,
                borderRadius: 12,
                borderWidth: t.a ? 2 : 1,
                borderColor: t.a ? PM.accent : 'rgba(255,255,255,0.1)',
                justifyContent: 'flex-end',
                padding: 8,
              }}
            >
              <Text style={{ fontFamily: FONT.sansSemi, fontSize: 10.5, color: '#fff' }}>{t.l}</Text>
            </LinearGradient>
          ))}
        </View>
      </View>

      {/* CTA */}
      <View style={{ flexDirection: 'row', gap: 10, paddingHorizontal: 24, paddingTop: 18, paddingBottom: insets.bottom + 20 }}>
        <Pressable style={{ flex: 1 }}>
          <PMButton
            label="Save"
            variant="secondary"
            dark
            icon="image"
            style={{ width: '100%', backgroundColor: 'rgba(255,255,255,0.1)', borderColor: 'rgba(255,255,255,0.15)' }}
          />
        </Pressable>
        <Pressable style={{ flex: 2 }}>
          <PMButton label="Share to Stories" variant="primary" icon="share" style={{ width: '100%' }} />
        </Pressable>
      </View>
    </View>
  );
}
