:: Copyright (c) 2026 Mr-Aurevo-X. All rights reserved.
:: SPDX-License-Identifier: PolyForm-Noncommercial-1.0.0
:: Author: Mr-Aurevo-X

@echo off
REM (c) 2026 Mr-Aurevo-X - TimeTools - 100% local - free - updates not guaranteed
REM Build Tauri v2 + installeur NSIS -> src-tauri\target\release\bundle\nsis\TimeTools_<ver>_x64-setup.exe
cd /d "%~dp0"
if exist "%~dp0ui\vendor\pc-command-kit\" if exist "..\..\02_Shared_Infrastructure\UI-proprietaire\scripts\sync-ui-kit.ps1" (
  powershell -NoProfile -ExecutionPolicy Bypass -File "..\..\02_Shared_Infrastructure\UI-proprietaire\scripts\sync-ui-kit.ps1" -Target "%~dp0ui\vendor\pc-command-kit" -KitRoot "..\..\02_Shared_Infrastructure\UI-proprietaire"
)
if not exist "node_modules\@tauri-apps\cli\" (
  call npm install || exit /b 1
)
call npm run build || (
  echo Build failed.
  exit /b 1
)
for %%F in ("src-tauri\target\release\bundle\nsis\*-setup.exe") do echo OK: %%~fF
