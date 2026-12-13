// Built with Retouch UI — https://palcchi.github.io/retouch-ui/
import React, { type ReactNode } from 'react';
import { Pressable, Text, View, type PressableProps } from 'react-native';
import { useTheme } from './theme';
export function Action({ children, primary = false, ...props }: PressableProps & { children: ReactNode; primary?: boolean }) {
  const { colors } = useTheme();
  return <Pressable {...props} accessibilityRole={props.accessibilityRole ?? 'button'} style={({ pressed }) => ({ minHeight: 48, justifyContent: 'center', paddingVertical: 12, paddingHorizontal: 16, borderRadius: 14, borderWidth: 1, borderColor: primary ? colors.accent : colors.border, backgroundColor: primary ? colors.accent : colors.surface, opacity: props.disabled ? .5 : pressed ? .78 : 1 })}>
    <Text style={{ color: primary ? colors.onAccent : colors.text, fontSize: 15, fontWeight: '600', textAlign: 'center' }}>{children}</Text>
  </Pressable>;
}
export function Panel({ title, detail, children }: { title: string; detail: string; children: ReactNode }) {
  const { colors } = useTheme();
  return <View style={{ padding: 20, gap: 16, borderRadius: 26, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border }}>
    <Text accessibilityRole="header" style={{ color: colors.text, fontSize: 24, fontWeight: '700' }}>{title}</Text>
    <Text style={{ color: colors.secondary, fontSize: 14, lineHeight: 21 }}>{detail}</Text>{children}
  </View>;
}
export function Status({ children }: { children: string }) {
  const { colors } = useTheme();
  return <Text accessibilityLiveRegion="polite" style={{ color: colors.secondary, fontSize: 14, lineHeight: 21 }}>{children}</Text>;
}
