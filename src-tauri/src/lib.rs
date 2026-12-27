// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2026 Mr-Aurevo-X
// Author: Mr-Aurevo-X | https://github.com/Mr-Aurevo-X

//! TimeTools — backend Tauri.
//!
//! Tout le métier (horodatage, chrono, minuteries, Pomodoro) reste en JS dans
//! `ui/`. Ce backend ne fournit que ce que le pont pywebview exposait :
//! réglages partagés de la suite, presse-papiers, bip système, liens
//! allowlistés, dons crypto et la vérification de version GitHub (seul appel
//! réseau, optionnel).

use std::path::PathBuf;
use std::time::Duration;

use serde_json::{json, Map, Value};
use tauri::{AppHandle, Manager};
use tauri_plugin_opener::OpenerExt;

const APP_NAME: &str = "TimeTools";
const RELEASE_REPO: &str = "Mr-Aurevo-X/TimeTools";
/// Origin of this build, shown in the About box. Forks should change it (TRADEMARK.md).
const BUILD_ORIGIN: &str = "mr-aurevo-x/timetools";
const API_LATEST: &str = "https://api.github.com/repos/Mr-Aurevo-X/TimeTools/releases/latest";
const USER_AGENT: &str = concat!(
    "TimeTools-Updater/",
    env!("CARGO_PKG_VERSION"),
    " (+https://github.com/Mr-Aurevo-X/TimeTools)"
);
/// Réglages propres à l'app (skipVersion).
const APP_SETTINGS_NAME: &str = "timetools-settings.json";
const SHARED_SETTINGS_NAME: &str = "user-settings.json";
const DEFAULT_ACCENT: &str = "#5c7cfa";
const DISCORD_URL: &str = "https://discord.com/users/406891052516114442";
/// Donation addresses, embedded at build time.
const CRYPTO_JSON: &str = include_str!("../crypto_donations.json");

// ---------------------------------------------------------------- settings

fn mraurevox_dir() -> PathBuf {
    let base = std::env::var_os("LOCALAPPDATA")
        .map(PathBuf::from)
        .or_else(|| {
            std::env::var_os("USERPROFILE").map(|h| PathBuf::from(h).join("AppData").join("Local"))
        })
        .unwrap_or_else(|| PathBuf::from("."));
    base.join("Mr-Aurevo-X")
}

fn shared_settings_path() -> PathBuf {
    mraurevox_dir().join(SHARED_SETTINGS_NAME)
}

fn app_settings_path() -> PathBuf {
    mraurevox_dir().join(APP_SETTINGS_NAME)
}

fn read_json_map(path: &PathBuf) -> Map<String, Value> {
    let Ok(text) = std::fs::read_to_string(path) else {
        return Map::new();
    };
    let text = text.trim_start_matches('\u{feff}');
    match serde_json::from_str::<Value>(text) {
        Ok(Value::Object(m)) => m,
        _ => Map::new(),
    }
}

fn merge_json_map(path: &PathBuf, patch: Map<String, Value>) -> Map<String, Value> {
    let mut current = read_json_map(path);
    for (k, v) in patch {
        current.insert(k, v);
    }
    if let Some(dir) = path.parent() {
        let _ = std::fs::create_dir_all(dir);
    }
    if let Ok(text) = serde_json::to_string_pretty(&Value::Object(current.clone())) {
        let _ = std::fs::write(path, text + "\n");
    }
    current
}

fn patch(pairs: &[(&str, Value)]) -> Map<String, Value> {
    pairs
        .iter()
        .map(|(k, v)| (k.to_string(), v.clone()))
        .collect()
}

fn suite_setting(key: &str) -> Option<String> {
    let v = read_json_map(&shared_settings_path()).get(key).cloned()?;
    let s = match v {
        Value::String(s) => s,
        Value::Null => return None,
        other => other.to_string(),
    };
    let s = s.trim().to_string();
    (!s.is_empty()).then_some(s)
}

fn valid_accent(s: &str) -> bool {
    s.starts_with('#') && (s.len() == 4 || s.len() == 7)
}

fn resolve_accent() -> String {
    if let Ok(env) = std::env::var("MRAUREVOX_ACCENT") {
        let env = env.trim();
        if valid_accent(env) {
            return env.to_string();
        }
    }
    match suite_setting("accent") {
        Some(v) if valid_accent(&v) => v,
        _ => DEFAULT_ACCENT.to_string(),
    }
}

fn resolve_language() -> String {
    if let Ok(env) = std::env::var("MRAUREVOX_LANG") {
        let env = env.trim().to_lowercase();
        if env == "fr" || env == "en" {
            return env;
        }
    }
    match suite_setting("language").map(|s| s.to_lowercase()) {
        Some(v) if v == "fr" || v == "en" => v,
        _ => "fr".into(),
    }
}

fn resolve_theme() -> String {
    match suite_setting("theme").map(|s| s.to_lowercase()) {
        Some(v) if v == "dark" || v == "light" => v,
        _ => "dark".into(),
    }
}

/// Défaut : activé. Opt-out via user-settings.checkGithubUpdates = false.
/// Migre une fois l'ancien `checkUpdates: false` du fichier propre à l'app.
fn update_check_enabled() -> bool {
    match read_json_map(&shared_settings_path()).get("checkGithubUpdates") {
        Some(Value::Bool(b)) => *b,
        Some(Value::Null) | None => {
            if read_json_map(&app_settings_path()).get("checkUpdates") == Some(&Value::Bool(false))
            {
                merge_json_map(
                    &shared_settings_path(),
                    patch(&[("checkGithubUpdates", json!(false))]),
                );
                return false;
            }
            true
        }
        Some(other) => {
            !matches!(other, Value::Number(n) if n.as_f64() == Some(0.0)) && other != &json!("")
        }
    }
}

#[tauri::command]
fn get_suite_settings() -> Value {
    json!({ "ok": true, "accent": resolve_accent(), "language": resolve_language(), "theme": resolve_theme() })
}

#[tauri::command]
fn get_suite_accent() -> Value {
    json!({ "ok": true, "accent": resolve_accent() })
}

#[tauri::command]
fn get_suite_language() -> Value {
    json!({ "ok": true, "language": resolve_language() })
}

#[tauri::command]
fn get_suite_theme() -> Value {
    json!({ "ok": true, "theme": resolve_theme() })
}

#[tauri::command]
fn set_suite_language(lang: Option<String>) -> Value {
    let key = if lang.unwrap_or_default().trim().eq_ignore_ascii_case("en") {
        "en"
    } else {
        "fr"
    };
    merge_json_map(&shared_settings_path(), patch(&[("language", json!(key))]));
    json!({ "ok": true, "language": key })
}

#[tauri::command]
fn set_check_updates(enabled: Option<bool>) -> Value {
    let enabled = enabled.unwrap_or(true);
    merge_json_map(
        &shared_settings_path(),
        patch(&[("checkGithubUpdates", json!(enabled))]),
    );
    json!({
        "ok": true,
        "checkGithubUpdates": enabled,
        "checkUpdates": enabled,
        "path": shared_settings_path().to_string_lossy(),
    })
}

#[tauri::command]
fn get_update_prefs() -> Value {
    let enabled = update_check_enabled();
    json!({
        "ok": true,
        "checkGithubUpdates": enabled,
        "checkUpdates": enabled,
        "autoUpdate": false,
        "repo": RELEASE_REPO,
        "repoUrl": format!("https://github.com/{RELEASE_REPO}"),
    })
}

#[tauri::command]
fn dismiss_update(version: Option<String>) -> Value {
    let ver = normalize_version(&version.unwrap_or_default());
    if !ver.is_empty() {
        merge_json_map(&app_settings_path(), patch(&[("skipVersion", json!(ver))]));
        return json!({ "ok": true, "skipVersion": ver });
    }
    json!({ "ok": true, "skipVersion": null })
}

// ---------------------------------------------------------------- version / updates

fn normalize_version(raw: &str) -> String {
    let s = raw.trim();
    let s = s
        .strip_prefix('v')
        .or_else(|| s.strip_prefix('V'))
        .unwrap_or(s);
    let end = s
        .char_indices()
        .find(|(_, c)| !(c.is_ascii_digit() || *c == '.'))
        .map(|(i, _)| i)
        .unwrap_or(s.len());
    let head = s[..end].trim_end_matches('.');
    if head.is_empty() {
        s.to_string()
    } else {
        head.to_string()
    }
}

fn version_tuple(raw: &str) -> Vec<u64> {
    let mut out: Vec<u64> = normalize_version(raw)
        .split('.')
        .map(|p| p.parse().unwrap_or(0))
        .collect();
    while out.len() < 3 {
        out.push(0);
    }
    out
}

fn is_newer(remote: &str, local: &str) -> bool {
    version_tuple(remote) > version_tuple(local)
}

fn local_version(app: &AppHandle) -> String {
    app.package_info().version.to_string()
}

#[tauri::command]
fn get_version(app: AppHandle) -> Value {
    json!({
        "ok": true,
        "version": local_version(&app),
        "repo": RELEASE_REPO,
        "origin": BUILD_ORIGIN,
    })
}

/// Asset de release attendu : l'installeur NSIS (`*-setup.exe`), sinon un .exe ou un .zip.
fn pick_asset(release: &Value) -> Option<&Value> {
    let assets = release.get("assets")?.as_array()?;
    let name = |a: &Value| {
        a.get("name")
            .and_then(Value::as_str)
            .unwrap_or("")
            .to_lowercase()
    };
    assets
        .iter()
        .find(|a| name(a).ends_with("-setup.exe"))
        .or_else(|| assets.iter().find(|a| name(a).ends_with(".exe")))
        .or_else(|| assets.iter().find(|a| name(a).ends_with(".zip")))
}

#[tauri::command]
async fn check_for_update(app: AppHandle) -> Value {
    let local = local_version(&app);
    let latest_url = format!("https://github.com/{RELEASE_REPO}/releases/latest");
    if !update_check_enabled() {
        return json!({
            "ok": true, "updateAvailable": false, "local": local, "remote": null, "error": null,
            "reason": "check_disabled", "checkGithubUpdates": false, "checkUpdates": false,
            "autoUpdate": false, "mode": "installer", "gitClone": false, "repo": RELEASE_REPO,
            "htmlUrl": latest_url,
        });
    }
    let settings = read_json_map(&app_settings_path());
    let skipped = settings
        .get("skipVersion")
        .and_then(Value::as_str)
        .unwrap_or("")
        .trim()
        .to_string();
    let mut meta = json!({
        "autoUpdate": false,
        "checkUpdates": true,
        "checkGithubUpdates": true,
        "mode": "installer",
        "gitClone": false,
        "repo": RELEASE_REPO,
    });
    let with_meta = |mut v: Value, meta: &Value| {
        if let (Some(o), Some(m)) = (v.as_object_mut(), meta.as_object()) {
            for (k, val) in m {
                o.insert(k.clone(), val.clone());
            }
        }
        v
    };

    let client = match reqwest::Client::builder()
        .user_agent(USER_AGENT)
        .timeout(Duration::from_secs(20))
        .build()
    {
        Ok(c) => c,
        Err(e) => {
            return with_meta(
                json!({ "ok": false, "updateAvailable": false, "local": local, "remote": null, "error": e.to_string() }),
                &meta,
            )
        }
    };
    let req = client
        .get(API_LATEST)
        .header("Accept", "application/vnd.github+json")
        .header("X-GitHub-Api-Version", "2022-11-28");
    let resp = match req.send().await {
        Ok(r) => r,
        Err(e) => {
            return with_meta(
                json!({ "ok": false, "updateAvailable": false, "local": local, "remote": null, "error": e.to_string() }),
                &meta,
            )
        }
    };
    let status = resp.status();
    if status.as_u16() == 404 {
        return with_meta(
            json!({ "ok": true, "updateAvailable": false, "local": local, "remote": null, "error": null, "reason": "no_releases" }),
            &meta,
        );
    }
    if !status.is_success() {
        return with_meta(
            json!({ "ok": false, "updateAvailable": false, "local": local, "remote": null, "error": format!("HTTP {}", status.as_u16()) }),
            &meta,
        );
    }
    let release: Value = match resp.json().await {
        Ok(v) => v,
        Err(e) => {
            return with_meta(
                json!({ "ok": false, "updateAvailable": false, "local": local, "remote": null, "error": e.to_string() }),
                &meta,
            )
        }
    };

    let tag = release
        .get("tag_name")
        .or_else(|| release.get("name"))
        .and_then(Value::as_str)
        .unwrap_or("")
        .trim()
        .to_string();
    let remote = normalize_version(&tag);
    let asset = pick_asset(&release);
    let newer = !remote.is_empty() && is_newer(&remote, &local);
    let mut available = newer && asset.is_some();
    let err = if asset.is_some() || !newer {
        Value::Null
    } else {
        json!("no_asset")
    };
    if !skipped.is_empty() && normalize_version(&skipped) == remote {
        available = false;
    }
    let body: String = release
        .get("body")
        .and_then(Value::as_str)
        .unwrap_or("")
        .chars()
        .take(2000)
        .collect();
    let get = |a: Option<&Value>, k: &str| a.and_then(|a| a.get(k)).cloned().unwrap_or(Value::Null);
    if let Some(m) = meta.as_object_mut() {
        m.insert(
            "zipballUrl".into(),
            release.get("zipball_url").cloned().unwrap_or(Value::Null),
        );
    }
    with_meta(
        json!({
            "ok": true,
            "updateAvailable": available,
            "local": local,
            "remote": if remote.is_empty() { Value::Null } else { json!(remote) },
            "tag": if tag.is_empty() { Value::Null } else { json!(tag) },
            "name": release.get("name").cloned().unwrap_or(Value::Null),
            "body": body,
            "htmlUrl": release.get("html_url").cloned().unwrap_or(Value::Null),
            "assetName": get(asset, "name"),
            "assetUrl": get(asset, "browser_download_url"),
            "assetApiUrl": get(asset, "url"),
            "error": err,
        }),
        &meta,
    )
}

// ---------------------------------------------------------------- links

fn host_of(u: &url::Url) -> String {
    u.host_str().unwrap_or("").to_lowercase()
}

/// Owners accepted for a release page. The repositories are moving from Mr-Aurevo-X to MrAurevo:
/// GitHub redirects the old address, and `html_url` then names the new owner. Exact names only,
/// compared in lower case.
const RELEASE_OWNERS: [&str; 2] = ["mr-aurevo-x", "mraurevo"];

fn allowed_release_url(raw: &str) -> bool {
    url::Url::parse(raw).ok().is_some_and(|u| {
        let org = u
            .path_segments()
            .and_then(|mut s| s.next())
            .unwrap_or("")
            .to_lowercase();
        u.scheme() == "https"
            && matches!(host_of(&u).as_str(), "github.com" | "www.github.com")
            && RELEASE_OWNERS.contains(&org.as_str())
            && u.path().to_lowercase().contains("/releases")
    })
}

#[tauri::command]
fn open_release_page(app: AppHandle, url: Option<String>) -> Value {
    let raw = url.unwrap_or_default().trim().to_string();
    let raw = if raw.is_empty() {
        format!("https://github.com/{RELEASE_REPO}/releases/latest")
    } else {
        raw
    };
    if !allowed_release_url(&raw) {
        return json!({ "ok": false, "error": "release URL rejected" });
    }
    match app.opener().open_url(raw.as_str(), None::<&str>) {
        Ok(()) => json!({ "ok": true, "url": raw }),
        Err(e) => json!({ "ok": false, "error": e.to_string(), "url": raw }),
    }
}

#[tauri::command]
fn open_support_url(app: AppHandle, kind: Option<String>) -> Value {
    let key = kind.unwrap_or_default().trim().to_lowercase();
    let url = match key.as_str() {
        "discord" => DISCORD_URL,
        _ => return json!({ "ok": false, "error": format!("unknown support kind: {key:?}") }),
    };
    let allowed = url::Url::parse(url)
        .ok()
        .is_some_and(|u| u.scheme() == "https" && host_of(&u) == "discord.com");
    if !allowed {
        return json!({ "ok": false, "error": "support URL rejected" });
    }
    match app.opener().open_url(url, None::<&str>) {
        Ok(()) => json!({ "ok": true, "kind": key, "url": url }),
        Err(e) => json!({ "ok": false, "error": e.to_string(), "url": url }),
    }
}

// ---------------------------------------------------------------- about

#[tauri::command]
fn get_about_local_paths(app: AppHandle) -> Value {
    let mut paths = Vec::new();
    if let Some(dir) = std::env::current_exe()
        .ok()
        .and_then(|p| p.parent().map(PathBuf::from))
    {
        paths.push(json!({
            "id": "app",
            "label": "Installation (dossier de l’application)",
            "labelEn": "Install (application folder)",
            "path": dir.to_string_lossy(),
            "hint": "Désinstaller via Paramètres Windows › Applications › TimeTools (ou uninstall.exe dans ce dossier).",
            "hintEn": "Uninstall from Windows Settings › Apps › TimeTools (or uninstall.exe in this folder).",
        }));
    }
    if let Ok(dir) = app.path().app_local_data_dir() {
        paths.push(json!({
            "id": "webview",
            "label": "Données WebView2 (cache local)",
            "labelEn": "WebView2 data (local cache)",
            "path": dir.to_string_lossy(),
            "hint": "Cache du moteur d’affichage — safe à supprimer après désinstallation.",
            "hintEn": "Rendering engine cache — safe to delete after uninstalling.",
        }));
    }
    paths.push(json!({
        "id": "settings",
        "label": format!("Préférences {APP_NAME} (legacy)"),
        "labelEn": format!("{APP_NAME} prefs (legacy)"),
        "path": app_settings_path().to_string_lossy(),
        "hint": "Ancien fichier app (skipVersion…) — safe à supprimer.",
        "hintEn": "Legacy app file (skipVersion…) — safe to delete.",
    }));
    paths.push(json!({
        "id": "shared",
        "label": "Préférences partagées (accent, langue, vérif. maj)",
        "labelEn": "Shared prefs (accent, language, update check)",
        "path": shared_settings_path().to_string_lossy(),
        "hint": "user-settings.json partagé (checkGithubUpdates) — à garder si d’autres apps restent.",
        "hintEn": "Shared user-settings.json (checkGithubUpdates) — keep if other apps remain.",
    }));
    json!({ "ok": true, "paths": paths })
}

// ---------------------------------------------------------------- crypto donations

fn crypto_assets() -> Vec<Value> {
    let text = CRYPTO_JSON.trim_start_matches('\u{feff}');
    let Ok(data) = serde_json::from_str::<Value>(text) else {
        return Vec::new();
    };
    let Some(rows) = data.get("assets").and_then(Value::as_array) else {
        return Vec::new();
    };
    let s = |row: &Value, k: &str| {
        row.get(k)
            .and_then(Value::as_str)
            .unwrap_or("")
            .trim()
            .to_string()
    };
    rows.iter()
        .filter_map(|row| {
            let id = s(row, "id").to_lowercase();
            let address = s(row, "address");
            if id.is_empty() || address.is_empty() {
                return None;
            }
            let mut item = json!({
                "id": id,
                "symbol": s(row, "symbol"),
                "name": s(row, "name"),
                "network": s(row, "network"),
                "address": address,
            });
            let note = s(row, "note");
            if !note.is_empty() {
                item["note"] = json!(note);
            }
            Some(item)
        })
        .collect()
}

#[tauri::command]
fn list_crypto_donations() -> Value {
    let assets = crypto_assets();
    json!({ "ok": true, "count": assets.len(), "assets": assets })
}

/// Copie une adresse cataloguée. N'accepte jamais d'adresse brute venant de l'UI.
#[tauri::command]
fn copy_crypto_address(id: Option<String>) -> Value {
    let key = id.unwrap_or_default().trim().to_lowercase();
    if key.is_empty() {
        return json!({ "ok": false, "error": "missing asset id" });
    }
    let Some(row) = crypto_assets().into_iter().find(|r| r["id"] == json!(key)) else {
        return json!({ "ok": false, "error": format!("unknown asset: {key:?}") });
    };
    let address = row["address"].as_str().unwrap_or("").to_string();
    if let Err(e) = win::set_clipboard(&address) {
        return json!({ "ok": false, "error": e, "asset": key });
    }
    let chars: Vec<char> = address.chars().collect();
    let preview = if chars.len() > 16 {
        format!(
            "{}...{}",
            chars[..8].iter().collect::<String>(),
            chars[chars.len() - 6..].iter().collect::<String>()
        )
    } else {
        address.clone()
    };
    json!({ "ok": true, "asset": key, "symbol": row["symbol"], "network": row["network"], "preview": preview })
}

// ---------------------------------------------------------------- clipboard / beep

#[tauri::command]
fn copy_text(text: Option<String>) -> Value {
    match win::set_clipboard(&text.unwrap_or_default()) {
        Ok(()) => json!({ "ok": true }),
        Err(e) => json!({ "ok": false, "error": e }),
    }
}

#[tauri::command]
fn beep(kind: Option<String>) -> Value {
    let tick = kind.as_deref() == Some("tick");
    std::thread::spawn(move || win::beep(tick));
    json!({ "ok": true })
}

#[cfg(windows)]
mod win {
    use std::ffi::c_void;

    const CF_UNICODETEXT: u32 = 13;
    const GMEM_MOVEABLE: u32 = 0x0002;
    const MB_ICONEXCLAMATION: u32 = 0x0000_0030;

    #[link(name = "user32")]
    extern "system" {
        fn OpenClipboard(hwnd: *mut c_void) -> i32;
        fn CloseClipboard() -> i32;
        fn EmptyClipboard() -> i32;
        fn SetClipboardData(format: u32, mem: *mut c_void) -> *mut c_void;
        fn MessageBeep(kind: u32) -> i32;
    }
    #[link(name = "kernel32")]
    extern "system" {
        fn GlobalAlloc(flags: u32, bytes: usize) -> *mut c_void;
        fn GlobalLock(mem: *mut c_void) -> *mut c_void;
        fn GlobalUnlock(mem: *mut c_void) -> i32;
        fn GlobalFree(mem: *mut c_void) -> *mut c_void;
        fn Beep(freq: u32, ms: u32) -> i32;
    }

    pub fn set_clipboard(text: &str) -> Result<(), String> {
        let wide: Vec<u16> = text.encode_utf16().chain(std::iter::once(0)).collect();
        let bytes = wide.len() * 2;
        // SAFETY: séquence Win32 standard ; le handle global appartient au
        // presse-papiers après un SetClipboardData réussi, sinon on le libère.
        unsafe {
            let mut opened = false;
            for _ in 0..10 {
                if OpenClipboard(std::ptr::null_mut()) != 0 {
                    opened = true;
                    break;
                }
                std::thread::sleep(std::time::Duration::from_millis(20));
            }
            if !opened {
                return Err("OpenClipboard failed".into());
            }
            let result = (|| {
                EmptyClipboard();
                let mem = GlobalAlloc(GMEM_MOVEABLE, bytes);
                if mem.is_null() {
                    return Err("GlobalAlloc failed".to_string());
                }
                let ptr = GlobalLock(mem) as *mut u16;
                if ptr.is_null() {
                    GlobalFree(mem);
                    return Err("GlobalLock failed".to_string());
                }
                std::ptr::copy_nonoverlapping(wide.as_ptr(), ptr, wide.len());
                GlobalUnlock(mem);
                if SetClipboardData(CF_UNICODETEXT, mem).is_null() {
                    GlobalFree(mem);
                    return Err("SetClipboardData failed".to_string());
                }
                Ok(())
            })();
            CloseClipboard();
            result
        }
    }

    pub fn beep(tick: bool) {
        // SAFETY: appels Win32 sans pointeur.
        unsafe {
            if tick {
                Beep(880, 90);
            } else {
                MessageBeep(MB_ICONEXCLAMATION);
            }
        }
    }
}

#[cfg(not(windows))]
mod win {
    pub fn set_clipboard(_text: &str) -> Result<(), String> {
        Err("unsupported".into())
    }
    pub fn beep(_tick: bool) {}
}

// ---------------------------------------------------------------- run

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![
            get_suite_settings,
            get_suite_accent,
            get_suite_language,
            get_suite_theme,
            set_suite_language,
            set_check_updates,
            get_update_prefs,
            dismiss_update,
            get_version,
            check_for_update,
            open_release_page,
            open_support_url,
            get_about_local_paths,
            list_crypto_donations,
            copy_crypto_address,
            copy_text,
            beep,
        ])
        .run(tauri::generate_context!())
        .expect("error while running TimeTools");
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn versions() {
        assert_eq!(normalize_version("v2.0.2"), "2.0.2");
        assert_eq!(normalize_version("2.1.0-beta"), "2.1.0");
        assert!(is_newer("2.1.0", "2.0.2"));
        assert!(!is_newer("2.0.2", "2.0.2"));
        assert!(is_newer("v3", "2.9.9"));
    }

    #[test]
    fn crypto_catalog_loads() {
        let assets = crypto_assets();
        assert!(!assets.is_empty());
        assert!(assets
            .iter()
            .all(|a| a["id"].as_str().is_some_and(|s| !s.is_empty())));
    }

    #[test]
    fn asset_prefers_setup() {
        let rel = json!({ "assets": [ { "name": "TimeTools.zip" }, { "name": "TimeTools_2.1.0_x64-setup.exe" } ] });
        assert_eq!(
            pick_asset(&rel).unwrap()["name"],
            "TimeTools_2.1.0_x64-setup.exe"
        );
    }
}

#[cfg(test)]
mod release_owner {
    use super::*;

    #[test]
    fn both_owners_are_accepted_and_nothing_else() {
        for ok in [
            "https://github.com/Mr-Aurevo-X/TimeTools/releases/tag/v9.0.0",
            "https://github.com/MrAurevo/TimeTools/releases/tag/v9.0.0",
            "https://github.com/mraurevo/TimeTools/releases/latest",
        ] {
            assert!(allowed_release_url(ok), "{ok}");
        }
        for bad in [
            "https://github.com/mraurevo-x/TimeTools/releases/tag/v9.0.0",
            "https://github.com/mr-aurevo/TimeTools/releases/tag/v9.0.0",
            "https://github.com/evil/MrAurevo/TimeTools/releases/tag/v9.0.0",
            "https://github.com.evil.example/MrAurevo/TimeTools/releases/tag/v9.0.0",
            "https://github.com@evil.example/MrAurevo/TimeTools/releases/tag/v9.0.0",
            "http://github.com/MrAurevo/TimeTools/releases/tag/v9.0.0",
            "https://github.com/MrAurevo/TimeTools",
            "",
        ] {
            assert!(!allowed_release_url(bad), "{bad}");
        }
    }
}
