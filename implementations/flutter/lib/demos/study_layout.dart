// Built with Retouch UI — https://palcchi.github.io/retouch-ui/
import 'package:flutter/material.dart';
import '../models.dart';
import '../shared.dart';
class StudyLayoutDemo extends StatefulWidget {
  const StudyLayoutDemo({super.key});
  @override State<StudyLayoutDemo> createState() => _StudyLayoutDemoState();
}
class _StudyLayoutDemoState extends State<StudyLayoutDemo> {
  bool grid = true;
  Set<String> selected = {'layout'};
  @override Widget build(BuildContext context) => DemoCard(title: 'One list, two perspectives', detail: 'Change the layout. Stable task IDs keep your selection intact.', child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
    SegmentedButton<bool>(segments: const [ButtonSegment(value: true, label: Text('Grid')), ButtonSegment(value: false, label: Text('List'))], selected: {grid}, onSelectionChanged: (values) => setState(() => grid = values.first)),
    const SizedBox(height: 16),
    LayoutBuilder(builder: (context, constraints) {
      final columns = grid && constraints.maxWidth >= 480 && MediaQuery.textScalerOf(context).scale(1) < 1.5 ? 2 : 1;
      final width = (constraints.maxWidth - (columns - 1) * 12) / columns;
      return AnimatedSize(duration: motionDuration(context), alignment: Alignment.topCenter, curve: Curves.easeOutCubic,
        child: Wrap(spacing: 12, runSpacing: 12, children: tasks.map((task) => SizedBox(width: width, key: ValueKey(task.id), child: DecoratedBox(
          decoration: BoxDecoration(color: Theme.of(context).colorScheme.surfaceContainerHighest, borderRadius: BorderRadius.circular(18)),
          child: CheckboxListTile(value: selected.contains(task.id), onChanged: (_) => setState(() => selected = toggleTask(selected, task.id)),
            title: Text(task.title), subtitle: Text('${task.detail} · ${task.minutes} min'), contentPadding: const EdgeInsets.all(12), controlAffinity: ListTileControlAffinity.leading),
        ))).toList()));
    }),
    const SizedBox(height: 16), StatusText('${selected.length} of ${tasks.length} selected. Columns adapt to available room and text size.'),
  ]));
}
