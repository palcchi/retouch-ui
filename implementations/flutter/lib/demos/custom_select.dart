// Built with Retouch UI — https://palcchi.github.io/retouch-ui/
import 'package:flutter/material.dart';
import '../models.dart';
import '../shared.dart';
class CustomSelectDemo extends StatefulWidget {
  const CustomSelectDemo({super.key});
  @override State<CustomSelectDemo> createState() => _CustomSelectDemoState();
}
class _CustomSelectDemoState extends State<CustomSelectDemo> {
  String selected = 'studio';
  final controller = TextEditingController();
  @override void dispose() { controller.dispose(); super.dispose(); }
  @override Widget build(BuildContext context) => DemoCard(title: 'Choose your workspace', detail: 'A native Material menu keeps names, context, and availability together.', child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
    LayoutBuilder(builder: (context, constraints) => DropdownMenu<String>(
      width: constraints.maxWidth, controller: controller, initialSelection: selected, requestFocusOnTap: false,
      label: const Text('Workspace'), menuHeight: 360,
      dropdownMenuEntries: workspaces.map((item) => DropdownMenuEntry<String>(
        value: item.id, label: item.name, enabled: item.available,
        leadingIcon: CircleAvatar(radius: 17, child: Text(item.initials, style: const TextStyle(fontSize: 12))),
        labelWidget: Padding(padding: const EdgeInsets.symmetric(vertical: 6), child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [Text(item.name), const SizedBox(height: 4), Text(item.detail, style: Theme.of(context).textTheme.bodySmall)])),
      )).toList(),
      onSelected: (value) {
        if (value == null || !workspaces.firstWhere((item) => item.id == value).available) return;
        setState(() => selected = value);
      },
    )),
    const SizedBox(height: 16), StatusText('Selected: ${workspaces.firstWhere((item) => item.id == selected).name}. The archive remains unavailable.'),
  ]));
}
