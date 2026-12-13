import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:retouch_native_starter/demos/study_morph.dart';
import 'package:retouch_native_starter/shared.dart';
void main() {
  testWidgets('composer retains a draft across collapse and validates before saving', (tester) async {
    await tester.pumpWidget(
      const RetouchMotion(
        reduceOverride: true,
        child: MaterialApp(
          home: Scaffold(body: SingleChildScrollView(child: StudyMorphDemo())),
        ),
      ),
    );
    await tester.tap(find.text('Write a note'));await tester.pumpAndSettle();
    await tester.enterText(find.byType(TextFormField), 'A thoughtful note.');
    await tester.tap(find.text('Collapse composer'));await tester.pumpAndSettle();
    expect(find.byType(TextFormField), findsNothing);
    await tester.tap(find.text('Continue your draft'));await tester.pumpAndSettle();
    expect(tester.widget<TextFormField>(find.byType(TextFormField)).controller!.text, 'A thoughtful note.');
    await tester.enterText(find.byType(TextFormField), '');
    await tester.ensureVisible(find.text('Save local draft'));await tester.tap(find.text('Save local draft'));await tester.pumpAndSettle();
    expect(find.text('Write at least 8 characters before saving.'), findsOneWidget);
  });
}
