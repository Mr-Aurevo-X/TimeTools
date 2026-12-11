:: Copyright (c) 2026 Mr-Aurevo-X. All rights reserved.
:: SPDX-License-Identifier: PolyForm-Noncommercial-1.0.0
:: Author: Mr-Aurevo-X

@echo off
REM (c) 2026 Mr-Aurevo-X - TimeTools - 100% local - free - updates not guaranteed
REM Lance le binaire Tauri compile s'il existe (release), sinon le mode dev (tauri dev).
cd /d "%~dp0"
if exist "%~dp0src-tauri\target\release\timetools.exe" (
  start "" /D "%~dp0" "%~dp0src-tauri\target\release\timetools.exe"
  exit /b 0
)
if not exist "node_modules\@tauri-apps\cli\" (
  call npm install || exit /b 1
)
call npm run desktop
