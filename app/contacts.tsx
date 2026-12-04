import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BottomTabs, DemoBadge, Field, GlassCard, PrimaryButton } from '@/components/ui';
import { useApp } from '@/lib/store';
import { palette, type, useResponsive } from '@/lib/theme';
export default function ContactsScreen() {
  const { contacts, addContact } = useApp(); const { pad, contentMaxWidth } = useResponsive();
  const [name, setName] = useState(''); const [relation, setRelation] = useState(''); const [phone, setPhone] = useState(''); const [msg, setMsg] = useState<string | null>(null);
  return (<SafeAreaView style={styles.safe} edges={['top']}><ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: pad, maxWidth: contentMaxWidth }]}>
    <Text style={styles.title}>Trusted contacts</Text>
    <Text style={styles.body}>People who would get your walk details in the live version. Demo contacts are labelled DEMO.</Text>
    <View style={styles.gap} />
    {contacts.map((c) => (<View key={c.id} style={{ marginBottom: 12 }}><GlassCard><View style={styles.rowBetween}><Text style={type.subtitle}>{c.name}</Text>{c.isDemo ? <DemoBadge /> : null}</View><Text style={styles.body}>{c.relation} · {c.phone}</Text></GlassCard></View>))}
    <GlassCard><Text style={type.subtitle}>Add a contact</Text><View style={styles.gap} /><Field label="Name" placeholder="Full name" value={name} onChangeText={setName} autoCapitalize="words" /><Field label="Relation" placeholder="Roommate, family, friend" value={relation} onChangeText={setRelation} /><Field label="Phone" placeholder="+1 555 0000" value={phone} onChangeText={setPhone} keyboardType="phone-pad" /><PrimaryButton label="Add contact" onPress={() => { if (!name.trim()) { setMsg('Enter a name first. See the form above.'); return; } addContact(name.trim(), relation.trim() || 'Contact', phone.trim() || 'No phone yet'); setName(''); setRelation(''); setPhone(''); setMsg('Contact added. See it in the list above.'); }} />{msg ? <Text style={styles.message}>{msg}</Text> : null}</GlassCard>
  </ScrollView><BottomTabs current="/contacts" /></SafeAreaView>);
}
const styles = StyleSheet.create({ safe: { flex: 1, backgroundColor: palette.ground }, content: { paddingTop: 24, paddingBottom: 32, alignSelf: 'center', width: '100%' }, title: { fontFamily: 'PlusJakartaSans_800ExtraBold', fontSize: 34, lineHeight: 38, color: palette.navy, marginBottom: 8 }, body: { ...type.body, color: palette.body, marginTop: 6 }, gap: { height: 12 }, message: { ...type.bodyStrong, color: palette.navy, marginTop: 12 }, rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 10 } });
