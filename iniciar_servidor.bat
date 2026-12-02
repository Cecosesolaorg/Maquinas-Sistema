@echo off
setlocal
title Servidor Local - Inventario Maquinas y Puntos
color 0A
set "FIREWALL_RULE=Inventario - Servidor local (TCP 3000)"

rem --- Permitir acceso desde el celular (solo la primera vez) ---
if /I "%~1"=="--firewall" (
    netsh advfirewall firewall add rule name="%FIREWALL_RULE%" dir=in action=allow protocol=TCP localport=3000 >nul 2>&1
    endlocal
    exit /b
)

echo ========================================================
echo       INICIANDO SERVIDOR LOCAL (BASE DE DATOS)
echo ========================================================
echo.
echo Presiona Ctrl + C en esta ventana para apagar el servidor.
echo.

echo [INFO] Cerrando servidor anterior (si sigue activo)...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :3000 ^| findstr LISTENING') do taskkill /f /pid %%a >nul 2>&1

netsh advfirewall firewall show rule name="%FIREWALL_RULE%" | findstr /C:"%FIREWALL_RULE%" >nul 2>&1
if errorlevel 1 (
    echo [INFO] Solicitando permiso para permitir acceso desde el celular...
    powershell -NoProfile -Command "Start-Process -FilePath '%~f0' -ArgumentList '--firewall' -Verb RunAs -WindowStyle Hidden"
    timeout /t 3 >nul
    netsh advfirewall firewall show rule name="%FIREWALL_RULE%" | findstr /C:"%FIREWALL_RULE%" >nul 2>&1
    if errorlevel 1 echo [AVISO] No se pudo abrir el firewall. Haz clic derecho en iniciar_servidor.bat y elige Ejecutar como administrador.
)

echo [INFO] Abriendo aplicacion en tu navegador...
start "" "http://localhost:3000"
node server/server.js
if %errorlevel% neq 0 (
    color 0C
    echo.
    echo [ERROR] No se pudo iniciar el servidor.
    echo Asegurate de tener Node.js instalado en esta computadora.
    echo Descargalo gratis desde: https://nodejs.org/
    echo.
)
pause
