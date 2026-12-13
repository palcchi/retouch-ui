// Built with Retouch UI — https://palcchi.github.io/retouch-ui/
import 'package:flutter/material.dart';
import '../shared.dart';
class ThemeSystemDemo extends StatelessWidget {
  const ThemeSystemDemo({super.key, required this.mode, required this.onMode, required this.reduceMotion, required this.onReduceMotion});
  final ThemeMode mode;
  final ValueChanged<ThemeMode> onMode;
  final bool reduceMotion;
  final ValueChanged<bool> onReduceMotion;
  String label(ThemeMode value) => switch (value) { ThemeMode.system => 'System', ThemeMode.light => 'Light', ThemeMode.dark => 'Dark' };
  @override Widget build(BuildContext context) => DemoCard(
    title: 'A theme that follows you', detail: 'Use the device appearance or choose one for this session.',
    child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      LayoutBuilder(builder: (context, constraints) {
        if (constraints.maxWidth < 300 || MediaQuery.textScalerOf(context).scale(1) > 1.3) {
          return DropdownMenu<ThemeMode>(width: constraints.maxWidth, initialSelection: mode, label: const Text('Appearance'), requestFocusOnTap: false,
            dropdownMenuEntries: ThemeMode.values.map((value) => DropdownMenuEntry(value: value, label: label(value))).toList(),
            onSelected: (value) { if (value != null) onMode(value); });
        }
        return SegmentedButton<ThemeMode>(segments: ThemeMode.values.map((value) => ButtonSegment(value: value, label: Text(label(value)))).toList(), selected: {mode}, onSelectionChanged: (values) => onMode(values.first));
      }),
      const SizedBox(height: 18), Container(padding: const EdgeInsets.all(18), decoration: BoxDecoration(color: Theme.of(context).colorScheme.surfaceContainerHighest, borderRadius: BorderRadius.circular(18)),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text('Your next good idea', style: Theme.of(context).textTheme.titleMedium), const SizedBox(height: 8), const Text('Surfaces, controls, and text share semantic colors.')])),
      SwitchListTile(contentPadding: EdgeInsets.zero, title: const Text('Reduce demo motion'), value: reduceMotion, onChanged: onReduceMotion),
      StatusText('${Theme.of(context).brightness == Brightness.dark ? 'Dark' : 'Light'} appearance. System accessibility preferences remain respected.'),
    ]),
  );
}
