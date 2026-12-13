// Built with Retouch UI — https://palcchi.github.io/retouch-ui/
import React, { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Keyboard, Text, TextInput, View } from 'react-native';
import { Action, Panel, Status } from '../ui';
import { useTheme } from '../theme';
import { validateDraft } from '../state';
export function StudyMorphDemo() {
  const { colors, reduceMotion } = useTheme();
  const [expanded, setExpanded] = useState(false), [draft, setDraft] = useState(''), [error, setError] = useState<string | null>(null), [status, setStatus] = useState('Your draft stays here when you collapse the composer.');
  const progress = useRef(new Animated.Value(0)).current, input = useRef<TextInput>(null);
  const savedDraft = useRef<string | null>(null);
  useEffect(() => {
    if (reduceMotion) { progress.setValue(expanded ? 1 : 0); return; }
    const animation = Animated.timing(progress, { toValue: expanded ? 1 : 0, duration: 240, useNativeDriver: false });
    animation.start();return () => animation.stop();
  }, [expanded, reduceMotion, progress]);
  useEffect(() => {
    if (!expanded) return;
    const frame = requestAnimationFrame(() => input.current?.focus());return () => cancelAnimationFrame(frame);
  }, [expanded]);
  function save() {
    const issue = validateDraft(draft);setError(issue);
    if (issue) { input.current?.focus();AccessibilityInfo.announceForAccessibility(issue);return; }
    const message = 'Draft saved for this session. Nothing was sent to a server.';
    savedDraft.current = draft.trim();
    setStatus(message);Keyboard.dismiss();AccessibilityInfo.announceForAccessibility(message);
  }
  return <Panel title="A little room to write" detail="Expand the same surface into a composer. Motion never replaces the result.">
    <Animated.View style={{ backgroundColor: colors.soft, padding: 16, gap: 14, borderRadius: progress.interpolate({ inputRange: [0, 1], outputRange: [28, 18] }) }}>
      <Action accessibilityState={{ expanded }} onPress={() => { if (expanded) Keyboard.dismiss();setExpanded(value => !value); }}>{expanded ? 'Collapse composer' : draft ? 'Continue your draft' : 'Write a note'}</Action>
      {expanded && <View style={{ gap: 14 }}>
        <Text style={{ color: colors.text, fontSize: 15, fontWeight: '600' }}>Your note</Text>
        <TextInput ref={input} accessibilityLabel="Your note" accessibilityHint="Write at least eight characters. Draft is preserved when collapsed." value={draft} onChangeText={value => { setDraft(value);setError(null);if (savedDraft.current !== null && savedDraft.current !== value.trim()) setStatus('New changes are not saved yet.'); }} multiline maxLength={400} textAlignVertical="top" placeholder="What made today a little better?" placeholderTextColor={colors.secondary} style={{ minHeight: 128, borderWidth: 1, borderColor: error ? colors.danger : colors.border, backgroundColor: colors.surface, borderRadius: 14, padding: 14, fontSize: 17, lineHeight: 24, color: colors.text }} />
        {error && <Text accessibilityLiveRegion="polite" style={{ color: colors.danger, fontSize: 14 }}>{error}</Text>}
        <Text style={{ color: colors.secondary, fontSize: 13 }}>{draft.length} / 400 characters</Text><Action primary onPress={save}>Save local draft</Action>
      </View>}
    </Animated.View><Status>{status}</Status>
  </Panel>;
}
