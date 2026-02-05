@echo off
title AlertVoucher Shield - Servidor
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo ERROR: No se encuentra Node.js. Instalalo desde https://nodejs.org
  pause
  exit /b 1
)

echo.
echo ========================================
echo   AlertVoucher Shield - Servidor dev
echo ========================================
echo.
echo Abre en el navegador:  http://localhost:5173
echo Si no carga, prueba:    http://127.0.0.1:5173
echo.
echo NO CIERRES ESTA VENTANA hasta terminar de usar la app.
echo Para detener el servidor: Ctrl+C
echo ========================================
echo.

npm run dev

echo.
echo El servidor se detuvo.
pause
