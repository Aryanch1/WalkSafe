import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { BottomTabs, Chip, DemoBadge, Field, GlassCard, PrimaryButton, RingPulse } from '@/components/ui';
import { SafetyRing } from '@/components/ring';
import { useApp } from '@/lib/store';
import { palette, spacing, type, useResponsive } from '@/lib/theme';
import { DISCLAIMER, SAMPLE_DESTINATIONS } from '@/lib/types';

export default function HomeScreen() {
  const { activeWalk, contacts, startWalk, walks } = useApp();
  const router = useRouter(); const r = useResponsive();
  const [destination, setDestination] = useState('');
  const [eta, setEta] = useState('15');
  const [selected, setSelected] = useState<string[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [now, setNow] = useState(0);
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const onRefresh = () => { setRefreshing(true); setTimeout(() => setRefreshing(false), 900); };
  const etaNum = Math.max(1, parseInt(eta, 10) || 15);
  const remaining = activeWalk ? activeWalk.etaMinutes * 60 - Math.floor(((now || activeWalk.startedAt) - activeWalk.startedAt) / 1000) : etaNum * 60;
  const hero = (
    <View>
      <Text style={styles.kicker}>WALKSAFE</Text>
      <Text style={[r.display, styles.headline]}>Walk with backup.</Text>
      <Text style={styles.intro}>Set a destination and ETA, start the ring, and check in on the way.</Text>
      <View style={{ marginTop: 18 }}><SafetyRing remainingSeconds={activeWalk ? remaining : etaNum * 60} totalSeconds={activeWalk ? activeWalk.etaMinutes * 60 : etaNum * 60} label={activeWalk ? `TO ${activeWalk.destination.toUpperCase()}` : 'READY WHEN YOU ARE'} /></View>
      {activeWalk ? (<View style={{ marginTop: 14 }}><PrimaryButton label="Open active walk" onPress={() => router.push('/walk')} /></View>) : null}
      <Text style={styles.disclaimer}>{DISCLAIMER}</Text>
    </View>
  );
  const form = (
    <GlassCard>
      <Text style={type.subtitle}>Start a walk</Text>
      <Text style={styles.meta}>Selections start fresh every visit. Demo destinations are labelled DEMO.</Text>
      <View style={{ height: 12 }} />
      <Field label="Destination" placeholder="Where are you walking to?" value={destination} onChangeText={setDestination} autoCapitalize="words" />
      <View style={styles.chipRow}>{SAMPLE_DESTINATIONS.map((d) => (<Chip key={d} label={d} selected={destination === d} onPress={() => setDestination(d)} />))}<DemoBadge /></View>
      <Field label="ETA minutes" placeholder="15" value={eta} onChangeText={setEta} keyboardType="number-pad" />
      <Text style={styles.meta}>Notify contacts (DEMO data)</Text>
      <View style={styles.chipRow}>{contacts.map((c) => (<Chip key={c.id} label={c.name} selected={selected.includes(c.id)} onPress={() => setSelected((prev) => prev.includes(c.id) ? prev.filter((x) => x !== c.id) : [...prev, c.id])} />))}</View>
      <PrimaryButton label="Start walk" onPress={() => { const dest = destination.trim() || 'Home'; startWalk(dest, etaNum, selected); setDestination(''); setSelected([]); router.push('/walk'); }} />
    </GlassCard>
  );
  const past = (
    <View style={{ gap: 12 }}>
      <Text style={type.subtitle}>Past walks</Text>
      {walks.filter((x) => x.status === 'safe').slice(0, 3).map((x) => (<GlassCard key={x.id}><View style={styles.rowBetween}><Text style={type.subtitle}>{x.destination}</Text>{x.isDemo ? <DemoBadge /> : null}</View><Text style={styles.meta}>{x.etaMinutes} min ETA · Arrived safe</Text></GlassCard>))}
    </View>
  );
  return (<View style={styles.screen}><ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: r.pad, maxWidth: r.contentMaxWidth }]} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={palette.coral} />}>
    <View style={styles.refreshRow}><RingPulse active={refreshing} /><Pressable onPress={onRefresh} accessibilityRole="button" style={styles.refreshBtn}><Text style={styles.refreshText}>Refresh</Text></Pressable></View>
    {r.twoPane ? (<View style={styles.twoPane}><View style={styles.pane}>{hero}</View><View style={styles.pane}><View style={{ gap: spacing.lg }}>{form}{past}</View></View></View>) : (<View style={{ gap: spacing.lg }}>{hero}{form}{past}</View>)}
  </ScrollView><BottomTabs current="/" /></View>);
}
const styles = StyleSheet.create({ screen: { flex: 1, backgroundColor: palette.ground }, content: { alignSelf: 'center', width: '100%', paddingTop: 28, paddingBottom: 32 }, kicker: { ...type.label, color: palette.coralDeep, marginBottom: 8 }, headline: { color: palette.navy }, intro: { ...type.body, color: palette.body, marginTop: 8 }, meta: { ...type.body, color: palette.inkLight, marginTop: 4 }, disclaimer: { ...type.caption, color: palette.error, marginTop: 14, textAlign: 'center' }, chipRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 8, marginBottom: 8, alignItems: 'center' }, rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 10 }, twoPane: { flexDirection: 'row', gap: 28 }, pane: { flex: 1 }, refreshRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 }, refreshBtn: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 8 }, refreshText: { ...type.caption, color: palette.coralDeep } });
