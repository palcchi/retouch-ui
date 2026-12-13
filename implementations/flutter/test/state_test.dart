import 'package:flutter_test/flutter_test.dart';
import 'package:retouch_native_starter/models.dart';
void main() {
  test('selection uses stable identities without mutating the original', () {
    final original = {'layout'};final next = toggleTask(original, 'type');
    expect(original, {'layout'});expect(next, {'layout', 'type'});expect(toggleTask(next, 'layout'), {'type'});
  });
  test('local validation rejects empty and short drafts', () {
    expect(validateDraft('        '), isNotNull);expect(validateDraft('short'), isNotNull);expect(validateDraft(' A thoughtful note. '), isNull);
  });
  test('the unavailable workspace is explicit and is not the default', () {
    expect(workspaces.first.id, 'studio');expect(workspaces.firstWhere((item) => item.id == 'archive').available, false);
  });
}
