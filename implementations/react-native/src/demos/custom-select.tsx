// Built with Retouch UI — https://palcchi.github.io/retouch-ui/
import React, { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, findNodeHandle, Modal, Platform, Pressable, ScrollView, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Panel, Status, Action } from '../ui';
import { useTheme } from '../theme';
import { workspaces } from '../state';
export function CustomSelectDemo() {
  const { colors, reduceMotion } = useTheme();
  const { width } = useWindowDimensions();
  const [selected, setSelected] = useState<string>('studio');
  const [open, setOpen] = useState(false);
  const trigger = useRef<View>(null), title = useRef<Text>(null), opened = useRef(false);
  const current = workspaces.find(item => item.id === selected)!;
  function restoreFocus() {
    trigger.current?.focus();
    const handle = findNodeHandle(trigger.current);
    if (handle) AccessibilityInfo.setAccessibilityFocus(handle);
  }
  useEffect(() => {
    if (open || !opened.current) return;
    opened.current = false;
    // iOS supplies onDismiss after the native transition. Android needs a bounded fallback.
    if (Platform.OS === 'ios') return;
    const timer = setTimeout(restoreFocus, reduceMotion ? 0 : 350);
    return () => clearTimeout(timer);
  }, [open]);
  return <Panel title="Choose your workspace" detail="A native modal choice list keeps names, context, and availability together.">
    <Pressable ref={trigger} accessibilityRole="button" accessibilityLabel={`Workspace: ${current.name}. Change workspace`} accessibilityState={{ expanded: open }} onPress={() => { opened.current = true; setOpen(true); }} style={{ minHeight: 64, padding: 16, borderRadius: 16, backgroundColor: colors.soft, flexDirection: 'row', gap: 12, alignItems: 'center' }}>
      <View style={{ flex: 1 }}><Text style={{ fontSize: 17, color: colors.text, fontWeight: '600' }}>{current.name}</Text><Text style={{ fontSize: 13, color: colors.secondary, marginTop: 4 }}>{current.detail}</Text></View><Text style={{ color: colors.secondary, fontSize: 20 }}>⌄</Text>
    </Pressable>
    <Status>{`Selected: ${current.name}. The archive remains unavailable.`}</Status>
    <Modal visible={open} transparent animationType={reduceMotion ? 'none' : 'fade'} onRequestClose={() => setOpen(false)} onDismiss={() => { if (Platform.OS === 'ios' && !open) restoreFocus(); }} onShow={() => { const handle = findNodeHandle(title.current); if (handle) AccessibilityInfo.setAccessibilityFocus(handle); }}>
      <SafeAreaView style={{ flex: 1, backgroundColor: '#0008', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
        <View accessibilityViewIsModal style={{ width: Math.min(width - 32, 560), maxHeight: '90%', padding: 20, borderRadius: 26, backgroundColor: colors.surface, gap: 16 }}>
          <Text ref={title} accessibilityRole="header" style={{ color: colors.text, fontSize: 24, fontWeight: '700' }}>Choose a workspace</Text>
          <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ gap: 8 }}>
            {workspaces.map(item => <Pressable key={item.id} disabled={!item.available} focusable={item.available} accessibilityRole="radio" accessibilityLabel={`${item.name}. ${item.detail}`} accessibilityState={{ selected: selected === item.id, disabled: !item.available }} onPress={() => { setSelected(item.id); setOpen(false); }} style={({ pressed }) => ({ flexDirection: 'row', gap: 12, padding: 16, borderRadius: 18, backgroundColor: colors.soft, opacity: item.available ? pressed ? .7 : 1 : .55 })}>
              <Text importantForAccessibility="no" style={{ color: colors.accent, fontSize: 15, fontWeight: '700', paddingTop: 2 }}>{item.initials}</Text><View style={{ flex: 1, gap: 5 }}><Text style={{ color: colors.text, fontSize: 16, fontWeight: '600' }}>{item.name}</Text><Text style={{ color: colors.secondary, fontSize: 13, lineHeight: 19 }}>{item.detail}</Text></View><Text importantForAccessibility="no" style={{ color: colors.accent }}>{selected === item.id ? '✓' : ''}</Text>
            </Pressable>)}
          </ScrollView><Action onPress={() => setOpen(false)}>Cancel</Action>
        </View>
      </SafeAreaView>
    </Modal>
  </Panel>;
}
