# TimeTools — migration Python (pywebview + PyInstaller) → Tauri v2 + NSIS

Objectif : même UI (`ui/`, thème Void Glow, icône `brand-icon.ico`), backend
Python remplacé par un petit binaire Rust, distribution par installeur NSIS
comme les autres apps Tauri (BlackBox, FrameScope, PluriView).

## Principe

L'UI appelle `window.pywebview.api.<méthode>()` partout, y compris dans les
fichiers partagés (`ui/vendor/pc-command-kit`) qu'on ne modifie pas à la main.
On garde donc ce contrat : `ui/tauri-bridge.js` (chargé en premier dans
`index.html`) crée `window.pywebview.api` dont chaque méthode appelle soit
l'API fenêtre de Tauri, soit une commande Rust (`invoke`). Il émet ensuite
`pywebviewready`. `app.js`, `hub-chrome.js`, `suite-boot.js` et
`support-crypto.js` n'ont rien à changer.

Pas de bundler : `frontendDist` pointe directement sur `../ui`
(`withGlobalTauri: true` pour `window.__TAURI__`).

## Fonction par fonction

| Fonction (UI) | Avant (Python) | Après (Tauri) |
|---|---|---|
| Horodatage Unix ↔ date, fuseau, relatif | JS pur | JS pur, inchangé |
| Chronomètre + tours | JS pur | JS pur, inchangé |
| 1–3 minuteries / alarmes | JS pur | JS pur, inchangé |
| Pomodoro 25/5 | JS pur | JS pur, inchangé |
| Son d'alarme (`beep`) | `winsound.Beep` / `MessageBeep` | commande Rust `beep` (Win32 `Beep` / `MessageBeep` dans un thread) ; le bip WebAudio JS reste en plus |
| Copier (`copy_text`) | Tkinter clipboard | commande Rust `copy_text` (plugin `clipboard-manager`) |
| Dons crypto (`list_crypto_donations`, `copy_crypto_address`) | lit `host/crypto_donations.json` | même JSON intégré à la compilation (`include_str!`), copie par id uniquement |
| Discord (`open_support_url`) | `os.startfile`, liste blanche | commande Rust, même liste blanche, plugin `opener` |
| Page release (`open_release_page`) | liste blanche github.com/Mr-Aurevo-X/…/releases | idem en Rust |
| Réglages suite (`get_suite_settings`, langue, accent, thème) | `%LOCALAPPDATA%\Mr-Aurevo-X\user-settings.json` + env `MRAUREVOX_ACCENT/LANG` | **même fichier, même clés**, lu/écrit en Rust (fusion, BOM toléré) → aucune migration nécessaire |
| Préf. vérif. GitHub (`get_update_prefs`, `set_check_updates`, `set_update_check_pref`) | `checkGithubUpdates` dans `user-settings.json` (+ migration `checkUpdates` legacy) | idem en Rust |
| `dismiss_update`, `set_auto_update` | `timetools-settings.json` (`skipVersion`, `autoUpdate`) | même fichier en Rust |
| Vérif. de version (`check_for_update`) | `urllib` → API GitHub releases/latest | `reqwest` (rustls), même réponse JSON ; l'asset attendu devient `*-setup.exe` |
| `apply_update` | remplace l'exe / git pull | **supprimé** (l'UI ouvre déjà la page release ; avec NSIS on réinstalle par le setup). Renvoie une erreur explicite si appelé |
| Version (`get_version`) | fichier `VERSION` | version du paquet Tauri (synchronisée avec `VERSION`) |
| Chemins « À propos » (`get_about_local_paths`) | dossier de l'exe + fichiers de préférences | dossier d'installation + mêmes fichiers |
| Fenêtre sans cadre : réduire / agrandir / fermer / déplacer | Win32 via ctypes | API fenêtre Tauri (`minimize`, `toggleMaximize`, `close`, `startDragging`) |
| Redimensionnement par les bords | `get/set_window_bounds` + `SetWindowPos` | `get_window_bounds` répond `ok:false` → `hub-chrome.js` bascule sur `window_start_resize(edge)` → `startResizeDragging` natif |
| Notifications système | aucune | aucune (parité) — possible plus tard avec `tauri-plugin-notification` |
| Persistance des minuteries | aucune (mémoire) | aucune (parité) |

## Build / distribution

- `src-tauri/tauri.conf.json` : `bundle.active: true`, `targets: ["nsis"]`,
  installation par utilisateur (`currentUser`), icônes générées depuis
  `brand-icon.ico`.
- `Build.cmd` → `npm run build` (= `tauri build`) ; le setup sort dans
  `src-tauri/target/release/bundle/nsis/`.
- Release : publier `*-setup.exe` **et** l'exe portable (`src-tauri/target/release/timetools.exe`)
  renommé `TimeTools.exe`. La v2.0.2 Python ne détecte une nouvelle version que si un asset
  `TimeTools.exe` (ou `.zip`) existe ; elle ne télécharge rien (`apply_update` désactivé), elle
  affiche seulement le bandeau qui ouvre la page release. L'ancien lien direct
  `releases/latest/download/TimeTools.exe` donne alors une app 2.1.0 portable qui marche.
- `Lancer.cmd` → lance l'exe compilé s'il existe, sinon `tauri dev`.
- Code Python laissé **en place** (`host/`, `TimeTools.spec`,
  `requirements.txt`) : `02_Shared_Infrastructure` le synchronise encore
  (`consumers-helpers.json` liste `03_Standalones/TimeTools/host`, les asserts
  lisent `host/host.py`) et `host/crypto_donations.json` reste la source du JSON
  intégré. L'ancien build est conservé dans `_legacy-python/Build-Python.cmd`.
