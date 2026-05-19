import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PM, FONT, SHADOW, ThemeName } from '@/theme/tokens';
import { g } from '@/theme/styles';
import { useTheme } from '@/theme/ThemeContext';
import { Icon } from '@/components/Icon';

const Row = ({
  icon,
  color,
  label,
  val,
  last,
  onPress,
}: {
  icon: string;
  color: string;
  label: string;
  val?: string;
  last?: boolean;
  onPress?: () => void;
}) => {
  const { c } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={[
        g.row,
        {
          minHeight: 52,
          paddingHorizontal: 14,
          borderBottomWidth: last ? 0 : 1,
          borderBottomColor: c.borderSoft,
        },
      ]}
    >
      <View style={[g.center, { width: 32, height: 32, borderRadius: 9, backgroundColor: color, marginRight: 12 }]}>
        <Icon name={icon} size={17} color="#fff" stroke={1.8} />
      </View>
      <Text style={{ flex: 1, fontFamily: FONT.sansMed, fontSize: 15, color: c.text }}>{label}</Text>
      {val ? <Text style={{ fontFamily: FONT.sans, fontSize: 13, color: c.muted, marginRight: 6 }}>{val}</Text> : null}
      <Icon name="chevR" size={13} color={c.mutedSoft} />
    </Pressable>
  );
};

const Group = ({ title, children }: { title: string; children: React.ReactNode }) => {
  const { c } = useTheme();
  return (
    <View style={{ marginTop: 20 }}>
      <Text style={[g.label, { color: c.muted, paddingHorizontal: 6, paddingBottom: 8 }]}>{title}</Text>
      <View style={[{ backgroundColor: c.card, borderRadius: 16, overflow: 'hidden', borderWidth: c.isDark ? 1 : 0, borderColor: c.border }, SHADOW.sm]}>
        {children}
      </View>
    </View>
  );
};

const SWATCHES: { l: string; mode: ThemeName; bg: string; ink: string }[] = [
  { l: 'Paper', mode: 'paper', bg: '#faf7f2', ink: '#1a1612' },
  { l: 'Cream', mode: 'cream', bg: '#f0ebe3', ink: '#1a1612' },
  { l: 'Night', mode: 'night', bg: '#16110c', ink: '#f6f1e8' },
  { l: 'Auto', mode: 'auto', bg: '#faf7f2', ink: '#1a1612' },
];

const ThemeRow = () => {
  const { c, mode, setMode } = useTheme();
  return (
    <View style={{ padding: 14, borderBottomWidth: 1, borderBottomColor: c.borderSoft }}>
      <View style={[g.row, { marginBottom: 10 }]}>
        <View style={[g.center, { width: 32, height: 32, borderRadius: 9, backgroundColor: PM.ink, marginRight: 12 }]}>
          <Icon name="moon" size={17} color="#fff" stroke={1.8} />
        </View>
        <Text style={{ flex: 1, fontFamily: FONT.sansMed, fontSize: 15, color: c.text }}>Theme</Text>
        <Text style={{ fontFamily: FONT.sans, fontSize: 13, color: c.muted, textTransform: 'capitalize' }}>{mode}</Text>
      </View>
      <View style={{ flexDirection: 'row', gap: 8, marginLeft: 44 }}>
        {SWATCHES.map((th) => {
          const active = mode === th.mode;
          return (
            <Pressable
              key={th.mode}
              onPress={() => setMode(th.mode)}
              style={{
                flex: 1,
                paddingVertical: 12,
                paddingHorizontal: 8,
                backgroundColor: th.bg,
                borderRadius: 12,
                borderWidth: active ? 2 : 1,
                borderColor: active ? PM.accent : c.border,
                alignItems: 'center',
              }}
            >
              {th.mode === 'auto' ? (
                <View style={{ position: 'absolute', top: 0, bottom: 0, right: 0, width: '50%', backgroundColor: '#16110c', borderTopRightRadius: 11, borderBottomRightRadius: 11 }} />
              ) : null}
              <Text style={{ fontFamily: FONT.sansSemi, fontSize: 11.5, color: th.ink }}>{th.l}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

export default function You() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { c } = useTheme();

  return (
    <View style={[g.flex1, { backgroundColor: c.bg }]}>
      <StatusBar style={c.isDark ? 'light' : 'dark'} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: insets.top + 8, paddingBottom: 130 }}>
        <View style={{ paddingHorizontal: 24 }}>
          <Text style={{ fontFamily: FONT.serif, fontSize: 38, color: c.text }}>You</Text>
          <View style={[g.row, { marginTop: 16, padding: 14, backgroundColor: c.feature, borderRadius: 18, gap: 14 }]}>
            <View style={[g.center, { width: 48, height: 48, borderRadius: 999, backgroundColor: PM.accent }]}>
              <Text style={{ fontFamily: FONT.serifItalic, fontSize: 22, color: '#fff' }}>R</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontFamily: FONT.serif, fontSize: 20, color: c.onFeature }}>Rafi Rahman</Text>
              <Text style={{ fontFamily: FONT.sans, fontSize: 12, color: c.isDark ? c.mutedSoft : 'rgba(255,255,255,0.55)', marginTop: 2 }}>
                Member since 2026 · 47 day streak
              </Text>
            </View>
            <Icon name="chevR" size={14} color={c.isDark ? c.muted : 'rgba(255,255,255,0.4)'} />
          </View>
        </View>

        <View style={{ paddingHorizontal: 18 }}>
          <Group title="APPEARANCE">
            <ThemeRow />
            <Row icon="sparkle" color={PM.purple} label="Accent color" val="Burnt orange" />
            <Row icon="grid" color={PM.teal} label="Bookshelf style" val="Wood · Walnut" last />
          </Group>

          <Group title="READING">
            <Row icon="bell" color={PM.accent} label="Reminders" val="9:00 pm" />
            <Row icon="target" color={PM.teal} label="Daily goal" val="50 pages" />
            <Row icon="trophy" color={PM.gold} label="Yearly challenge" val="25 books" last />
          </Group>

          <Group title="LIBRARY DATA">
            <Row icon="cloud" color={PM.blue} label="Sync" val="iCloud · just now" />
            <Row icon="download" color={PM.green} label="Import" val="Goodreads, CSV" />
            <Row icon="share" color={PM.muted} label="Export library" last />
          </Group>

          <Group title="SHARE">
            <Row icon="image" color={PM.accent} label="Create a share card" onPress={() => router.push('/share')} last />
          </Group>
        </View>
      </ScrollView>
    </View>
  );
}
