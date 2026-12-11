# TimeTools

**[Download the installer (latest release)](https://github.com/Mr-Aurevo-X/TimeTools/releases/latest)** · **[All releases](https://github.com/Mr-Aurevo-X/TimeTools/releases)**

> Windows installer `TimeTools_<version>_x64-setup.exe` (NSIS). Open [Releases](https://github.com/Mr-Aurevo-X/TimeTools/releases) if the right-sidebar "Releases" link is scrolled away — downloads are **not** under "Tags".

**© 2026 Mr-Aurevo-X — TimeTools — 100% local — free — updates not guaranteed**

Suite temps unifiée : horodatage Unix, chronomètre, minuteries et Pomodoro — 100 % local, 100 % gratuit.  
Unified time suite: Unix timestamps, stopwatch, timers and Pomodoro — 100% local, 100% free.

Fusion de **EpochClock** + **StopwatchPlus** en une seule app Windows.

## Capture d'écran / Screenshot

![TimeTools](docs/screenshots/ui.png)

## Download / Téléchargement

- **Installeur / installer:** `TimeTools_<version>_x64-setup.exe` sur la [dernière release](https://github.com/Mr-Aurevo-X/TimeTools/releases/latest)
- **Release notes / all versions:** [github.com/Mr-Aurevo-X/TimeTools/releases](https://github.com/Mr-Aurevo-X/TimeTools/releases)

Lancer le setup : installation par utilisateur (pas de droits admin), raccourci menu Démarrer, désinstallation via Paramètres Windows › Applications.  
Run the setup: per-user install (no admin rights), Start-menu shortcut, uninstall from Windows Settings › Apps.

Depuis la v2.1.0, TimeTools est une app Tauri (Rust + WebView2) : installeur de quelques Mo au lieu d'un exe PyInstaller de ~34 Mo. Les préférences existantes (`%LOCALAPPDATA%\Mr-Aurevo-X\user-settings.json`) sont reprises telles quelles.  
Since v2.1.0, TimeTools is a Tauri app (Rust + WebView2): a few-MB installer instead of a ~34 MB PyInstaller exe. Existing preferences are kept as is.

Windows peut afficher « potentiellement dangereux » : les binaires ne sont pas signés Authenticode (pas de certificat éditeur payant). C’est un avertissement de réputation SmartScreen, pas un verdict antivirus.  
Windows may flag the app as potentially unsafe: binaries are not Authenticode-signed (no paid publisher certificate). That is a SmartScreen reputation warning, not an antivirus verdict.

## Fonctions / Features

| Onglet / Tab | Contenu / Content |
|:--|:--|
| **Horodatage** | Unix (s/ms) ↔ date locale/UTC, temps relatif, fuseau, copie timestamp / ISO |
| **Chronomètre** | Stopwatch + tours (laps) |
| **Minuteries** | 1–3 minuteries / alarmes (son optionnel) |
| **Pomodoro** | Cycles travail/pause configurables (défaut 25/5) |

- Horloge live (Unix + heure locale + fuseau) sur l'onglet Horodatage
- **100 % local** — aucune conversion en ligne, aucune télémétrie
- Seul appel réseau optionnel : vérif. de version GitHub Releases (désactivable dans **À propos**). Mises à jour non garanties.
- Son système optionnel pour minuteries et Pomodoro

## Legal / Légal

| FR | EN |
|:--|:--|
| **100 % gratuit** | **100% free** |
| **100 % local** — aucun cloud, aucune télémétrie | **100% local** — no cloud, no telemetry |
| **Mise à jour non garantie** | **Updates not guaranteed** |
| **Copyright © 2026 Mr-Aurevo-X** — tous droits réservés | **Copyright © 2026 Mr-Aurevo-X** — all rights reserved |

Licence : **proprietary / all rights reserved** (voir `LICENSE`).

## Lancer / Build

Prérequis : Rust (stable), Node.js, WebView2 Runtime (inclus dans Windows 11).

| Fichier | Usage |
|:--|:--|
| `Build.cmd` | sync UI kit, `npm install` si besoin, `npm run build` (= `tauri build`) → installeur NSIS |
| `Lancer.cmd` | lance `src-tauri\target\release\timetools.exe` s'il existe, sinon `npm run desktop` (`tauri dev`) |
| `_legacy-python\` | anciens scripts Python (pywebview + PyInstaller), pour rollback — voir son README |

```powershell
.\Build.cmd
```

Produit `src-tauri\target\release\bundle\nsis\TimeTools_<version>_x64-setup.exe`.  
Pour publier une màj : bumper la version (`VERSION`, `package.json`, `src-tauri\Cargo.toml`, `src-tauri\tauri.conf.json`), build, créer une **GitHub Release** avec l'asset `*-setup.exe`.

Plan et correspondances de la migration : `docs/MIGRATION-TAURI.md`.

## UI kit

Chrome propriétaire : SoT `Dev Central Tree\02_Shared_Infrastructure\UI-proprietaire\` → `ui\vendor\pc-command-kit`  
Sync : `Build.cmd` ou `.\scripts\Sync-All-UiKit.ps1` (**ne pas** éditer le vendor à la main).

## Stack

Tauri v2 (Rust) · WebView2 · HTML/JS (`ui/`) · NSIS · PC Command kit

## Soutien / Support

Coups de pouce volontaires · optional tips (app remains free) :

[![Crypto](https://img.shields.io/badge/Crypto-dons_·_tips-f7931a?style=for-the-badge&logo=bitcoin&logoColor=050807&labelColor=050807)](https://github.com/Mr-Aurevo-X#user-content-support)

---

Rêvée par **Mr-Aurevo-X**. Cursor a réalisé le rêve.

[Discord](https://discord.com/users/406891052516114442) · [Crypto tips](https://github.com/Mr-Aurevo-X#user-content-support)
