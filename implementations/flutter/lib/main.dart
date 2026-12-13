// Built with Retouch UI — https://palcchi.github.io/retouch-ui/
import 'package:flutter/material.dart';
import 'package:url_launcher/url_launcher.dart';
import 'demos/theme_system.dart';
import 'demos/study_layout.dart';
import 'demos/custom_select.dart';
import 'demos/study_morph.dart';
import 'shared.dart';
void main() => runApp(const RetouchApp());
class RetouchApp extends StatefulWidget {
  const RetouchApp({super.key});
  @override State<RetouchApp> createState() => _RetouchAppState();
}
class _RetouchAppState extends State<RetouchApp> {
  ThemeMode mode = ThemeMode.system;
  bool reduce = false;
  @override Widget build(BuildContext context) => RetouchMotion(reduceOverride: reduce, child: Builder(builder: (context) => MaterialApp(
    title: 'Retouch Native', debugShowCheckedModeBanner: false, themeMode: mode,
    themeAnimationDuration: RetouchMotion.of(context) ? Duration.zero : const Duration(milliseconds: 220),
    theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: const Color(0xff245fce)), useMaterial3: true),
    darkTheme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: const Color(0xffa9c7ff), brightness: Brightness.dark), useMaterial3: true),
    home: Scaffold(resizeToAvoidBottomInset: true, body: SafeArea(child: Builder(builder: (context) => SingleChildScrollView(
      keyboardDismissBehavior: ScrollViewKeyboardDismissBehavior.onDrag,
      padding: const EdgeInsets.all(20), child: Center(child: ConstrainedBox(constraints: const BoxConstraints(maxWidth: 760), child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        Semantics(header: true, child: Text('Small details. Native feeling.', style: Theme.of(context).textTheme.headlineLarge)),
        const SizedBox(height: 12), const Text('Four Flutter examples. Try a control, then make it your own.'), const SizedBox(height: 24),
        ThemeSystemDemo(mode: mode, onMode: (value) => setState(() => mode = value), reduceMotion: reduce, onReduceMotion: (value) => setState(() => reduce = value)),
        const SizedBox(height: 24), const StudyLayoutDemo(), const SizedBox(height: 24), const CustomSelectDemo(), const SizedBox(height: 24), const StudyMorphDemo(), const SizedBox(height: 20),
        TextButton(onPressed: () async {
          final opened = await launchUrl(Uri.parse('https://palcchi.github.io/retouch-ui/'), mode: LaunchMode.externalApplication);
          if (!opened && context.mounted) ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Visit https://palcchi.github.io/retouch-ui/ in your browser.')));
        }, child: const Text('Built with Retouch UI')),
      ]))),
    )))),
  )));
}
