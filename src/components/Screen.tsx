import React from 'react';
import { View, ScrollView, ViewStyle, StyleProp } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PM } from '@/theme/tokens';

export const Screen = ({
  children,
  bg = PM.paper,
  dark = false,
  scroll = false,
  pad = false,
  contentStyle,
}: {
  children: React.ReactNode;
  bg?: string;
  dark?: boolean;
  scroll?: boolean;
  pad?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
}) => {
  const insets = useSafeAreaInsets();
  const topPad = insets.top || 20;

  const inner = (
    <View style={[{ flex: scroll ? 0 : 1, paddingTop: pad ? topPad : 0 }, contentStyle]}>{children}</View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: bg }}>
      <StatusBar style={dark ? 'light' : 'dark'} />
      {scroll ? (
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={[{ paddingTop: pad ? topPad : 0, paddingBottom: 40 }, contentStyle]}
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      ) : (
        inner
      )}
      <View style={{ height: insets.bottom }} />
    </View>
  );
};

/** Spacer matching the device safe-area top inset. */
export const TopInset = () => {
  const insets = useSafeAreaInsets();
  return <View style={{ height: insets.top || 20 }} />;
};
