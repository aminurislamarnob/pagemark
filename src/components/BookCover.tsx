import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { BOOK_PALETTES, FONT } from '@/theme/tokens';

export const BookCover = ({
  title,
  author,
  width = 90,
  palette = 0,
  variant = 0,
  style,
}: {
  title: string;
  author: string;
  width?: number;
  palette?: number;
  variant?: number;
  style?: ViewStyle;
}) => {
  const p = BOOK_PALETTES[palette % BOOK_PALETTES.length];
  const h = width * 1.5;
  const titleSize = Math.max(10, width * 0.13);
  const authorSize = Math.max(7, width * 0.08);
  const v = variant % 4;

  return (
    <View
      style={[
        {
          width,
          height: h,
          backgroundColor: p.bg,
          borderRadius: 3,
          overflow: 'hidden',
          shadowColor: '#000',
          shadowOpacity: 0.18,
          shadowRadius: 6,
          shadowOffset: { width: 0, height: 2 },
          elevation: 3,
        },
        style,
      ]}
    >
      {v === 0 && (
        <View style={{ flex: 1, padding: width * 0.12, justifyContent: 'space-between' }}>
          <Text
            style={{ fontFamily: FONT.serifItalic, fontSize: titleSize, lineHeight: titleSize * 1.05, color: p.fg }}
          >
            {title}
          </Text>
          <View>
            <View style={{ width: '40%', height: 1.5, backgroundColor: p.ac, marginBottom: 6 }} />
            <Text
              style={{
                fontSize: authorSize,
                letterSpacing: 1,
                textTransform: 'uppercase',
                color: p.fg,
                opacity: 0.7,
              }}
            >
              {author}
            </Text>
          </View>
        </View>
      )}

      {v === 1 && (
        <View
          style={{
            flex: 1,
            padding: width * 0.14,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <View style={[styles.hLine, { top: '30%', backgroundColor: p.ac }]} />
          <View style={[styles.hLine, { bottom: '30%', backgroundColor: p.ac }]} />
          <Text
            style={{
              fontFamily: FONT.serif,
              fontSize: titleSize * 1.1,
              lineHeight: titleSize * 1.15,
              color: p.fg,
              textAlign: 'center',
            }}
          >
            {title}
          </Text>
          <Text style={{ marginTop: 8, fontSize: authorSize * 0.9, letterSpacing: 0.8, color: p.fg, opacity: 0.7 }}>
            {author}
          </Text>
        </View>
      )}

      {v === 2 && (
        <View style={{ flex: 1, padding: width * 0.12, justifyContent: 'flex-end' }}>
          <View
            style={{ position: 'absolute', top: 0, right: 0, width: '45%', height: '45%', backgroundColor: p.ac }}
          />
          <Text style={{ fontFamily: FONT.serif, fontSize: titleSize, lineHeight: titleSize * 1.05, color: p.fg }}>
            {title}
          </Text>
          <Text style={{ marginTop: 6, fontSize: authorSize, color: p.fg, opacity: 0.7, letterSpacing: 0.5 }}>
            {author}
          </Text>
        </View>
      )}

      {v === 3 && (
        <View
          style={{ flex: 1, padding: width * 0.18, justifyContent: 'center', alignItems: 'center' }}
        >
          <View
            style={{ position: 'absolute', top: width * 0.08, left: width * 0.08, right: width * 0.08, bottom: width * 0.08, borderWidth: 1, borderColor: p.ac }}
          />
          <View style={{ width: 18, height: 1, backgroundColor: p.ac, marginBottom: 8 }} />
          <Text
            style={{
              fontFamily: FONT.serifItalic,
              fontSize: titleSize,
              lineHeight: titleSize * 1.05,
              color: p.fg,
              textAlign: 'center',
            }}
          >
            {title}
          </Text>
          <View style={{ width: 18, height: 1, backgroundColor: p.ac, marginTop: 8 }} />
          <Text
            style={{
              marginTop: 10,
              fontSize: authorSize * 0.85,
              letterSpacing: 1.5,
              textTransform: 'uppercase',
              color: p.fg,
              opacity: 0.7,
            }}
          >
            {author}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  hLine: { position: 'absolute', left: '15%', right: '15%', height: 1 },
});
