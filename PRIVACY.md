# Privacy — TimeTools

Publisher: Mr-Aurevo-X · Product: TimeTools

TimeTools converts timestamps and runs a stopwatch, timers and a Pomodoro clock on your
computer. It has no account, no analytics, no telemetry and no crash reporting. Mr-Aurevo-X
runs no server and receives nothing from the app.

## 1. Network

| When | Request | Who receives it | What is sent |
|---|---|---|---|
| About one second after start-up, **only if** "Check for new versions on GitHub" is on in **About** (on by default) | `GET https://api.github.com/repos/Mr-Aurevo-X/TimeTools/releases/latest` | GitHub (Microsoft) | Your IP address and a `User-Agent` header with the app name and version (`TimeTools-Updater/<version> (+https://github.com/Mr-Aurevo-X/TimeTools)`). No content you typed, no identifier. |

Turn the check off in **About**: TimeTools then makes no network request on its own.

Nothing else leaves the PC by itself. The timestamps you type and your timers are never sent
anywhere.

Links you click open in your default browser and are then governed by those sites' own
policies:

- **Open on GitHub** (update banner): the release page on `github.com`;
- **Discord**: `discord.com`;
- **Crypto tips**: nothing is opened; the address you choose is copied to the clipboard.

## 2. What is stored on this PC

| What | Where |
|---|---|
| Language, update-check choice (shared with other Mr-Aurevo-X apps; TimeTools also reads the accent colour and theme from it) | `%LOCALAPPDATA%\Mr-Aurevo-X\user-settings.json` |
| A version you chose to skip in the update banner | `%LOCALAPPDATA%\Mr-Aurevo-X\timetools-settings.json` |
| Cache of the WebView2 browser engine | `%LOCALAPPDATA%\be.mraurevo.timetools\` |
| Value or address you copy | The Windows clipboard |

Timers, laps and Pomodoro settings are kept in memory only and are lost when the app closes.
**About** lists the paths above.

## 3. How to erase everything

1. Uninstall TimeTools from Windows Settings › Apps.
2. Delete `%LOCALAPPDATA%\be.mraurevo.timetools\` and
   `%LOCALAPPDATA%\Mr-Aurevo-X\timetools-settings.json`.
3. Delete `%LOCALAPPDATA%\Mr-Aurevo-X\user-settings.json` only if no other Mr-Aurevo-X app
   still uses it.

## 4. Contact

<https://github.com/Mr-Aurevo-X/TimeTools/issues> (public) or, for security problems,
[SECURITY.md](SECURITY.md) (private).
