import React from 'react';
import { View } from 'react-native';
import { palette } from './theme';
/** WalkSafe mark: concentric safety rings with a coral pin centre, also the refresh motif (pin ripple). */
export function RingMark({ size = 30, color = palette.navy }: { size?: number; color?: string }) {
  const dot = size * 0.3;
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ position: 'absolute', width: size, height: size, borderRadius: size, borderWidth: 2, borderColor: color, opacity: 0.3 }} />
      <View style={{ position: 'absolute', width: size * 0.66, height: size * 0.66, borderRadius: size, borderWidth: 2, borderColor: color, opacity: 0.6 }} />
      <View style={{ width: dot, height: dot, borderRadius: dot, backgroundColor: palette.coral }} />
    </View>
  );
}
