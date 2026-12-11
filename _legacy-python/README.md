# Ancien backend Python (legacy)

TimeTools tourne désormais sous **Tauri v2** (`src-tauri/`, installeur NSIS).
Voir `docs/MIGRATION-TAURI.md`.

Le code Python reste **à sa place d'origine** et n'est plus utilisé par le build :

| Fichier | Rôle d'origine |
|:--|:--|
| `host/host.py` | pont pywebview (`window.pywebview.api`) |
| `host/window_chrome.py`, `host/hub_update.py` | helpers synchronisés depuis `02_Shared_Infrastructure/HostHelpers` |
| `host/updater.py` | vérif. / application des mises à jour (exe ou sources) |
| `host/crypto_donations.json` | **toujours utilisé** : intégré au binaire Rust à la compilation |
| `TimeTools.spec`, `requirements.txt` | build PyInstaller |

Il n'a pas été déplacé ici parce que l'outillage partagé du Dev Central Tree
(`consumers-helpers.json`, `Sync-All-HostHelpers.ps1`, `Assert-CryptoBridgeSyntax.ps1`)
cible encore `03_Standalones/TimeTools/host`. Une fois ces références retirées,
`host/`, `TimeTools.spec` et `requirements.txt` pourront être supprimés
(garder `crypto_donations.json` ou en déplacer la source).

Ce dossier contient seulement les anciens scripts, pour rollback :

- `Build-Python.cmd` : rebuild PyInstaller → `TimeTools.exe` à la racine
- `Lancer-Python.cmd` : lance `host\host.py` avec `pythonw`
