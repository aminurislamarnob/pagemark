import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PM, FONT } from '@/theme/tokens';
import { g } from '@/theme/styles';
import { useTheme } from '@/theme/ThemeContext';
import { Icon } from './Icon';

const ITEMS = [
  { name: 'index', label: 'Library', icon: 'book' },
  { name: 'stats', label: 'Stats', icon: 'chart' },
  { name: 'you', label: 'You', icon: 'user' },
];

export function TabBar({ state, navigation }: BottomTabBarProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { c } = useTheme();
  const activeRoute = state.routes[state.index]?.name;

  const Item = ({ name, label, icon }: { name: string; label: string; icon: string }) => {
    const isActive = activeRoute === name;
    const color = isActive ? c.text : c.mutedSoft;
    return (
      <Pressable
        onPress={() => navigation.navigate(name)}
        style={{ alignItems: 'center', gap: 4, paddingHorizontal: 12, paddingVertical: 8 }}
      >
        <Icon name={icon} size={22} color={color} stroke={isActive ? 1.9 : 1.5} />
        <Text style={{ fontFamily: FONT.sansSemi, fontSize: 10.5, color, letterSpacing: 0.2 }}>{label}</Text>
      </Pressable>
    );
  };

  return (
    <View
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        paddingBottom: insets.bottom || 12,
        paddingTop: 8,
        backgroundColor: c.bg,
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-around',
        paddingHorizontal: 24,
        borderTopWidth: 1,
        borderTopColor: c.borderSoft,
      }}
    >
      <Item {...ITEMS[0]} />
      <Pressable
        onPress={() => router.push('/scan')}
        style={[
          g.center,
          {
            width: 54,
            height: 54,
            borderRadius: 999,
            backgroundColor: PM.accent,
            marginBottom: 6,
            shadowColor: PM.accent,
            shadowOpacity: 0.4,
            shadowRadius: 16,
            shadowOffset: { width: 0, height: 6 },
            elevation: 8,
          },
        ]}
      >
        <Icon name="camera" size={26} color="#fff" stroke={1.8} />
      </Pressable>
      <Item {...ITEMS[1]} />
      <Item {...ITEMS[2]} />
    </View>
  );
}
