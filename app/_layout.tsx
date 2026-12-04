import { PlusJakartaSans_700Bold, PlusJakartaSans_800ExtraBold, useFonts } from '@expo-google-fonts/plus-jakarta-sans';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider, useApp } from '@/lib/store';
function Gate() {
  const { user, authReady, guest } = useApp(); const segments = useSegments(); const router = useRouter();
  useEffect(() => { if (!authReady) return; const onWelcome = segments[0] === 'welcome'; if (!user && !guest && !onWelcome) router.replace('/welcome'); else if ((user || guest) && onWelcome) router.replace('/'); }, [user, guest, authReady, segments, router]);
  if (!authReady) return <View style={{ flex: 1, backgroundColor: '#F6F7FB' }} />;
  return (<Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }}><Stack.Screen name="welcome" /><Stack.Screen name="index" /><Stack.Screen name="walk" /><Stack.Screen name="contacts" /><Stack.Screen name="tips" /><Stack.Screen name="settings" /><Stack.Screen name="help" /></Stack>);
}
export default function RootLayout() {
  const [fontsLoaded] = useFonts({ PlusJakartaSans_700Bold, PlusJakartaSans_800ExtraBold });
  if (!fontsLoaded) return <View style={{ flex: 1, backgroundColor: '#F6F7FB' }} />;
  return (<GestureHandlerRootView style={{ flex: 1 }}><SafeAreaProvider><AppProvider><StatusBar style="dark" /><Gate /></AppProvider></SafeAreaProvider></GestureHandlerRootView>);
}
