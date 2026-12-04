import React from 'react';
import { Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { palette, font } from '@/lib/theme';
import { formatCountdown } from '@/lib/types';
/** Concentric safety ring hero: SVG progress ring with ETA countdown in centre. */
export function SafetyRing({ remainingSeconds, totalSeconds, label }: { remainingSeconds: number; totalSeconds: number; label: string }) {
  const size = 220; const stroke = 14; const r = (size - stroke) / 2; const c = 2 * Math.PI * r;
  const frac = totalSeconds > 0 ? Math.max(0, Math.min(1, remainingSeconds / totalSeconds)) : 0;
  const overdue = remainingSeconds <= 0;
  return (
    <View style={{ width: size, height: size, alignSelf: 'center', alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} style={{ position: 'absolute' }}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={palette.navyPale} strokeWidth={stroke} fill="none" />
        <Circle cx={size / 2} cy={size / 2} r={r - 22} stroke={palette.coralSoft} strokeWidth={6} fill="none" />
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={overdue ? palette.error : palette.coral} strokeWidth={stroke} fill="none" strokeDasharray={`${c * frac} ${c}`} strokeLinecap="round" rotation={-90} origin={`${size / 2}, ${size / 2}`} />
      </Svg>
      <Text style={{ fontFamily: font.displayHeavy, fontSize: 44, color: overdue ? palette.error : palette.navy }}>{overdue ? '0:00' : formatCountdown(remainingSeconds)}</Text>
      <Text style={{ fontSize: 12, fontWeight: '700', letterSpacing: 1, color: palette.inkLight }}>{label}</Text>
    </View>
  );
}
