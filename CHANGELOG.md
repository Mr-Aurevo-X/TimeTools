# Changelog

## 2.2.6

- About shows the project's new address: github.com/MrAurevo/TimeTools.

Windows builds are not code-signed; SmartScreen may warn. Each asset is listed with its SHA-256 in `SHA256SUMS.txt`.

## 2.2.5

- The title bar shows the app name and version.
- The author's name is now shown as Mr-Aurevo.
- Updates: release pages are also accepted from the project's new GitHub home, MrAurevo. Install this version so that the
  "Open on GitHub" button of an update notice keeps working after the move; earlier versions refuse the new address.

Windows builds are not code-signed; SmartScreen may warn. Each asset is listed with its SHA-256 in `SHA256SUMS.txt`.

## 2.2.4

- New app icon.
- The status line no longer covers the results in a small window.

Windows builds are not code-signed; SmartScreen may warn. Each asset is listed with its SHA-256 in `SHA256SUMS.txt`.

## 2.2.3

- **Unix time in seconds is no longer rounded up.** For half of every second, the live clock, "Now" and the converted
  value were one second ahead.
- **Dates and times that do not exist are refused.** April 31 used to become May 1, and a time skipped by the change to
  summer time was moved by an hour.
- "Unix timestamp or ISO date" field: a date such as 04/05/2024 is read in the order of the language, 4 May in French and
  April 5 in English. It was always read the English way. Text that is not a full date ("hello 5", "Mar 5") is refused; it
  was read as a date in 2001.
- "Pick date/time" field: more ways to write a date are read (month names, AM/PM, a comma before the time, a two-digit
  year, a time zone), and a date that cannot be read now shows "Invalid input" instead of nothing.
- Switching between French and English keeps a typed date on the same day: 04/05/2024 becomes 05/04/2024.
- A date without a time, such as 2024-03-05, now means midnight on your computer's clock, like a date with a time. It was
  read as midnight UTC.

Windows builds are not code-signed; SmartScreen may warn. Each asset is listed with its SHA-256 in `SHA256SUMS.txt`.

## 2.2.2

Security patch release.

- Security: values shown in the interface are escaped before display, as protection against HTML injection.
- Crypto tips: the dialog now works the same way in every app; the Discord and tips buttons no longer open twice per click; XRP and XLM are shown with no destination tag or memo.

Windows builds are not code-signed; SmartScreen may warn. Each asset is listed with its SHA-256 in `SHA256SUMS.txt`.

## 2.2.1

- About and the shared interface files carry the GPL notice; the window resize edges no longer get in the way of the window buttons, and dialogs are centred.
- English: "Copy link".
- Legal: the in-app terms now say they are governed by Belgian law, like `TERMS.md`.

Windows builds are not code-signed; SmartScreen may warn. Each asset is listed with its SHA-256 in `SHA256SUMS.txt`.

## 2.2.0

- License changed to GPL-3.0-or-later. Versions 2.1.1 and earlier stay under the PolyForm Noncommercial License 1.0.0.
- New `THIRD_PARTY_NOTICES.md`; rewritten `SECURITY.md` (private vulnerability reporting), `LICENSE.fr.md` (unofficial French summary), `TERMS.md`, `PRIVACY.md`, `TRADEMARK.md`, `CONTRIBUTING.md` and `NOTICE`. The installer shows the GPL and also ships `THIRD_PARTY_NOTICES.md`.
- About: source code link, GPL notice and "provided as is, without warranty".
- Crypto tips window: donation terms shown (voluntary, not a license fee, no refund, check address and network); XRP marked "no destination tag", XLM "no memo".
- The version check never sends a GitHub token, even when `GITHUB_TOKEN` or `GH_TOKEN` is set on the computer.
- Fix: the Discord and crypto tips buttons opened their target twice per click.
- Fix: the window buttons (minimize, maximize, close) no longer start a resize when clicked near their edge; no resize edges while maximized; About and crypto tips dialogs are centred under the title bar.
- English interface: window buttons, tooltips, accessibility labels, the crypto tips button, the week/day line and a few messages were still in French.
- Fix: a legal text opened in About stayed in the old language after switching between French and English.
- Tests: `npm test` checks that the French and English texts have the same keys.
- Issues are welcome; pull requests are not accepted (issue templates added, the auto-close workflow removed).
- Removed the old Python version (`host/`, `_legacy-python/`, `TimeTools.spec`, `requirements.txt`), unused since 2.1.0; it stays in the Git history. The donation list moved to `src-tauri/crypto_donations.json`.
- Removed two backend commands the page could still call but no longer used: `apply_update` and `set_auto_update`.
- Releases now carry the installer only, no portable `TimeTools.exe`. For 2.2.0 only, a zip holding the installer is attached so that versions 2.0.2 and earlier are told about the update.
- The build script no longer syncs the UI kit from a folder outside the repository.

## 2.1.1 and earlier

See the [GitHub Releases](https://github.com/Mr-Aurevo-X/TimeTools/releases).
