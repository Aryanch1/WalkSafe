import { MaterialCommunityIcons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { RingMark } from '@/lib/icons';
import { palette, radii, shadows, type } from '@/lib/theme';

/** Two-layer frosted glass: outer view carries background + shadow, inner overflow:hidden view clips the BlurView. A bare BlurView paints a hard white plate on Android. */
export function GlassCard({
  children,
  style,
  tint = 'light',
}: {
  children: React.ReactNode;
  style?: ViewStyle;
  tint?: 'light' | 'dark';
}) {
  return (
    <View style={[styles.glassOuter, style]}>
      <View style={styles.glassClip}>
        <BlurView
          intensity={tint === 'dark' ? 40 : 18}
          tint={tint}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.glassInner}>{children}</View>
      </View>
    </View>
  );
}

export function PrimaryButton({
  label,
  onPress,
  disabled,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  const scale = useSharedValue(1);
  const animated = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return (
    <Animated.View style={[animated, { opacity: disabled ? 0.55 : 1 }]}>
      <Pressable
        onPress={() => {
          void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          onPress();
        }}
        onPressIn={() => {
          scale.value = withSpring(0.95, { damping: 12, stiffness: 300 });
        }}
        onPressOut={() => {
          scale.value = withSpring(1, { damping: 10, stiffness: 260 });
        }}
        disabled={disabled}
        accessibilityRole="button"
      >
        <LinearGradient
          colors={[palette.coral, palette.navy]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.primaryButton, shadows.glow]}
        >
          <Text style={styles.primaryButtonText}>{label}</Text>
        </LinearGradient>
      </Pressable>
    </Animated.View>
  );
}

export function GhostButton({
  label,
  onPress,
}: {
  label: string;
  onPress: () => void;
}) {
  const scale = useSharedValue(1);
  const animated = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return (
    <Animated.View style={animated}>
      <Pressable
        onPress={onPress}
        onPressIn={() => {
          scale.value = withSpring(0.95, { damping: 12, stiffness: 300 });
        }}
        onPressOut={() => {
          scale.value = withSpring(1, { damping: 10, stiffness: 260 });
        }}
        accessibilityRole="button"
        style={styles.ghostButton}
      >
        <Text style={styles.ghostButtonText}>{label}</Text>
      </Pressable>
    </Animated.View>
  );
}

export function Chip({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  const scale = useSharedValue(1);
  const animated = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return (
    <Animated.View style={animated}>
      <Pressable
        onPress={() => {
          scale.value = withSpring(1.12, { damping: 8, stiffness: 400 }, () => {
            scale.value = withSpring(1, { damping: 10, stiffness: 300 });
          });
          onPress();
        }}
        accessibilityRole="button"
        style={[styles.chip, selected ? styles.chipSelected : styles.chipPlain]}
      >
        <Text style={[styles.chipText, selected ? styles.chipTextSelected : styles.chipTextPlain]}>
          {label}
        </Text>
      </Pressable>
    </Animated.View>
  );
}

export function Field({
  label,
  ...props
}: { label: string } & TextInputProps) {
  return (
    <View style={styles.fieldWrap}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        style={styles.field}
        placeholderTextColor={palette.muted}
        autoCapitalize="none"
        {...props}
      />
    </View>
  );
}

/** Bouncing-dots loading state — never a frozen button or a stock spinner. */
export function BouncingDots({ color = palette.coral }: { color?: string }) {
  const d1 = useSharedValue(0);
  const d2 = useSharedValue(0);
  const d3 = useSharedValue(0);
  useEffect(() => {
    d1.value = withRepeat(withTiming(-6, { duration: 320 }), -1, true);
    d2.value = withRepeat(withTiming(-6, { duration: 320 }), -1, true);
    d3.value = withRepeat(withTiming(-6, { duration: 320 }), -1, true);
  }, [d1, d2, d3]);
  const s1 = useAnimatedStyle(() => ({ transform: [{ translateY: d1.value }] }));
  const s2 = useAnimatedStyle(() => ({ transform: [{ translateY: d2.value }] }));
  const s3 = useAnimatedStyle(() => ({ transform: [{ translateY: d3.value }] }));
  return (
    <View style={styles.dotsRow}>
      <Animated.View style={[styles.dot, { backgroundColor: color }, s1]} />
      <Animated.View style={[styles.dot, { backgroundColor: color }, s2]} />
      <Animated.View style={[styles.dot, { backgroundColor: color }, s3]} />
    </View>
  );
}

export function DemoBadge() {
  return (
    <View style={styles.demoBadge}>
      <Text style={styles.demoBadgeText}>DEMO</Text>
    </View>
  );
}

export function LiveBadge() {
  return (
    <View style={styles.liveBadge}>
      <Text style={styles.liveBadgeText}>LIVE AI</Text>
    </View>
  );
}

export function StatusBadge({ status }: { status: 'active' | 'safe' | 'overdue' }) { return (<View style={status === 'safe' ? styles.foundBadge : styles.lostBadge}><Text style={status === 'safe' ? styles.foundBadgeText : styles.lostBadgeText}>{status === 'safe' ? 'SAFE' : status === 'overdue' ? 'OVERDUE' : 'ACTIVE'}</Text></View>); }


/**
 * The ring refresh motif: rings ping outward and the coral centre
 * pulses while `active`; while pulling, `progress` (0-1) grows the
 * rings. On web the header refresh button replays it.
 */
export function RingPulse({ active, progress = 0 }: { active: boolean; progress?: number }) {
  const pulse = useSharedValue(1);
  useEffect(() => {
    if (active) {
      pulse.value = withRepeat(withTiming(1.35, { duration: 550 }), -1, true);
    } else {
      pulse.value = withTiming(1 + progress * 0.3, { duration: 200 });
    }
  }, [active, progress, pulse]);
  const style = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }],
    opacity: active || progress > 0 ? 1 : 0.55,
  }));
  return (
    <Animated.View style={style}>
      <RingMark size={30} color={active || progress > 0.5 ? palette.coral : palette.navy} />
    </Animated.View>
  );
}

/** Dark navy dock bar with raised coral centre Walk button. */
const TABS = [
  { route: '/', label: 'Home', icon: 'home' },
  { route: '/contacts', label: 'Contacts', icon: 'account-multiple' },
  { route: '/walk', label: 'Walk', icon: 'walk' },
  { route: '/tips', label: 'Tips', icon: 'shield-check' },
  { route: '/settings', label: 'Settings', icon: 'cog' },
] as const;
export function BottomTabs({ current }: { current: string }) {
  const router = useRouter(); const insets = useSafeAreaInsets();
  return (
    <View style={[styles.tabBar, { paddingBottom: Math.max(8, insets.bottom) }]}>
      {TABS.map((tab) => { const active = current === tab.route; const centre = tab.route === '/walk';
        return (
          <Pressable key={tab.route} onPress={() => { if (!active) { void Haptics.selectionAsync(); router.replace(tab.route as never); } }} accessibilityRole="button" style={styles.tabItem}>
            {centre ? (<View style={styles.centreBtn}><MaterialCommunityIcons name={tab.icon as keyof typeof MaterialCommunityIcons.glyphMap} size={26} color="#FFFFFF" /></View>) : (<MaterialCommunityIcons name={tab.icon as keyof typeof MaterialCommunityIcons.glyphMap} size={24} color={active ? palette.coral : '#B9C2D6'} />)}
            <Text style={[styles.tabLabel, active ? styles.tabLabelActive : styles.tabLabelIdle]}>{tab.label}</Text>
          </Pressable>); })}
    </View>); }

const styles = StyleSheet.create({
  glassOuter: {
    borderRadius: radii.card,
    ...shadows.card,
  },
  glassClip: {
    borderRadius: radii.card,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.7)',
  },
  glassInner: {
    padding: 18,
  },
  primaryButton: {
    borderRadius: radii.pill,
    paddingVertical: 15,
    paddingHorizontal: 26,
    alignItems: 'center',
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  ghostButton: {
    borderRadius: radii.pill,
    paddingVertical: 13,
    paddingHorizontal: 22,
    alignItems: 'center',
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.line,
  },
  ghostButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: palette.ink,
  },
  chip: {
    borderRadius: radii.pill,
    paddingVertical: 9,
    paddingHorizontal: 16,
    marginRight: 8,
    marginBottom: 8,
  },
  chipPlain: {
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.line,
  },
  chipSelected: {
    backgroundColor: palette.coral,
    borderWidth: 1,
    borderColor: palette.coral,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '700',
  },
  chipTextPlain: { color: palette.ink },
  chipTextSelected: { color: '#FFFFFF' },
  fieldWrap: {
    marginBottom: 14,
  },
  fieldLabel: {
    ...type.label,
    color: palette.inkLight,
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  field: {
    backgroundColor: palette.surface,
    borderRadius: radii.input,
    borderWidth: 1,
    borderColor: palette.line,
    paddingVertical: 13,
    paddingHorizontal: 18,
    fontSize: 16,
    color: palette.ink,
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  demoBadge: {
    backgroundColor: palette.surface,
    borderRadius: radii.pill,
    paddingVertical: 3,
    paddingHorizontal: 9,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: palette.coral,
  },
  demoBadgeText: {
    color: palette.coral,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  liveBadge: {
    backgroundColor: palette.coralDeep,
    borderRadius: radii.pill,
    paddingVertical: 3,
    paddingHorizontal: 9,
    alignSelf: 'flex-start',
  },
  liveBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  lostBadge: {
    backgroundColor: palette.errorSoft,
    borderRadius: radii.pill,
    paddingVertical: 3,
    paddingHorizontal: 9,
    alignSelf: 'flex-start',
  },
  lostBadgeText: { color: palette.error, fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  foundBadge: {
    backgroundColor: palette.navySoft,
    borderRadius: radii.pill,
    paddingVertical: 3,
    paddingHorizontal: 9,
    alignSelf: 'flex-start',
  },
  foundBadgeText: { color: palette.coralDeep, fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  scorePill: {
    backgroundColor: palette.coral,
    borderRadius: radii.pill,
    paddingVertical: 4,
    paddingHorizontal: 11,
    alignSelf: 'flex-start',
  },
  scorePillText: { color: '#FFFFFF', fontSize: 12, fontWeight: '800' },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: palette.navy,
    borderTopWidth: 1,
    borderTopColor: palette.navy,
    paddingTop: 8,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
    minHeight: 48,
  },
  tabLabel: { fontSize: 12, fontWeight: '800' },
  tabLabelActive: { color: '#FFFFFF' },
  tabLabelIdle: { color: '#B9C2D6' },
  tabLine: {
    width: 26,
    height: 3,
    borderRadius: 2,
    backgroundColor: palette.coral,
  },
  tabLineIdle: { width: 26, height: 3, borderRadius: 2, backgroundColor: 'transparent' },
  centreBtn: { width: 52, height: 52, borderRadius: 26, backgroundColor: palette.coral, alignItems: 'center', justifyContent: 'center', marginTop: -22, borderWidth: 3, borderColor: palette.ground },
});
