import React from 'react';
import Svg, { Path } from 'react-native-svg';

const PATHS: Record<string, string> = {
  book: 'M4 4.5A1.5 1.5 0 0 1 5.5 3H18a2 2 0 0 1 2 2v14a1 1 0 0 1-1 1H6a2 2 0 0 1-2-2V4.5z M8 3v14',
  bookmark: 'M6 3h12v18l-6-4-6 4V3z',
  camera:
    'M4 8a2 2 0 0 1 2-2h2l1.5-2h5L16 6h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8z M12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  barcode: 'M3 5v14 M6 5v14 M9 5v14 M12 5v14 M15 5v14 M18 5v14 M21 5v14',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3 2',
  chart: 'M4 20V10 M10 20V4 M16 20v-7 M22 20H2',
  flame:
    'M12 21c-4 0-7-3-7-7 0-3 2-5 3-7 1-1 2-3 2-5 2 2 3 4 4 5 1 1 5 4 5 8 0 4-3 6-7 6z M12 17a3 3 0 0 1-3-3c0-1 .5-2 1.5-2.5 0 1 .5 1.5 1.5 2 1-1 2-1 2-2 1 2 1 5-2 5.5z',
  target:
    'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
  star: 'M12 3l2.6 5.6 6 .8-4.4 4.2 1.1 6.1L12 16.9l-5.3 2.8 1.1-6.1L3.4 9.4l6-.8L12 3z',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21c1-4 4-6 8-6s7 2 8 6',
  search: 'M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15z M21 21l-5.2-5.2',
  plus: 'M12 5v14 M5 12h14',
  chevR: 'M9 18l6-6-6-6',
  chevL: 'M15 18l-6-6 6-6',
  chevD: 'M6 9l6 6 6-6',
  chevU: 'M18 15l-6-6-6 6',
  x: 'M6 6l12 12 M18 6L6 18',
  check: 'M5 13l4 4 10-10',
  play: 'M7 5l12 7-12 7V5z',
  pause: 'M7 5h3v14H7z M14 5h3v14h-3z',
  quote:
    'M8 7h-3a3 3 0 0 0-3 3v3a3 3 0 0 0 3 3h1v3l4-3v-9h-2z M18 7h-3a3 3 0 0 0-3 3v3a3 3 0 0 0 3 3h1v3l4-3v-9h-2z',
  pen: 'M3 21l3-1 11-11-2-2L4 18l-1 3z M14 6l4 4',
  mic: 'M12 14a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3z M19 11a7 7 0 0 1-14 0 M12 18v3 M9 21h6',
  bell: 'M6 16V10a6 6 0 0 1 12 0v6l2 2H4l2-2z M10 21a2 2 0 0 0 4 0',
  settings:
    'M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M19.4 13a1.7 1.7 0 0 1 .3 1.8l-.8 1.4a1.7 1.7 0 0 1-1.7.8 1.7 1.7 0 0 0-1.8 1l-.3.9a1.7 1.7 0 0 1-1.6 1.1h-1.6a1.7 1.7 0 0 1-1.6-1.1l-.3-.9a1.7 1.7 0 0 0-1.8-1 1.7 1.7 0 0 1-1.7-.8L5.7 15a1.7 1.7 0 0 1 .3-1.8 1.7 1.7 0 0 0 0-2.4 1.7 1.7 0 0 1-.3-1.8l.7-1.4a1.7 1.7 0 0 1 1.7-.8 1.7 1.7 0 0 0 1.8-1l.3-.9a1.7 1.7 0 0 1 1.6-1.1h1.6a1.7 1.7 0 0 1 1.6 1.1l.3.9a1.7 1.7 0 0 0 1.8 1 1.7 1.7 0 0 1 1.7.8l.7 1.4a1.7 1.7 0 0 1-.3 1.8 1.7 1.7 0 0 0 0 2.4z',
  grid: 'M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M13 13h7v7h-7z',
  list: 'M4 6h16 M4 12h16 M4 18h16',
  flash: 'M13 2L4 14h7l-1 8 9-12h-7l1-8z',
  upload: 'M12 4v12 M7 9l5-5 5 5 M5 20h14',
  share: 'M16 6l-4-4-4 4 M12 2v12 M5 14v5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5',
  trophy:
    'M8 4h8v6a4 4 0 0 1-8 0V4z M5 6H3v2a3 3 0 0 0 3 3 M19 6h2v2a3 3 0 0 1-3 3 M10 14v2h4v-2 M8 20h8',
  sparkle:
    'M12 3l1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3z M5 4l.6 1.8L7 6.4l-1.4.6L5 8.8l-.6-1.8L3 6.4l1.4-.6L5 4z M19 16l.6 1.8L21 18.4l-1.4.6L19 20.8l-.6-1.8L17 18.4l1.4-.6L19 16z',
  headphones:
    'M4 16v-4a8 8 0 0 1 16 0v4 M4 16a2 2 0 0 1 2-2h2v6H6a2 2 0 0 1-2-2v-2z M20 16a2 2 0 0 0-2-2h-2v6h2a2 2 0 0 0 2-2v-2z',
  calendar: 'M5 6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6z M5 9h14 M8 3v4 M16 3v4',
  moon: 'M21 13.5A8.5 8.5 0 1 1 10.5 3a7 7 0 0 0 10.5 10.5z',
  sun: 'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z M12 2v2 M12 20v2 M2 12h2 M20 12h2 M4.9 4.9l1.4 1.4 M17.7 17.7l1.4 1.4 M4.9 19.1l1.4-1.4 M17.7 6.3l1.4-1.4',
  arrow: 'M5 12h14 M13 6l6 6-6 6',
  image:
    'M4 5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5z M4 16l5-5 5 5 M20 14l-3-3-2 2 M16 9a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
  eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  tag: 'M3 12l9-9h7v7l-9 9-7-7z M15 9a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4z',
  folder: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z',
  sliders: 'M4 6h10 M18 6h2 M4 12h2 M10 12h10 M4 18h12 M20 18h-2 M14 4v4 M6 10v4 M16 16v4',
  cloud: 'M7 18a4 4 0 1 1 0-8 5 5 0 0 1 10 .5A4 4 0 0 1 17 18H7z',
  download: 'M12 4v12 M7 11l5 5 5-5 M5 20h14',
};

export type IconName = keyof typeof PATHS;

export const Icon = ({
  name,
  size = 22,
  color = '#1a1612',
  stroke = 1.6,
}: {
  name: string;
  size?: number;
  color?: string;
  stroke?: number;
}) => {
  const d = PATHS[name] ?? '';
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {d.split(' M').map((seg, i) => (
        <Path
          key={i}
          d={i === 0 ? seg : 'M' + seg}
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </Svg>
  );
};
