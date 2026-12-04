import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { firebaseConfigured } from './config';
import { seedContacts, seedWalks } from './data';
import { auth, db, createUserWithEmailAndPassword, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signOut as firebaseSignOut, updateProfile, type User } from './firebase';
import { doc, getDoc, setDoc, serverTimestamp } from './firebase';
import { signInWithGoogle } from './google';
import type { Contact, HistoryEntry, Walk } from './types';

const CONTACTS_KEY = 'walksafe:contacts:v1';
const WALKS_KEY = 'walksafe:walks:v1';
const HISTORY_KEY = 'walksafe:history:v1';
const SEEDED_KEY = 'walksafe:seeded:v1';
const HISTORY_LIMIT = 40;
export interface AuthUser { uid: string; name: string | null; email: string | null; photo: string | null; provider: string | null; }
export interface AppState {
  contacts: Contact[]; walks: Walk[]; activeWalk: Walk | null; history: HistoryEntry[]; showDemoData: boolean;
  user: AuthUser | null; authReady: boolean; guest: boolean;
  signIn: () => Promise<void>; signInWithEmail: (e: string, p: string) => Promise<void>;
  signUpWithEmail: (n: string, e: string, p: string) => Promise<void>;
  updateDisplayName: (n: string) => Promise<void>; setAvatarData: (d: string) => Promise<void>;
  sendPasswordReset: () => Promise<void>; resetPasswordForEmail: (e: string) => Promise<void>;
  signOut: () => Promise<void>; continueAsGuest: () => void;
  startWalk: (destination: string, etaMinutes: number, contactIds: string[]) => Walk;
  checkIn: (id: string) => void; markSafe: (id: string) => void; markOverdueDemo: (id: string) => void;
  addContact: (name: string, relation: string, phone: string) => Contact;
  recordHistory: (title: string, walkId: string | null) => void; clearHistory: () => void; clearDemoData: () => void;
}
const AppContext = createContext<AppState | null>(null);
function loadJson<T>(raw: string | null): T | null { if (!raw) return null; try { return JSON.parse(raw) as T; } catch { return null; } }
function uid(prefix: string): string { return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`; }
async function upsertProfile(u: User): Promise<void> {
  if (!firebaseConfigured) return;
  try { const ref = doc(db, 'users', u.uid); const snap = await getDoc(ref); const base = { displayName: u.displayName ?? '', email: u.email ?? '', photoURL: u.photoURL ?? '', lastLoginAt: serverTimestamp() }; if (!snap.exists()) await setDoc(ref, { ...base, createdAt: serverTimestamp() }); else await setDoc(ref, base, { merge: true }); } catch { /* best effort */ }
}
export function AppProvider({ children }: { children: React.ReactNode }) {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [walks, setWalks] = useState<Walk[]>([]);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [guest, setGuest] = useState(false);
  const loadedRef = useRef(false); const histLoadedRef = useRef(false);
  useEffect(() => { void (async () => {
    const [cRaw, wRaw, hRaw, seeded] = await Promise.all([AsyncStorage.getItem(CONTACTS_KEY), AsyncStorage.getItem(WALKS_KEY), AsyncStorage.getItem(HISTORY_KEY), AsyncStorage.getItem(SEEDED_KEY)]);
    const c = loadJson<Contact[]>(cRaw); const wk = loadJson<Walk[]>(wRaw);
    if (c && c.length > 0) setContacts(c); else if (!seeded) setContacts(seedContacts());
    if (wk) setWalks(wk); else if (!seeded) { setWalks(seedWalks()); await AsyncStorage.setItem(SEEDED_KEY, '1'); }
    loadedRef.current = true; setHistory(loadJson<HistoryEntry[]>(hRaw) ?? []); histLoadedRef.current = true;
  })(); }, []);
  useEffect(() => { if (loadedRef.current) AsyncStorage.setItem(CONTACTS_KEY, JSON.stringify(contacts)).catch(() => undefined); }, [contacts]);
  useEffect(() => { if (loadedRef.current) AsyncStorage.setItem(WALKS_KEY, JSON.stringify(walks)).catch(() => undefined); }, [walks]);
  useEffect(() => { if (!histLoadedRef.current) return; AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(history)).catch(() => undefined); }, [history]);
  useEffect(() => {
    let alive = true; void auth.authStateReady().then(() => { if (alive) setAuthReady(true); });
    const unsub = onAuthStateChanged(auth, (u) => {
      if (!u) { setUser(null); return; }
      setUser({ uid: u.uid, name: u.displayName, email: u.email, photo: u.photoURL, provider: u.providerData[0]?.providerId ?? null }); void upsertProfile(u);
      if (!firebaseConfigured) return;
      void (async () => { try { const snap = await getDoc(doc(db, 'users', u.uid)); if (snap.exists()) { const d = snap.data(); setUser((prev) => (prev && prev.uid === u.uid ? { ...prev, name: (d.displayName as string) || prev.name, photo: (d.photoData as string) || prev.photo } : prev)); } } catch { /* keep */ } })();
    });
    return () => { alive = false; unsub(); };
  }, []);
  const activeWalk = useMemo(() => walks.find((x) => x.status === 'active' || x.status === 'overdue') ?? null, [walks]);
  const showDemoData = useMemo(() => contacts.some((c) => c.isDemo) || walks.some((x) => x.isDemo), [contacts, walks]);
  const signIn = useCallback(async () => { await signInWithGoogle(); }, []);
  const signInWithEmail = useCallback(async (e: string, p: string) => { await signInWithEmailAndPassword(auth, e.trim(), p); }, []);
  const signUpWithEmail = useCallback(async (n: string, e: string, p: string) => { const cred = await createUserWithEmailAndPassword(auth, e.trim(), p); const clean = n.trim(); if (clean) { await updateProfile(cred.user, { displayName: clean }); setUser({ uid: cred.user.uid, name: clean, email: cred.user.email, photo: null, provider: 'password' }); } }, []);
  const updateDisplayName = useCallback(async (n: string) => { const cu = auth.currentUser; if (!cu) return; const clean = n.trim(); await updateProfile(cu, { displayName: clean }); if (firebaseConfigured) await setDoc(doc(db, 'users', cu.uid), { displayName: clean }, { merge: true }); setUser((prev) => (prev ? { ...prev, name: clean } : prev)); }, []);
  const setAvatarData = useCallback(async (d: string) => { const cu = auth.currentUser; if (!cu) return; if (firebaseConfigured) await setDoc(doc(db, 'users', cu.uid), { photoData: d }, { merge: true }); setUser((prev) => (prev ? { ...prev, photo: d } : prev)); }, []);
  const sendPasswordReset = useCallback(async () => { const cu = auth.currentUser; if (!cu?.email) return; await sendPasswordResetEmail(auth, cu.email); }, []);
  const resetPasswordForEmail = useCallback(async (e: string) => { await sendPasswordResetEmail(auth, e.trim()); }, []);
  const signOut = useCallback(async () => { await firebaseSignOut(auth); setGuest(false); }, []);
  const continueAsGuest = useCallback(() => { setGuest(true); }, []);
  const recordHistory = useCallback((title: string, walkId: string | null) => { setHistory((prev) => [{ id: uid('h'), at: Date.now(), title, walkId }, ...prev].slice(0, HISTORY_LIMIT)); }, []);
  const clearHistory = useCallback(() => setHistory([]), []);
  const startWalk: AppState['startWalk'] = useCallback((destination, etaMinutes, contactIds) => { const walk: Walk = { id: uid('walk'), destination, etaMinutes, startedAt: Date.now(), status: 'active', contactIds, isDemo: false }; setWalks((prev) => [walk, ...prev]); recordHistory(`Started walk to ${destination} (${etaMinutes} min)`, walk.id); return walk; }, [recordHistory]);
  const checkIn = useCallback((id: string) => { recordHistory('Checked in during walk', id); }, [recordHistory]);
  const markSafe = useCallback((id: string) => { setWalks((prev) => prev.map((x) => (x.id === id ? { ...x, status: 'safe' as const } : x))); recordHistory('Marked I am safe', id); }, [recordHistory]);
  const markOverdueDemo = useCallback((id: string) => { setWalks((prev) => prev.map((x) => (x.id === id ? { ...x, status: 'overdue' as const } : x))); recordHistory('Demo: walk shown as overdue', id); }, [recordHistory]);
  const addContact: AppState['addContact'] = useCallback((name, relation, phone) => { const c: Contact = { id: uid('c'), name, relation, phone, isDemo: false }; setContacts((prev) => [c, ...prev]); recordHistory(`Added contact ${name}`, null); return c; }, [recordHistory]);
  const clearDemoData = useCallback(() => { setContacts((prev) => prev.filter((c) => !c.isDemo)); setWalks((prev) => prev.filter((x) => !x.isDemo)); }, []);
  const value: AppState = { contacts, walks, activeWalk, history, showDemoData, user, authReady, guest, signIn, signInWithEmail, signUpWithEmail, updateDisplayName, setAvatarData, sendPasswordReset, resetPasswordForEmail, signOut, continueAsGuest, startWalk, checkIn, markSafe, markOverdueDemo, addContact, recordHistory, clearHistory, clearDemoData };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
export function useApp(): AppState { const ctx = useContext(AppContext); if (!ctx) throw new Error('useApp must be used inside AppProvider'); return ctx; }
