import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BottomTabs, BouncingDots, Chip, DemoBadge, Field, GlassCard, LiveBadge, PrimaryButton } from '@/components/ui';
import { fetchTips } from '@/lib/ai';
import { palette, type, useResponsive } from '@/lib/theme';
import { DISCLAIMER, type Tip } from '@/lib/types';
export default function TipsScreen() {
  const { pad, contentMaxWidth } = useResponsive();
  const [destination, setDestination] = useState('Home'); const [eta, setEta] = useState('15'); const [timeLabel, setTimeLabel] = useState('Daytime');
  const [tips, setTips] = useState<Tip[]>([]); const [source, setSource] = useState<'live' | 'demo' | null>(null); const [busy, setBusy] = useState(false);
  const run = async () => { setBusy(true); const out = await fetchTips({ destination: destination.trim() || 'Home', etaMinutes: Math.max(1, parseInt(eta, 10) || 15), timeLabel }); setTips(out.tips); setSource(out.source); setBusy(false); };
  return (<SafeAreaView style={styles.safe} edges={['top']}><ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}>
    <Text style={styles.title}>Safety tips</Text>
    <Text style={styles.body}>AI safety tips for your route and time. Demo tips work offline and are labelled DEMO.</Text>
    <View style={styles.gap} />
    <GlassCard><Field label="Destination" placeholder="Home" value={destination} onChangeText={setDestination} autoCapitalize="words" /><Field label="ETA minutes" placeholder="15" value={eta} onChangeText={setEta} keyboardType="number-pad" /><View style={styles.chipRow}><Chip label="Daytime" selected={timeLabel === 'Daytime'} onPress={() => setTimeLabel('Daytime')} /><Chip label="Evening" selected={timeLabel === 'Evening'} onPress={() => setTimeLabel('Evening')} /><Chip label="Night" selected={timeLabel === 'Night'} onPress={() => setTimeLabel('Night')} /></View>{busy ? <BouncingDots /> : <PrimaryButton label="Get safety tips" onPress={() => { void run(); }} />}</GlassCard>
    <View style={styles.gap} />
    {source ? (source === 'live' ? <LiveBadge /> : <DemoBadge />) : null}
    {tips.map((t) => (<View key={t.id} style={{ marginTop: 12 }}><GlassCard><Text style={type.subtitle}>{t.title}</Text><Text style={styles.body}>{t.body}</Text></GlassCard></View>))}
    <Text style={styles.disclaimer}>{DISCLAIMER}</Text>
  </ScrollView><BottomTabs current="/tips" /></SafeAreaView>);
}
const styles = StyleSheet.create({ safe: { flex: 1, backgroundColor: palette.ground }, content: { paddingTop: 24, paddingBottom: 32, alignSelf: 'center', width: '100%' }, title: { fontFamily: 'PlusJakartaSans_800ExtraBold', fontSize: 34, lineHeight: 38, color: palette.navy, marginBottom: 8 }, body: { ...type.body, color: palette.body, marginTop: 6 }, gap: { height: 12 }, chipRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 12 }, disclaimer: { ...type.caption, color: palette.error, marginTop: 16, textAlign: 'center' } });
