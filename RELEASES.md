# Release channels

TimeTools ships through the GitHub Releases of this repository:

**https://github.com/Mr-Aurevo-X/TimeTools/releases**

Each release carries the installer only. No portable exe is published.

| Asset | What it is |
|:--|:--|
| `TimeTools_<version>_x64-setup.exe` | **Recommended.** NSIS installer: per-user install (no admin), Start-menu shortcut, uninstaller. |
| `TimeTools_2.2.0_x64-setup.zip` | **2.2.0 only.** The same installer inside a zip. TimeTools 2.0.2 and earlier only announce a new version when the release has a `TimeTools.exe` or a `.zip` asset; this zip lets them see 2.2.0. It contains no `TimeTools.exe`, so the old built-in updater (1.2.5 and earlier) stops with an error without replacing anything; it may leave the downloaded zip in `%TEMP%\timetools-upd-*`, which can be safely deleted. It will be dropped from the next release. |
| `SHA256SUMS.txt` | The SHA-256 checksum of every other file of the release. |

Updates are never downloaded by the app: when the optional version check finds a newer release, it only offers to open the release page.

## Checking a download

Compare the installer's checksum with its line in `SHA256SUMS.txt`:

```powershell
Get-FileHash .\<installer>.exe -Algorithm SHA256
```

The two values must match. If they do not, delete the file and download it again from the release
page.

## Stable

Production tags (`vX.Y.Z`) on the default branch. GitHub "Latest" non-prerelease. Use this unless you are testing.

## Beta

Prerelease tags named `*-beta.*` (GitHub prerelease flag). Expect breakage. Not for daily machines.

## Nightly / Dev

Convention only: `nightly-YYYYMMDD`. No automated nightly builds are published.

## Isolation

Keep the installer of a known-good version and use Windows Sandbox when you want the app to outlive host OS churn. See `ISOLATION.md`.
