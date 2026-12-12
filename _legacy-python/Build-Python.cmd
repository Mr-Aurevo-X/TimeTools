:: SPDX-License-Identifier: GPL-3.0-or-later
:: Copyright (C) 2026 Mr-Aurevo-X
:: Author: Mr-Aurevo-X

@echo off
REM (c) 2026 Mr-Aurevo-X - TimeTools - LEGACY Python build (pywebview + PyInstaller)
REM Kept for reference/rollback only. The current build is ..\Build.cmd (Tauri + NSIS).
cd /d "%~dp0.."
if exist ".venv\Scripts\python.exe" (
  ".venv\Scripts\python.exe" -m PyInstaller --noconfirm --clean TimeTools.spec
) else (
  python -m PyInstaller --noconfirm --clean TimeTools.spec
)
if exist "dist\TimeTools.exe" (
  copy /Y "dist\TimeTools.exe" "TimeTools.exe" >nul
  echo OK: TimeTools.exe ^(legacy Python^)
) else (
  echo Build failed.
  exit /b 1
)
