@echo off
chcp 65001 >nul
set "APP_HTML=%~dp0index.html"
if not exist "%APP_HTML%" (
  echo Khong tim thay file index.html!
  pause
  exit /b 1
)
where msedge >nul 2>nul
if %errorlevel%==0 (
  start "" msedge --app="file:///%APP_HTML:\=/%"
  exit /b 0
)
where chrome >nul 2>nul
if %errorlevel%==0 (
  start "" chrome --app="file:///%APP_HTML:\=/%"
  exit /b 0
)
start "" "%APP_HTML%"
