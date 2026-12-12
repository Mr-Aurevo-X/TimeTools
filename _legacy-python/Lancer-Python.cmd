:: SPDX-License-Identifier: GPL-3.0-or-later
:: Copyright (C) 2026 Mr-Aurevo-X
:: Author: Mr-Aurevo-X

@echo off
REM (c) 2026 Mr-Aurevo-X - TimeTools - LEGACY Python launcher (pythonw + host\host.py)
cd /d "%~dp0.."
if exist ".venv\Scripts\pythonw.exe" (
  start "" /D "%~dp0.." ".venv\Scripts\pythonw.exe" "host\host.py"
) else (
  start "" /D "%~dp0.." pythonw "host\host.py"
)
