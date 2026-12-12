:: SPDX-License-Identifier: GPL-3.0-or-later
:: Copyright (C) 2026 Mr-Aurevo-X
:: Author: Mr-Aurevo-X

@echo off
REM TimeTools: Tauri v2 build -> NSIS installer
REM Output: src-tauri\target\release\bundle\nsis\TimeTools_<ver>_x64-setup.exe
cd /d "%~dp0"
if not exist "node_modules\@tauri-apps\cli\" (
  call npm install || exit /b 1
)
call npm run build || (
  echo Build failed.
  exit /b 1
)
for %%F in ("src-tauri\target\release\bundle\nsis\*-setup.exe") do echo OK: %%~fF
