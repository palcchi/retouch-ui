// Built with Retouch UI — https://palcchi.github.io/retouch-ui/
import React from 'react';
import { Switch, Text, View } from 'react-native';
import { Action, Panel, Status } from '../ui';
import { useTheme } from '../theme';
import type { ThemeChoice } from '../state';
export function ThemeSystemDemo() {
  const theme = useTheme();
  return <Panel title="A theme that follows you" detail="Use the device appearance or choose one for this session.">
    <View accessibilityRole="radiogroup" style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      {(['system', 'light', 'dark'] as ThemeChoice[]).map(choice => <View key={choice} style={{ flexGrow: 1 }}><Action accessibilityRole="radio" accessibilityState={{ checked: theme.choice === choice }} primary={theme.choice === choice} onPress={() => theme.setChoice(choice)}>{choice[0].toUpperCase() + choice.slice(1)}</Action></View>)}
    </View>
    <View style={{ padding: 18, borderRadius: 18, backgroundColor: theme.colors.soft, gap: 8 }}>
      <Text style={{ color: theme.colors.text, fontSize: 18, fontWeight: '600' }}>Your next good idea</Text>
      <Text style={{ color: theme.colors.secondary, fontSize: 14, lineHeight: 21 }}>Surfaces, controls, and text use the same semantic colors.</Text>
    </View>
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}><Text style={{ flex: 1, color: theme.colors.text, fontSize: 15 }}>Reduce demo motion</Text><Switch accessibilityLabel="Reduce demo motion" value={theme.reduceOverride} onValueChange={theme.setReduceOverride} /></View>
    <Status>{`${theme.dark ? 'Dark' : 'Light'} appearance · ${theme.systemReduce ? 'System Reduce Motion is enabled.' : 'System motion preference is respected.'}`}</Status>
  </Panel>;
}
