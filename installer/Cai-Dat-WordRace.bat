@echo off
chcp 65001 >nul
echo ============================================
echo    CAI DAT WORDRACE 2D - HOC TIENG ANH
echo ============================================
echo.
set "TARGET=%LOCALAPPDATA%\WordRace2D"
if not exist "%TARGET%" mkdir "%TARGET%"

echo Dang sao chep file chuong trinh vao:
echo %TARGET%
copy /Y "%~dp0index.html" "%TARGET%\" >nul
copy /Y "%~dp0style.css" "%TARGET%\" >nul
copy /Y "%~dp0game.js" "%TARGET%\" >nul
copy /Y "%~dp0questions.js" "%TARGET%\" >nul
copy /Y "%~dp0xlsx-helper.js" "%TARGET%\" >nul
copy /Y "%~dp0share-card.js" "%TARGET%\" >nul
copy /Y "%~dp0manifest.json" "%TARGET%\" >nul
copy /Y "%~dp0wordrace-mau-cau-hoi.xlsx" "%TARGET%\" >nul
copy /Y "%~dp0Chay-WordRace.bat" "%TARGET%\" >nul
copy /Y "%~dp0Go-Cai-Dat.bat" "%TARGET%\" >nul

echo Dang tao bieu tuong (Shortcut) ngoai Desktop...
powershell -NoProfile -ExecutionPolicy Bypass -Command "$ws = New-Object -ComObject WScript.Shell; $sc = $ws.CreateShortcut([Environment]::GetFolderPath('Desktop') + '\WordRace 2D.lnk'); $sc.TargetPath = '%TARGET%\Chay-WordRace.bat'; $sc.WorkingDirectory = '%TARGET%'; $sc.Description = 'WordRace 2D - Dua Xe Hoc Tieng Anh'; $sc.WindowStyle = 7; $sc.Save()"

echo.
echo [THANH CONG] Da cai dat xong WordRace 2D!
echo Ban co the mo game bang bieu tuong "WordRace 2D" ngoai Desktop.
echo.
set /p RUNNOW=Ban co muon mo game ngay bay gio? (Y/N): 
if /I "%RUNNOW%"=="Y" call "%TARGET%\Chay-WordRace.bat"
pause
