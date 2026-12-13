// Built with Retouch UI — https://palcchi.github.io/retouch-ui/
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:retouch_native_starter/demos/study_layout.dart';
import 'package:retouch_native_starter/models.dart';
import 'package:retouch_native_starter/shared.dart';

void main() {
  testWidgets('reduced-motion layout switches preserve selection without layout exceptions', (tester) async {
    await tester.pumpWidget(
      const RetouchMotion(
        reduceOverride: true,
        child: MaterialApp(
          home: Scaffold(body: SingleChildScrollView(child: StudyLayoutDemo())),
        ),
      ),
    );
    await tester.tap(find.text(tasks[1].title));
    await tester.pumpAndSettle();
    await tester.tap(find.text('List'));
    await tester.pumpAndSettle();
    expect(find.textContaining('2 of 4 selected.'), findsOneWidget);
    expect(tester.takeException(), isNull);
    await tester.tap(find.text('Grid'));
    await tester.pumpAndSettle();
    expect(find.textContaining('2 of 4 selected.'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });
}
