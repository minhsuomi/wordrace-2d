@echo off
chcp 65001 >nul
echo ============================================
echo    GO CAI DAT WORDRACE 2D
echo ============================================
echo.
set "TARGET=%LOCALAPPDATA%\WordRace2D"
set "LNK=%USERPROFILE%\Desktop\WordRace 2D.lnk"
if exist "%LNK%" del /Q "%LNK%"
if exist "%TARGET%" rmdir /S /Q "%TARGET%"
echo [HOAN TAT] Da go cai dat WordRace 2D va xoa bieu tuong Desktop.
echo (Du lieu tien do luu trong trinh duyet khong bi xoa.)
pause
