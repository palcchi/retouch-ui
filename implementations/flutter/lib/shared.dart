// Built with Retouch UI — https://palcchi.github.io/retouch-ui/
import 'package:flutter/material.dart';

class RetouchMotion extends StatefulWidget {
  const RetouchMotion({super.key, required this.child, this.reduceOverride = false});
  final Widget child;
  final bool reduceOverride;
  @override State<RetouchMotion> createState() => _RetouchMotionState();
  static bool of(BuildContext context) => context.dependOnInheritedWidgetOfExactType<_MotionValue>()?.reduce ?? false;
}
class _RetouchMotionState extends State<RetouchMotion> with WidgetsBindingObserver {
  bool get systemReduced {
    final features = WidgetsBinding.instance.platformDispatcher.accessibilityFeatures;
    return features.disableAnimations || features.reduceMotion;
  }
  @override void initState() { super.initState(); WidgetsBinding.instance.addObserver(this); }
  @override void didChangeAccessibilityFeatures() { if (mounted) setState(() {}); }
  @override void dispose() { WidgetsBinding.instance.removeObserver(this); super.dispose(); }
  @override Widget build(BuildContext context) => _MotionValue(reduce: widget.reduceOverride || systemReduced, child: widget.child);
}
class _MotionValue extends InheritedWidget {
  const _MotionValue({required this.reduce, required super.child});
  final bool reduce;
  @override bool updateShouldNotify(_MotionValue oldWidget) => reduce != oldWidget.reduce;
}
Duration motionDuration(BuildContext context) => RetouchMotion.of(context) || MediaQuery.of(context).disableAnimations
    ? Duration.zero : const Duration(milliseconds: 260);

/// A reduced-motion layout is static. A zero-duration AnimatedSize can notify
/// its controller synchronously during layout on the supported Flutter baseline.
class MotionSize extends StatelessWidget {
  const MotionSize({super.key, required this.child});
  final Widget child;

  @override
  Widget build(BuildContext context) {
    final duration = motionDuration(context);
    if (duration == Duration.zero) return child;
    return AnimatedSize(
      duration: duration,
      alignment: Alignment.topCenter,
      curve: Curves.easeOutCubic,
      child: child,
    );
  }
}

class DemoCard extends StatelessWidget {
  const DemoCard({super.key, required this.title, required this.detail, required this.child});
  final String title, detail;
  final Widget child;
  @override Widget build(BuildContext context) => Card(
    margin: EdgeInsets.zero,
    elevation: 0,
    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(24), side: BorderSide(color: Theme.of(context).colorScheme.outlineVariant)),
    child: Padding(padding: const EdgeInsets.all(22), child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      Semantics(header: true, child: Text(title, style: Theme.of(context).textTheme.headlineSmall)),
      const SizedBox(height: 8), Text(detail, style: Theme.of(context).textTheme.bodyMedium),
      const SizedBox(height: 20), child,
    ])),
  );
}
class StatusText extends StatelessWidget {
  const StatusText(this.message, {super.key});
  final String message;
  @override Widget build(BuildContext context) => Semantics(liveRegion: true, child: Text(message, style: Theme.of(context).textTheme.bodySmall));
}
