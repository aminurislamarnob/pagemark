// Shared static styles — layout / spacing / typography only.
// Colors stay inline because they come from the theme at runtime.
import { StyleSheet } from 'react-native';
import { FONT } from './tokens';

export const g = StyleSheet.create({
  flex1: { flex: 1 },

  // ── flex layout primitives
  row: { flexDirection: 'row', alignItems: 'center' },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  rowEndBetween: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
  rowBaselineBetween: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  center: { alignItems: 'center', justifyContent: 'center' },

  // ── 38px round icon button box (background/border color applied inline)
  iconBtn: { width: 38, height: 38, borderRadius: 999, alignItems: 'center', justifyContent: 'center' },

  // ── uppercase meta label typography (text color applied inline)
  label: { fontFamily: FONT.sansSemi, fontSize: 11, letterSpacing: 1.4 },
  labelSm: { fontFamily: FONT.sansSemi, fontSize: 10.5, letterSpacing: 1.2 },
});
