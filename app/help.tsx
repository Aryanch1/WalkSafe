import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BottomTabs, GhostButton, GlassCard } from '@/components/ui';
import { palette, type, useResponsive } from '@/lib/theme';
import { DISCLAIMER } from '@/lib/types';
const QA: { q: string; a: string }[] = [
  { q: 'How does WalkSafe work?', a: 'Start a walk with a destination and ETA minutes, pick trusted contacts, and watch the timer ring count down. Tap Check in during the walk and I am safe when you arrive.' },
  { q: 'What does overdue mean?', a: 'If the timer reaches zero before you tap I am safe, the walk shows as overdue. In this demo that state is only shown on your device; no contact is contacted automatically.' },
  { q: 'What does DEMO mean?', a: 'Contacts, past walks and tips labelled DEMO were made on your device by the built in demo data and demo tips engine. When the live service is configured, tips are labelled LIVE AI instead.' },
  { q: 'Is WalkSafe an emergency service?', a: DISCLAIMER },
  { q: 'Do my selections carry over?', a: 'No. The start a walk form starts fresh every visit, while your history of past walks is saved in Settings. You can clear history there at any time.' },
  { q: 'Is my data private?', a: 'Walks and contacts stay on your device. When accounts are set up, your data lives under your own account only, and nobody else can read it.' },
];
export default function HelpScreen() {
  const router = useRouter(); const { pad, contentMaxWidth } = useResponsive();
  return (<SafeAreaView style={styles.safe} edges={['top']}><ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}><Text style={styles.title}>Help</Text><Text style={styles.body}>{DISCLAIMER}</Text>{QA.map((item) => (<View key={item.q} style={{ marginBottom: 12 }}><GlassCard><Text style={type.subtitle}>{item.q}</Text><Text style={styles.body}>{item.a}</Text></GlassCard></View>))}<GhostButton label="Back to Settings" onPress={() => router.replace('/settings')} /></ScrollView><BottomTabs current="/settings" /></SafeAreaView>);
}
const styles = StyleSheet.create({ safe: { flex: 1, backgroundColor: palette.ground }, content: { paddingTop: 24, paddingBottom: 32, alignSelf: 'center', width: '100%' }, title: { fontFamily: 'PlusJakartaSans_800ExtraBold', fontSize: 34, lineHeight: 38, color: palette.navy, marginBottom: 16 }, body: { ...type.body, color: palette.body, marginTop: 6 } });
