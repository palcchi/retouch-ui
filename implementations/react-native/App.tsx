// Built with Retouch UI — https://palcchi.github.io/retouch-ui/
import React from 'react';
import { Alert, KeyboardAvoidingView, Linking, Platform, ScrollView, StatusBar, Text } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { ThemeProvider, useTheme } from './src/theme';
import { ThemeSystemDemo } from './src/demos/theme-system';
import { StudyLayoutDemo } from './src/demos/study-layout';
import { CustomSelectDemo } from './src/demos/custom-select';
import { StudyMorphDemo } from './src/demos/study-morph';
import { Action } from './src/ui';
function Showcase() {
  const { colors, dark } = useTheme();
  return <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
    <StatusBar barStyle={dark ? 'light-content' : 'dark-content'} />
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag" contentContainerStyle={{ padding: 20, gap: 22, width: '100%', maxWidth: 800, alignSelf: 'center' }}>
        <Text accessibilityRole="header" style={{ color: colors.text, fontSize: 32, fontWeight: '700' }}>Small details. Native feeling.</Text>
        <Text style={{ color: colors.secondary, fontSize: 15, lineHeight: 23 }}>Four React Native examples. Try a control, then make it your own.</Text>
        <ThemeSystemDemo /><StudyLayoutDemo /><CustomSelectDemo /><StudyMorphDemo />
        <Action accessibilityRole="link" onPress={() => { void Linking.openURL('https://palcchi.github.io/retouch-ui/').catch(() => Alert.alert('Open Retouch UI', 'Visit https://palcchi.github.io/retouch-ui/ in your browser.')); }}>Built with Retouch UI</Action>
      </ScrollView>
    </KeyboardAvoidingView>
  </SafeAreaView>;
}
export default function App() { return <SafeAreaProvider><ThemeProvider><Showcase /></ThemeProvider></SafeAreaProvider>; }
