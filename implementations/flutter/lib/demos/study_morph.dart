// Built with Retouch UI — https://palcchi.github.io/retouch-ui/
import 'package:flutter/material.dart';
import '../models.dart';
import '../shared.dart';
class StudyMorphDemo extends StatefulWidget {
  const StudyMorphDemo({super.key});
  @override State<StudyMorphDemo> createState() => _StudyMorphDemoState();
}
class _StudyMorphDemoState extends State<StudyMorphDemo> {
  final controller = TextEditingController();
  final focus = FocusNode();
  final form = GlobalKey<FormState>();
  bool expanded = false, attempted = false;
  String? saved;
  String status = 'Your draft stays here when you collapse the composer.';
  @override void dispose() { controller.dispose(); focus.dispose(); super.dispose(); }
  void toggle() {
    if (expanded) focus.unfocus();
    setState(() => expanded = !expanded);
    if (expanded) WidgetsBinding.instance.addPostFrameCallback((_) { if (mounted && expanded) focus.requestFocus(); });
  }
  void save() {
    setState(() => attempted = true);
    if (!(form.currentState?.validate() ?? false)) { focus.requestFocus(); return; }
    setState(() { saved = controller.text.trim(); status = 'Draft saved for this session. Nothing was sent to a server.'; });
    focus.unfocus();
  }
  @override Widget build(BuildContext context) => DemoCard(title: 'A little room to write', detail: 'Expand the same surface into a composer. Motion never replaces the result.', child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
    AnimatedContainer(duration: motionDuration(context), curve: Curves.easeOutCubic, padding: const EdgeInsets.all(18),
      decoration: BoxDecoration(color: Theme.of(context).colorScheme.surfaceContainerHighest, borderRadius: BorderRadius.circular(expanded ? 18 : 28)),
      child: AnimatedSize(duration: motionDuration(context), alignment: Alignment.topCenter, curve: Curves.easeOutCubic, child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        OutlinedButton.icon(onPressed: toggle, icon: Icon(expanded ? Icons.unfold_less : Icons.edit_outlined), label: Text(expanded ? 'Collapse composer' : controller.text.isEmpty ? 'Write a note' : 'Continue your draft')),
        if (expanded) ...[
          const SizedBox(height: 16), Form(key: form, autovalidateMode: attempted ? AutovalidateMode.onUserInteraction : AutovalidateMode.disabled, child: TextFormField(
            controller: controller, focusNode: focus, minLines: 3, maxLines: 6, maxLength: 400,
            scrollPadding: const EdgeInsets.only(bottom: 140), validator: validateDraft,
            decoration: const InputDecoration(labelText: 'Your note', hintText: 'What made today a little better?', border: OutlineInputBorder()),
            onChanged: (value) { if (saved != null && saved != value.trim()) setState(() => status = 'New changes are not saved yet.'); },
          )),
          const SizedBox(height: 12), FilledButton(onPressed: save, child: const Text('Save local draft')),
        ],
      ])),
    ),
    const SizedBox(height: 16), StatusText(status),
  ]));
}
