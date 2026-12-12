# TimeTools

A local time toolkit for Windows: convert Unix timestamps and dates, run a stopwatch with laps, up to three timers and a Pomodoro cycle, in one small app.

[![Latest release](https://img.shields.io/github/v/release/Mr-Aurevo-X/TimeTools?style=flat-square&label=&color=e53935)](https://github.com/Mr-Aurevo-X/TimeTools/releases/latest)
[![License: GPL-3.0-or-later](https://img.shields.io/badge/license-GPL--3.0--or--later-blue?style=flat-square)](LICENSE)
![Platform: Windows 10/11](https://img.shields.io/badge/platform-Windows%2010%20%7C%2011-informational?style=flat-square)

![TimeTools](docs/screenshots/ui.png)

## Features

- **Timestamps**: Unix time in seconds or milliseconds (detected automatically) or an ISO 8601 date, converted to local and UTC dates, ISO 8601, relative time ("in 3 days") and weekday / week number; pick a date and time to get its timestamp. Each result has a copy button.
- Live strip: current Unix time, local time and time zone.
- **Stopwatch** with laps.
- **Timers**: three independent countdowns with an optional system sound when they end.
- **Pomodoro**: work and break lengths you set (25 / 5 minutes by default), with a cycle counter.
- Timers count on the system's monotonic clock, so a clock change (time sync, daylight saving) does not shorten or stretch them.
- French and English interface, chosen in the app.
- No account, no telemetry: everything runs on your PC.

TimeTools replaces two earlier tools by the same author, EpochClock and StopwatchPlus.

## Download

Get the latest version from [Releases](https://github.com/Mr-Aurevo-X/TimeTools/releases/latest):

- **`TimeTools_<version>_x64-setup.exe`**: the installer. It installs for the current user, without administrator rights, and adds a Start menu shortcut. Uninstall it from Windows Settings › Apps. To update, run the newer installer: your preferences are kept.
- **`TimeTools.exe`**: the same app as a single portable file, with no install.

Check the download against the SHA-256 published with the release:

```powershell
Get-FileHash .\TimeTools_2.2.0_x64-setup.exe -Algorithm SHA256
```

```bash
sha256sum TimeTools_2.2.0_x64-setup.exe
```

The binaries are not Authenticode-signed, so Windows SmartScreen may warn about an unknown publisher: choose "More info" › "Run anyway", or build TimeTools from source. TimeTools needs the Microsoft Edge WebView2 runtime, which Windows 10 and 11 normally include; the installer fetches it if it is missing.

Requirements: Windows 10 or 11, 64-bit.

## Privacy

- No telemetry, no account, no analytics. Nothing you type is sent anywhere.
- The only network request TimeTools makes on its own is the optional version check: it reads the latest release from `api.github.com`. Turn it off in **About**; then TimeTools makes no network request except the links you click.
- When a newer version exists, a banner offers to open its release page. The app never downloads or installs anything by itself.
- Everything stays on this PC: your language and update-check choice in `%LOCALAPPDATA%\Mr-Aurevo-X\user-settings.json` (shared with other Mr-Aurevo-X apps), a skipped version in `%LOCALAPPDATA%\Mr-Aurevo-X\timetools-settings.json`, the WebView2 cache in `%LOCALAPPDATA%\be.mraurevo.timetools\`. **About** lists these paths.
- Timers and the stopwatch live in memory only: they stop when you close the app.

Details: [PRIVACY.md](PRIVACY.md).

## Build from source

TimeTools is a [Tauri 2](https://tauri.app) app: a Rust backend in `src-tauri/` and an HTML/JS interface in `ui/`. You need Node.js, stable Rust (MSVC toolchain) and the WebView2 runtime.

```powershell
npm ci
npm test
cd src-tauri
cargo test
cd ..
npm run desktop
```

Installer (NSIS):

```powershell
.\Build.cmd
```

`Build.cmd` runs `npm run build` (`tauri build`). The installer lands in `src-tauri\target\release\bundle\nsis\`, and `src-tauri\target\release\timetools.exe` is the portable build. `Lancer.cmd` starts the local release build if present, otherwise dev mode.

`ui/vendor/pc-command-kit/` is a copy of the Mr-Aurevo-X UI kit; `ui/legal/` holds the legal texts shown in **About**. More: [RELEASES.md](RELEASES.md), [ISOLATION.md](ISOLATION.md), [CHANGELOG.md](CHANGELOG.md).

### Legacy Python version

Versions up to 2.0.2 were built with Python, pywebview and PyInstaller. That code (`host/`, `TimeTools.spec`, `requirements.txt`) and its scripts in `_legacy-python/` are kept for reference only: the current build and installer do not use them, except `host/crypto_donations.json`, which the Rust build embeds. Migration notes: [docs/MIGRATION-TAURI.md](docs/MIGRATION-TAURI.md).

## Support the project

If TimeTools is useful to you, you can support the author: https://github.com/Mr-Aurevo-X#user-content-support. Donations are voluntary, not a license fee, and buy no support, update or right; see [TERMS.md](TERMS.md).

## Security

Please report vulnerabilities privately: see [SECURITY.md](SECURITY.md).

## Contributing

Issues are welcome (bugs, ideas); pull requests are not accepted. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

TimeTools is free software under the GNU General Public License, version 3 or later: GPL-3.0-or-later, see [LICENSE](LICENSE) (unofficial French summary: [LICENSE.fr.md](LICENSE.fr.md)). Third-party components are listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md); name and logo in [TRADEMARK.md](TRADEMARK.md).

Versions 2.1.1 and earlier were released under the PolyForm Noncommercial License 1.0.0 and stay under that licence.

TimeTools is provided as is, without warranty of any kind.

---

https://mr-aurevo-x.github.io
