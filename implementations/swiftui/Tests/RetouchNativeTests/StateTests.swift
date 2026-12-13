import XCTest
@testable import RetouchNative
final class StateTests: XCTestCase {
    func testSelectionUsesIdentityAndPreservesOriginal() {
        let original: Set<String> = ["layout"]
        let next = TaskSelection.toggling("type", in: original)
        XCTAssertEqual(original, ["layout"])
        XCTAssertEqual(next, ["layout", "type"])
        XCTAssertEqual(TaskSelection.toggling("layout", in: next), ["type"])
    }
    func testDraftValidation() {
        XCTAssertNotNil(DraftPolicy.error(for: "        "))
        XCTAssertNotNil(DraftPolicy.error(for: "short"))
        XCTAssertNil(DraftPolicy.error(for: " A thoughtful note. "))
    }
    func testUnavailableChoiceIsNotDefault() {
        XCTAssertEqual(WorkspaceChoice.samples.first?.id, "studio")
        XCTAssertEqual(WorkspaceChoice.samples.first { $0.id == "archive" }?.available, false)
    }
}
