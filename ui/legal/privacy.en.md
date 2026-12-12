Privacy — TimeTools

Publisher: Mr-Aurevo-X · Product: TimeTools

TimeTools converts timestamps and runs a stopwatch, timers and a Pomodoro clock on your computer. No account, no analytics, no telemetry, no crash reporting. Mr-Aurevo-X runs no server and receives nothing from the app.

1. Network
One automatic request only, and only if "Check for new versions on GitHub" is on in About (on by default): about one second after start-up, GET https://api.github.com/repos/Mr-Aurevo-X/TimeTools/releases/latest. GitHub (Microsoft) receives your IP address and a User-Agent header with the app name and version (TimeTools-Updater/<version> (+https://github.com/Mr-Aurevo-X/TimeTools)). Nothing you type, no identifier.
Untick the option in About: TimeTools then makes no request on its own.
The timestamps you type and your timers are never sent.
Links you click open in your browser and fall under those sites' policies: "Open on GitHub" (github.com), "Discord" (discord.com). "Crypto tips" opens nothing: the address you pick is copied to the clipboard.

2. What is stored on this PC
- Language and update-check choice (file shared with the other Mr-Aurevo-X apps; TimeTools also reads the accent colour and theme from it): %LOCALAPPDATA%\Mr-Aurevo-X\user-settings.json
- Version skipped in the update banner: %LOCALAPPDATA%\Mr-Aurevo-X\timetools-settings.json
- WebView2 engine cache: %LOCALAPPDATA%\be.mraurevo.timetools\
- Value or address you copy: the Windows clipboard
Timers, laps and Pomodoro settings stay in memory and are lost when the app closes. The "Local paths" section of About lists these locations.

3. Erase everything
1) Uninstall TimeTools (Windows Settings › Apps).
2) Delete %LOCALAPPDATA%\be.mraurevo.timetools\ and %LOCALAPPDATA%\Mr-Aurevo-X\timetools-settings.json.
3) Delete %LOCALAPPDATA%\Mr-Aurevo-X\user-settings.json only if no other Mr-Aurevo-X app uses it.

4. Contact
https://github.com/Mr-Aurevo-X/TimeTools/issues (public); security problems: SECURITY.md (private).
