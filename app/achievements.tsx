import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PM, FONT, SHADOW } from '@/theme/tokens';
import { g } from '@/theme/styles';
import { useTheme } from '@/theme/ThemeContext';
import { Icon } from '@/components/Icon';

const Badge = ({
  label,
  sub,
  locked,
  color,
  icon,
}: {
  label: string;
  sub: string;
  locked?: boolean;
  color?: string;
  icon: string;
}) => {
  const { c } = useTheme();
  return (
    <View
      style={{
        width: '31%',
        flexGrow: 1,
        aspectRatio: 1,
        borderRadius: 22,
        backgroundColor: locked ? c.warm : (color || PM.accent) + '1a',
        borderWidth: 1,
        borderStyle: locked ? 'dashed' : 'solid',
        borderColor: locked ? c.border : (color || PM.accent) + '66',
        padding: 14,
        justifyContent: 'space-between',
        opacity: locked ? 0.55 : 1,
      }}
    >
      <View style={[g.center, { width: 44, height: 44, borderRadius: 14, backgroundColor: locked ? c.card : color }]}>
        <Icon name={icon} size={22} color={locked ? c.muted : '#fff'} stroke={2} />
      </View>
      <View>
        <Text style={{ fontFamily: FONT.serif, fontSize: 14, color: c.text }}>{label}</Text>
        <Text style={{ fontFamily: FONT.sans, fontSize: 10, color: c.muted, marginTop: 2 }}>{sub}</Text>
      </View>
    </View>
  );
};

export default function Achievements() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { c } = useTheme();

  return (
    <View style={[g.flex1, { backgroundColor: c.bg }]}>
      <StatusBar style={c.isDark ? 'light' : 'dark'} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: insets.top + 4, paddingBottom: insets.bottom + 40 }}>
        <View style={[g.rowBetween, { paddingHorizontal: 24 }]}>
          <Pressable
            onPress={() => router.back()}
            style={[g.iconBtn, { backgroundColor: c.card, borderWidth: c.isDark ? 1 : 0, borderColor: c.border }, SHADOW.sm]}
          >
            <Icon name="chevL" size={18} color={c.text} />
          </Pressable>
          <Text style={{ fontFamily: FONT.sansSemi, fontSize: 13, color: c.text }}>Achievements</Text>
          <View style={{ width: 38 }} />
        </View>

        <View style={{ alignItems: 'center', paddingHorizontal: 24, marginTop: 20 }}>
          <View style={[g.row, { gap: 6, paddingVertical: 4, paddingHorizontal: 12, borderRadius: 999, backgroundColor: c.warm }]}>
            <Icon name="trophy" size={12} color={PM.gold} stroke={2} />
            <Text style={{ fontFamily: FONT.sansBold, fontSize: 11, color: PM.gold, letterSpacing: 1.4 }}>
              BIBLIOPHILE · LVL 12
            </Text>
          </View>
          <Text style={{ fontFamily: FONT.serif, fontSize: 40, color: c.text, marginTop: 12 }}>
            23 <Text style={{ fontFamily: FONT.serifItalic, color: c.muted, fontSize: 22 }}>of 48 earned</Text>
          </Text>

          <View style={[{ marginTop: 16, padding: 12, backgroundColor: c.card, borderRadius: 14, width: '100%', borderWidth: c.isDark ? 1 : 0, borderColor: c.border }, SHADOW.sm]}>
            <View style={[g.rowBetween, { marginBottom: 6 }]}>
              <Text style={{ fontFamily: FONT.sansSemi, fontSize: 11, color: c.muted }}>2,140 XP</Text>
              <Text style={{ fontFamily: FONT.sansSemi, fontSize: 11, color: c.muted }}>1,260 to Lvl 13</Text>
            </View>
            <View style={{ height: 8, backgroundColor: c.warm, borderRadius: 999, overflow: 'hidden' }}>
              <LinearGradient
                colors={['#c2582a', '#e87c4f']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={{ width: '62%', height: '100%', borderRadius: 999 }}
              />
            </View>
          </View>
        </View>

        <View style={{ paddingHorizontal: 20, marginTop: 24, flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
          <Badge label="First Book" sub="completed 1" color={PM.accent} icon="book" />
          <Badge label="Night Owl" sub="3 sessions past 11 pm" color={PM.purple} icon="moon" />
          <Badge label="Speed Reader" sub="100 p/day" color={PM.teal} icon="flame" />
          <Badge label="Genre Hopper" sub="5 genres" color={PM.gold} icon="sparkle" />
          <Badge label="50-day Streak" sub="next: 100 days" color={PM.accent} icon="flame" />
          <Badge label="Quote Keeper" sub="50 saved" color={PM.rose} icon="quote" />
          <Badge label="Marathon" sub="locked · finish 700+ p" locked icon="trophy" />
          <Badge label="Polyglot" sub="locked · 3 languages" locked icon="sparkle" />
          <Badge label="Dawn Reader" sub="locked · pre-7am" locked icon="sun" />
        </View>
      </ScrollView>
    </View>
  );
}
