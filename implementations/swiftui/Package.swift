// swift-tools-version: 5.9
// Built with Retouch UI — https://palcchi.github.io/retouch-ui/
import PackageDescription
let package = Package(
    name: "RetouchNative",
    platforms: [.iOS(.v17), .macOS(.v14)],
    products: [
        .library(name: "RetouchNative", targets: ["RetouchNative"]),
        .executable(name: "RetouchShowcase", targets: ["RetouchShowcase"])
    ],
    targets: [
        .target(name: "RetouchNative"),
        .executableTarget(name: "RetouchShowcase", dependencies: ["RetouchNative"]),
        .testTarget(name: "RetouchNativeTests", dependencies: ["RetouchNative"])
    ],
    swiftLanguageVersions: [.v5]
)
