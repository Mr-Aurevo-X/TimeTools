# TimeTools

[![License: PolyForm Noncommercial 1.0.0](https://img.shields.io/badge/license-PolyForm%20Noncommercial%201.0.0-blue)](LICENSE)

**[Download the installer (latest release)](https://github.com/Mr-Aurevo-X/TimeTools/releases/latest)** · **[All releases](https://github.com/Mr-Aurevo-X/TimeTools/releases)**

All-in-one time toolkit for Windows: Unix timestamps, stopwatch, timers and Pomodoro. 100% local, 100% free.

TimeTools merges the former **EpochClock** and **StopwatchPlus** into a single app.

## Screenshot

![TimeTools](docs/screenshots/ui.png)

## Download

- **Installer:** `TimeTools_<version>_x64-setup.exe` from the [latest release](https://github.com/Mr-Aurevo-X/TimeTools/releases/latest).
- **Portable:** `TimeTools.exe` from the same release runs without installing.

The installer is per-user (no admin rights), adds a Start-menu shortcut, and can be removed from Windows Settings › Apps.

Since v2.1.0, TimeTools is a Tauri app (Rust + WebView2): a ~2 MB installer instead of the former ~34 MB PyInstaller executable. Existing preferences (`%LOCALAPPDATA%\Mr-Aurevo-X\user-settings.json`) are kept as they are.

Windows may flag the app as potentially unsafe: binaries are not Authenticode-signed (no paid publisher certificate). That is a SmartScreen reputation warning, not an antivirus verdict.

## Features

| Tab | Content |
|:--|:--|
| **Timestamps** | Unix (s/ms) ↔ local/UTC date, relative time, time zone, copy timestamp / ISO 8601 |
| **Stopwatch** | Stopwatch with laps |
| **Timers** | 1–3 timers / alarms (optional sound) |
| **Pomodoro** | Configurable work/break cycles (default 25/5) |

- Live clock (Unix time, local time, time zone) on the Timestamps tab
- French and English interface
- **100% local**: no online conversion, no telemetry
- Only optional network call: the GitHub Releases version check (can be turned off in **About**). It never downloads anything; it only offers to open the release page. Updates are not guaranteed.
- Optional system sound for timers and Pomodoro

## Build from source

Requirements: Rust (stable), Node.js, WebView2 Runtime (built into Windows 11).

| File | Purpose |
|:--|:--|
| `Build.cmd` | Syncs the UI kit, runs `npm install` if needed, then `npm run build` (`tauri build`) to produce the NSIS installer |
| `Lancer.cmd` | Starts `src-tauri\target\release\timetools.exe` if it exists, otherwise `npm run desktop` (`tauri dev`) |
| `_legacy-python\` | Former Python scripts (pywebview + PyInstaller), kept for rollback; see its README |

```powershell
.\Build.cmd
```

Output: `src-tauri\target\release\bundle\nsis\TimeTools_<version>_x64-setup.exe`.

To publish an update: bump the version (`VERSION`, `package.json`, `src-tauri\Cargo.toml`, `src-tauri\tauri.conf.json`), build, then create a GitHub Release with the `*-setup.exe` installer and the portable `TimeTools.exe` (see `RELEASES.md`).

Migration notes: `docs/MIGRATION-TAURI.md`.

## UI kit

The window chrome comes from the shared PC Command kit, vendored in `ui\vendor\pc-command-kit`. It is synced by `Build.cmd`; do not edit the vendored copy by hand.

## Stack

Tauri v2 (Rust) · WebView2 · HTML/JS (`ui/`) · NSIS · PC Command kit

## Support

Optional tips (the app stays free):

[![Crypto](https://img.shields.io/badge/Crypto-tips-f7931a?style=for-the-badge&logo=bitcoin&logoColor=050807&labelColor=050807)](https://github.com/Mr-Aurevo-X#user-content-support)

[Discord](https://discord.com/users/406891052516114442) · [Crypto tips](https://github.com/Mr-Aurevo-X#user-content-support)

This repository is a read-only distribution: see `CONTRIBUTING.md`.

## License

Copyright (c) 2026 Mr-Aurevo-X. All rights reserved.

TimeTools is licensed under the **PolyForm Noncommercial License 1.0.0**: free for non-commercial use; commercial use requires a separate written agreement.

- [LICENSE](LICENSE): full license text
- [NOTICE](NOTICE): required notice and third-party credits
- [TRADEMARK.md](TRADEMARK.md): trademark policy
- [TERMS.md](TERMS.md) · [PRIVACY.md](PRIVACY.md): terms of use and privacy
