# Dependency audit · React Native / Expo

Recorded **14 December 2026 (Asia/Jakarta)** for the isolated, locked Expo **54.0.38**, React **19.1.0**, and React Native **0.81.5** project. `npm audit --json` reported **22 affected package entries: 19 moderate and 3 high**, with no low or critical entries. The count includes packages that inherit findings through their dependencies; it is not a count of 22 independent flaws in the native UI.

## Underlying package families

Five package families carry the underlying advisories. The other 17 reported entries inherit these findings through the Expo, Metro, React Native, and test-tooling dependency chains.

| Package | Installed affected versions | Reported severity | Toolchain use and upstream constraint |
| --- | --- | --- | --- |
| `image-size` | `1.2.1` | High | Metro image metadata parsing; Metro requires `^1.0.2`. Reported parser denial-of-service ranges extend through `2.0.2`. |
| `postcss` | `8.4.49` | High | Expo Metro CSS processing; Metro config requires `~8.4.32`. Reported CSS output and source-map disclosure ranges extend through `8.5.22`. |
| `tar` | `7.5.24` | High | Expo CLI archive handling; the CLI requires `^7.5.2`. Reported archive extraction and resource-exhaustion ranges extend through `8.0.1`. |
| `glob` | `7.2.3`, `13.0.7` | Moderate | Code generation and file discovery; consumers require 7.x or 13.x. Reported ignore-pattern and resource-exhaustion ranges extend through `14.0.5`. |
| `minimatch` | `9.0.9`, `10.2.6` | Moderate | Expo file matching and fingerprinting; affected consumers require 9.x or 10.x. Reported matching and resource-exhaustion ranges extend through `11.0.7`. |

The audit identifies these as **production dependencies** because Expo and React Native include toolchain packages in their regular dependency trees. The identified paths mainly serve build and development tools. This does not establish exposure in the shipped native UI, and the npm classification does not make the findings dev-only. Successful type checks and Hermes exports are separate from dependency security and device validation.

The audit's advisory records include [image-size parser findings](https://github.com/advisories/GHSA-w3rx-r6r6-pgpr), [PostCSS source-map handling](https://github.com/advisories/GHSA-fxqj-rqcc-2cmp), [tar resource exhaustion](https://github.com/advisories/GHSA-7c32-79xj-j3jp), [glob ignore-pattern handling](https://github.com/advisories/GHSA-c6wh-w8c3-cv3g), and [minimatch escaping](https://github.com/advisories/GHSA-c859-jr93-m5j4). These links identify representative records; the command output contains the full advisory list.

## Remediation decision

No compatible fix within the installed packages' declared dependency ranges was found for these five families. Expo also pins the relevant CLI and Metro configuration versions. Moving outside a reported affected range would cross upstream constraints and requires separate compatibility validation; it is not a verified fix for this SDK family.

The dry run changed **zero existing packages**, retained **all 22 findings**, and proposed **50 additional peer packages**, including nested React Native **0.89.0**, with `ERESOLVE` warnings. That proposal was not applied. `package.json` and `package-lock.json` remain unchanged; no overrides, `--force`, lockfile rollback, or SDK family change was applied.

## Commands used

Run from `implementations/react-native` after installing its locked dependencies:

```sh
npm audit --json
npm audit fix --dry-run --ignore-scripts --json
```

Both commands exited with status 1 while findings remained. The second command is a preview only. Advisory data changes over time; rerun the audit when reviewing a dependency update. See [VALIDATION.md](VALIDATION.md) for the separately observed compiler, test, and export results.
