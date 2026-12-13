// Built with Retouch UI — https://palcchi.github.io/retouch-ui/
import React, { useState } from 'react';
import { Pressable, Text, useWindowDimensions, View } from 'react-native';
import { Action, Panel, Status } from '../ui';
import { useTheme } from '../theme';
import { tasks, toggleTask } from '../state';
export function StudyLayoutDemo() {
  const { colors } = useTheme();
  const { width, fontScale } = useWindowDimensions();
  const [grid, setGrid] = useState(true);
  const [selected, setSelected] = useState<string[]>(['layout']);
  const twoColumns = grid && width >= 600 && fontScale < 1.5;
  return <Panel title="One list, two perspectives" detail="Change the layout. Your task selection stays with you.">
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}><Action accessibilityState={{ selected: grid }} primary={grid} onPress={() => setGrid(true)}>Grid</Action><Action accessibilityState={{ selected: !grid }} primary={!grid} onPress={() => setGrid(false)}>List</Action></View>
    <View style={{ flexDirection: twoColumns ? 'row' : 'column', flexWrap: 'wrap', gap: 12 }}>
      {tasks.map(task => {
        const checked = selected.includes(task.id);
        return <Pressable key={task.id} accessibilityRole="checkbox" accessibilityLabel={`${task.title}, ${task.detail}, ${task.minutes} minutes`} accessibilityState={{ checked }} onPress={() => setSelected(ids => toggleTask(ids, task.id))} style={({ pressed }) => ({ width: twoColumns ? '48%' : '100%', minHeight: 100, padding: 16, borderRadius: 18, borderWidth: 1, borderColor: checked ? colors.accent : colors.border, backgroundColor: colors.soft, opacity: pressed ? .8 : 1, gap: 8 })}>
          <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}><Text style={{ flex: 1, color: colors.text, fontSize: 17, fontWeight: '600' }}>{task.title}</Text><Text importantForAccessibility="no" style={{ color: colors.accent, fontSize: 21 }}>{checked ? '✓' : '○'}</Text></View>
          <Text style={{ color: colors.secondary, fontSize: 13 }}>{task.detail} · {task.minutes} min</Text>
        </Pressable>;
      })}
    </View>
    <Status>{`${selected.length} of ${tasks.length} selected. ${twoColumns ? 'Two columns fit this window.' : 'One readable column fits this window.'}`}</Status>
  </Panel>;
}
