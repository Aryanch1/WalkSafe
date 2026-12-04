import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BottomTabs, DemoBadge, GhostButton, GlassCard, PrimaryButton, StatusBadge } from '@/components/ui';
import { SafetyRing } from '@/components/ring';
import { useApp } from '@/lib/store';
import { palette, type, useResponsive } from '@/lib/theme';
import { DISCLAIMER } from '@/lib/types';
export default function WalkScreen() {
  const { activeWalk, contacts, checkIn, markSafe, markOverdueDemo } = useApp();
  const router = useRouter(); const { pad, contentMaxWidth } = useResponsive();
  const [now, setNow] = useState(0); const [checked, setChecked] = useState<string | null>(null);
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  if (!activeWalk) return (<SafeAreaView style={styles.safe} edges={['top']}><ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}><Text style={styles.title}>No active walk</Text><GlassCard><Text style={type.subtitle}>Start a walk from Home</Text><Text style={styles.body}>Set a destination and ETA and the timer ring starts here.</Text><View style={styles.gap} /><PrimaryButton label="Go to Home" onPress={() => router.replace('/')} /></GlassCard></ScrollView><BottomTabs current="/walk" /></SafeAreaView>);
  const remaining = activeWalk.etaMinutes * 60 - Math.floor(((now || activeWalk.startedAt) - activeWalk.startedAt) / 1000);
  const notify = contacts.filter((c) => activeWalk.contactIds.includes(c.id));
  return (<SafeAreaView style={styles.safe} edges={['top']}><ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}>
    <Text style={styles.title}>Your walk</Text>
    <View style={styles.rowBetween}><Text style={type.subtitle}>To {activeWalk.destination}</Text><StatusBadge status={activeWalk.status} /></View>
    {activeWalk.isDemo ? <DemoBadge /> : null}
    <View style={{ marginTop: 16 }}><SafetyRing remainingSeconds={remaining} totalSeconds={activeWalk.etaMinutes * 60} label={remaining <= 0 || activeWalk.status === 'overdue' ? 'OVERDUE DEMO' : 'TIME TO CHECK IN'} /></View>
    {activeWalk.status === 'overdue' || remaining <= 0 ? <Text style={styles.overdue}>This walk is past its ETA. In this demo no one is contacted automatically. If you are in danger, call your local emergency number.</Text> : null}
    <View style={styles.gap} />
    <PrimaryButton label="Check in now" onPress={() => { checkIn(activeWalk.id); setChecked('Checked in. Your contacts view would update here in the live version. See it confirmed above.'); }} />
    {checked ? <Text style={styles.message}>{checked}</Text> : null}
    <View style={styles.gap} /><PrimaryButton label="I am safe" onPress={() => { markSafe(activeWalk.id); router.replace('/'); }} />
    <View style={styles.gap} /><GhostButton label="Demo: show overdue state" onPress={() => markOverdueDemo(activeWalk.id)} />
    <View style={styles.gap} />
    <GlassCard><Text style={type.subtitle}>Contacts on this walk</Text>{notify.length === 0 ? <Text style={styles.body}>No contacts picked for this walk. Add trusted contacts on the Contacts screen.</Text> : notify.map((c) => (<Text key={c.id} style={styles.body}>{c.name} · {c.relation}{c.isDemo ? ' · DEMO' : ''}</Text>))}</GlassCard>
    <Text style={styles.disclaimer}>{DISCLAIMER}</Text>
  </ScrollView><BottomTabs current="/walk" /></SafeAreaView>);
}
const styles = StyleSheet.create({ safe: { flex: 1, backgroundColor: palette.ground }, content: { paddingTop: 24, paddingBottom: 32, alignSelf: 'center', width: '100%' }, title: { fontFamily: 'PlusJakartaSans_800ExtraBold', fontSize: 34, lineHeight: 38, color: palette.navy, marginBottom: 12 }, body: { ...type.body, color: palette.body, marginTop: 6 }, gap: { height: 12 }, message: { ...type.bodyStrong, color: palette.ok, marginTop: 12 }, overdue: { ...type.bodyStrong, color: palette.error, marginTop: 12, textAlign: 'center' }, disclaimer: { ...type.caption, color: palette.error, marginTop: 16, textAlign: 'center' }, rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 10 } });
